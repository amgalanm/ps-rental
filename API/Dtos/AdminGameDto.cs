using Core.Entities;

namespace API.Dtos;

public class AdminGameDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public GamePlatform Platform { get; set; }
    public decimal PriceWithActivation { get; set; }
    public decimal PriceWithoutActivation { get; set; }
    public bool IsArchived { get; set; }
    public int ActiveAccountsCount { get; set; }
}
