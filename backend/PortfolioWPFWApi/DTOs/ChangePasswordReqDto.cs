using System.ComponentModel.DataAnnotations;

namespace PortfolioWPFWApi.DTOs;

public class ChangePasswordReqDto
{
    [Required]
    public string CurrentPassword { get; set; } = string.Empty;

    [Required]
    [MinLength(12)]
    public string NewPassword { get; set; } = string.Empty;
}
