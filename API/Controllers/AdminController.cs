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

    [HttpPost("accounts")]
    public async Task<ActionResult> CreatePsnAccount(CreatePsnAccountDto dto)
    {
        var game = await context.Games.FindAsync(dto.GameId);

        if (game == null) return Problem("Не удалось найти игру", statusCode: 400);

        var psnAccount = new PsnAccount
        {
            Email = dto.Email,
            Password = dto.Password,
            GameId = dto.GameId,
            Status = AccountStatus.Active,
            Note = dto.Note
        };

        context.PsnAccounts.Add(psnAccount);

        try
        {
            await context.SaveChangesAsync();
        }
        catch (DbUpdateException ex) when (ex.IsUniqueViolation())
        {
            return Problem("Данный email уже занят", statusCode: 409);
        }

        return StatusCode(StatusCodes.Status201Created, new { id = psnAccount.Id });
    }

    [HttpPut("rentals/{id:int}/complete")]
    public async Task<ActionResult> CompleteRental(int id)
    {
        var rental = await context.Rentals.FindAsync(id);

        if (rental == null) return NotFound();

        if (rental.Status != RentalStatus.Active)
            return Problem("Аренда уже завершена", statusCode: 409);

        rental.Status = RentalStatus.Completed;

        await context.SaveChangesAsync();

        return NoContent();
    }

    [HttpGet("games")]
    public async Task<ActionResult<List<AdminGameDto>>> GetGames()
    {
        return await context.Games
            .OrderBy(g => g.Name)
            .Select(GameMappings.ToAdminDto)
            .ToListAsync();
    }
}
