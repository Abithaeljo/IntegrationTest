using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentApi.Models;

namespace StudentApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CountryController : ControllerBase
    {
        private readonly AppDbContext _context;
        public CountryController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet]
        public IActionResult GetAllCountries()
        {
            using var conn = _context.Database.GetDbConnection();
            conn.Open();
            using var cmd = conn.CreateCommand();
            cmd.CommandText = "SELECT * FROM country order By Sort_Order";
            var countries = new List<Country>();
            using var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                var country = new Country
                {
                    Id = reader.GetGuid(0),
                    Name = reader.GetString(1),
                    Sort_Order = reader.GetInt32(2)
                };
                countries.Add(country);
            }
            return Ok(countries);
        }
        [HttpPost]
        public async Task<IActionResult> Post(Country country)
        {
            country.Id = Guid.NewGuid();
            _context.Countries.Add(country);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetAllCountries), new { id = country.Id }, country);


        }
        [HttpPatch("{id}")]
        public async Task<IActionResult> UpdateCountry(Guid id, Country country)
        {
            var existingCountry = await _context.Countries.FindAsync(id);
            if (existingCountry == null)
            {
                return NotFound();
            }
            existingCountry.Name = country.Name;
            existingCountry.Sort_Order = country.Sort_Order;
            await _context.SaveChangesAsync();
            return NoContent();
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCountry(Guid id)
        {
            using var conn = _context.Database.GetDbConnection();
            conn.Open();
            using var cmd = conn.CreateCommand();
            cmd.CommandText = "DELETE FROM country WHERE id = @id";
            var param = cmd.CreateParameter();
            param.ParameterName = "@id";
            param.Value = id;
            cmd.Parameters.Add(param);
            var rowsAffected = await cmd.ExecuteNonQueryAsync();
            if (rowsAffected == 0)
            {
                return NotFound();
            }
            return NoContent();

        }
    }
}
