using API.Dtos;
using API.Mappings;
using Core.Entities;
using Infrastructure.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers;

[ApiController]
[Authorize(Roles = "Admin")]
[Route("api/admin")]
public class AdminController(StoreContext context) : ControllerBase
{
    [HttpGet("rentals/expired")]
    public async Task<ActionResult<List<AdminRentalDto>>> GetExpiredRentals()
    {
        return await context.Rentals
            .Where(r => r.Status == RentalStatus.Active && r.EndDate < DateTime.UtcNow)
            .Select(RentalMappings.ToAdminDto)
            .ToListAsync();
    }

    [HttpPut("accounts/{id:int}/password")]
    public async Task<ActionResult> ChangePassword(int id, UpdatePsnPasswordDto dto)
    {
        var account = await context.PsnAccounts.FindAsync(id);

        if (account == null) return NotFound();

        account.Password = dto.NewPassword;

        await context.SaveChangesAsync();

        return NoContent();
    }

    [HttpPut("games/{id:int}/archive")]
    public async Task<ActionResult> ArchiveGame(int id)
    {
        var game = await context.Games.FindAsync(id);

        if (game == null) return NotFound();

        game.IsArchived = true;

        await context.SaveChangesAsync();

        return NoContent();
    }

    [HttpPut("games/{id:int}/unarchive")]
    public async Task<ActionResult> UnarchiveGame(int id)
    {
        var game = await context.Games.FindAsync(id);

        if (game == null) return NotFound();

        game.IsArchived = false;

        await context.SaveChangesAsync();

        return NoContent();
    }
}
