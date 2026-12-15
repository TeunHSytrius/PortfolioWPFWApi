using System.ComponentModel.DataAnnotations;

namespace PortfolioWPFWApi.DTOs;

public class UpdateUserNameReqDto
{
    [Required]
    [StringLength(50, MinimumLength = 3)]
    public string UserName { get; set; } = string.Empty;

    [Required]
    public string CurrentPassword { get; set; } = string.Empty;
}
