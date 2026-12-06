using System.ComponentModel.DataAnnotations;

namespace API.Dtos;

public class CreatePsnAccountDto
{
    [EmailAddress]
    [Required]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;
    
    public int GameId { get; set; }
    public string? Note { get; set; }
}
