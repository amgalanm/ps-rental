using System.ComponentModel.DataAnnotations;

namespace API.Dtos;

public class UpdatePsnPasswordDto
{
    [Required]
    public string NewPassword { get; set; } = string.Empty;
}
