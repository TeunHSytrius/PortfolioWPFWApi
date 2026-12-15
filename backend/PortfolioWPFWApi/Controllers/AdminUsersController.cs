
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PortfolioWPFWApi.DTOs;
using PortfolioWPFWApi.Models;
using PortfolioWPFWApi.Security;

namespace PortfolioWPFWApi.Controllers;

[ApiController]
[Route("api/admin/users")]
[Authorize(Roles = AppRoles.Admin)]
public class AdminUsersController : ControllerBase
{
    private static readonly string[] ManagedRoles =
    [
        AppRoles.Bezoeker,
        AppRoles.Moderator,
        AppRoles.Admin
    ];

    private readonly UserManager<ApplicationUser> _userManager;

    public AdminUsersController(
        UserManager<ApplicationUser> userManager)
    {
        _userManager = userManager;
    }

    [HttpGet]
    public async Task<ActionResult<List<AdminUserDto>>> GetUsers()
    {
        var users = await _userManager.Users
            .OrderBy(user => user.Email)
            .ToListAsync();

        var result = new List<AdminUserDto>();

        foreach (var user in users)
        {
            result.Add(await ToDto(user));
        }

        return Ok(result);
    }

    [HttpPut("{userId}/role")]
    public async Task<ActionResult<AdminUserDto>> UpdateUserRole(
        string userId,
        UpdateUserRoleDto request)
    {
        if (!ManagedRoles.Contains(request.Role))
        {
            return BadRequest(new
            {
                Message = "De opgegeven rol is niet geldig."
            });
        }

        var user = await _userManager.FindByIdAsync(userId);

        if (user is null)
        {
            return NotFound(new
            {
                Message = "Gebruiker niet gevonden."
            });
        }

        var currentRoles = await _userManager.GetRolesAsync(user);

        var currentManagedRoles = currentRoles
            .Where(role => ManagedRoles.Contains(role))
            .ToList();

        if (IsCurrentUser(user) &&
            request.Role != AppRoles.Admin)
        {
            return BadRequest(new
            {
                Message = "Je kunt je eigen Admin-rol niet verwijderen."
            });
        }

        if (request.Role != AppRoles.Admin &&
            await IsLastAdmin(user))
        {
            return BadRequest(new
            {
                Message = "De laatste Admin kan zijn rol niet verliezen."
            });
        }

        var rolesToRemove = currentManagedRoles
            .Where(role => role != request.Role)
            .ToList();

        if (rolesToRemove.Count > 0)
        {
            var removeResult = await _userManager.RemoveFromRolesAsync(
                user,
                rolesToRemove);

            if (!removeResult.Succeeded)
            {
                return IdentityError(removeResult);
            }
        }

        if (!currentManagedRoles.Contains(request.Role))
        {
            var addResult = await _userManager.AddToRoleAsync(
                user,
                request.Role);

            if (!addResult.Succeeded)
            {
                if (rolesToRemove.Count > 0)
                {
                    var restoreResult =
                        await _userManager.AddToRolesAsync(
                            user,
                            rolesToRemove);

                    if (!restoreResult.Succeeded)
                    {
                        return Problem(
                            "De oorspronkelijke rollen konden niet worden hersteld.");
                    }
                }

                return IdentityError(addResult);
            }
        }

        if (rolesToRemove.Count > 0 ||
            !currentManagedRoles.Contains(request.Role))
        {
            var stampResult =
                await _userManager.UpdateSecurityStampAsync(user);

            if (!stampResult.Succeeded)
            {
                return IdentityError(stampResult);
            }
        }

        return Ok(await ToDto(user));
    }

    [HttpPut("{userId}/lock")]
    public async Task<ActionResult<AdminUserDto>> LockUser(
        string userId)
    {
        var user = await _userManager.FindByIdAsync(userId);

        if (user is null)
        {
            return NotFound(new
            {
                Message = "Gebruiker niet gevonden."
            });
        }

        if (IsCurrentUser(user))
        {
            return BadRequest(new
            {
                Message = "Je kunt je eigen account niet blokkeren."
            });
        }

        if (await IsLastAdmin(user))
        {
            return BadRequest(new
            {
                Message = "De laatste Admin kan niet worden geblokkeerd."
            });
        }

        var enableResult =
            await _userManager.SetLockoutEnabledAsync(user, true);

        if (!enableResult.Succeeded)
        {
            return IdentityError(enableResult);
        }

        var lockResult =
            await _userManager.SetLockoutEndDateAsync(
                user,
                DateTimeOffset.UtcNow.AddYears(100));

        if (!lockResult.Succeeded)
        {
            return IdentityError(lockResult);
        }

        var stampResult =
            await _userManager.UpdateSecurityStampAsync(user);

        if (!stampResult.Succeeded)
        {
            return IdentityError(stampResult);
        }

        return Ok(await ToDto(user));
    }

    [HttpPut("{userId}/unlock")]
    public async Task<ActionResult<AdminUserDto>> UnlockUser(
        string userId)
    {
        var user = await _userManager.FindByIdAsync(userId);

        if (user is null)
        {
            return NotFound(new
            {
                Message = "Gebruiker niet gevonden."
            });
        }

        var unlockResult =
            await _userManager.SetLockoutEndDateAsync(user, null);

        if (!unlockResult.Succeeded)
        {
            return IdentityError(unlockResult);
        }

        var resetResult =
            await _userManager.ResetAccessFailedCountAsync(user);

        if (!resetResult.Succeeded)
        {
            return IdentityError(resetResult);
        }

        return Ok(await ToDto(user));
    }

    [HttpDelete("{userId}")]
    public async Task<IActionResult> DeleteUser(string userId)
    {
        var user = await _userManager.FindByIdAsync(userId);

        if (user is null)
        {
            return NotFound(new
            {
                Message = "Gebruiker niet gevonden."
            });
        }

        if (IsCurrentUser(user))
        {
            return BadRequest(new
            {
                Message = "Je kunt je eigen account niet verwijderen."
            });
        }

        if (await IsLastAdmin(user))
        {
            return BadRequest(new
            {
                Message = "De laatste Admin kan niet worden verwijderd."
            });
        }

        var result = await _userManager.DeleteAsync(user);

        if (!result.Succeeded)
        {
            return IdentityError(result);
        }

        return NoContent();
    }

    private async Task<AdminUserDto> ToDto(ApplicationUser user)
    {
        var roles = await _userManager.GetRolesAsync(user);

        return new AdminUserDto
        {
            Id = user.Id,
            Email = user.Email,
            UserName = user.UserName,
            Roles = roles.ToList(),
            EmailConfirmed = user.EmailConfirmed,
            IsLockedOut = await _userManager.IsLockedOutAsync(user),
            LockoutEnabled = user.LockoutEnabled,
            LockoutEnd = user.LockoutEnd,
            AccessFailedCount = user.AccessFailedCount,
            IsCurrentUser = IsCurrentUser(user)
        };
    }

    private bool IsCurrentUser(ApplicationUser user)
    {
        return user.Id == _userManager.GetUserId(User);
    }

    private async Task<bool> IsLastAdmin(ApplicationUser user)
    {
        if (!await _userManager.IsInRoleAsync(user, AppRoles.Admin))
        {
            return false;
        }

        var administrators =
            await _userManager.GetUsersInRoleAsync(AppRoles.Admin);

        return administrators.Count <= 1;
    }

    private BadRequestObjectResult IdentityError(
        IdentityResult result)
    {
        return BadRequest(new
        {
            Errors = result.Errors.Select(
                error => error.Description)
        });
    }
}
