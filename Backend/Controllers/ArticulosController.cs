using Microsoft.AspNetCore.Mvc;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ArticulosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ArticulosController(AppDbContext context)
        {
            _context = context;
        }

        // 1. GET: api/Articulos (Se usa en el panel de administración para listar todos)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Articulo>>> GetArticulos()
        {
            return await _context.Articulos.ToListAsync();
        }

        // 2. GET: api/Articulos/ART01 (Acá buscamos por código para el escáner del POS)
        [HttpGet("{codigo}")]
        public async Task<ActionResult<Articulo>> GetArticulo(string codigo)
        {
            var articulo = await _context.Articulos.FindAsync(codigo);

            if (articulo == null)
            {
                return NotFound(new { mensaje = "Artículo no encontrado" });
            }

            return articulo;
        }

        // 3. POST: api/Articulos (sE crea uno nuevo)
        [HttpPost]
        public async Task<ActionResult<Articulo>> PostArticulo(Articulo articulo)
        {
            // Validacione sugún los requerimientos
            if (articulo.Precio <= 0)
            {
                return BadRequest(new { mensaje = "El precio debe ser mayor a 0" });
            }

            // Verificar si ya existe el código
            if (await _context.Articulos.AnyAsync(a => a.Codigo == articulo.Codigo))
            {
                return BadRequest(new { mensaje = "El código de artículo ya existe" });
            }

            _context.Articulos.Add(articulo);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetArticulo", new { codigo = articulo.Codigo }, articulo);
        }

        // 4. PUT: api/Articulos (Actualizar los productos por código)
        [HttpPut("{codigo}")]
        public async Task<IActionResult> PutArticulo(string codigo, Articulo articulo)
        {
            if (codigo != articulo.Codigo)
            {
                return BadRequest(new { mensaje = "El código del cuerpo no coincide con la URL" });
            }

            if (articulo.Precio <= 0)
            {
                return BadRequest(new { mensaje = "El precio debe ser mayor a 0" });
            }

            _context.Entry(articulo).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ArticuloExists(codigo))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // 5. DELETE: api/Articulos/{codigo}
[HttpDelete("{codigo}")]
public async Task<IActionResult> DeleteArticulo(string codigo)
{
    var articulo = await _context.Articulos.FindAsync(codigo);
    if (articulo == null)
    {
        return NotFound(new { mensaje = "El artículo no existe." });
    }

    try
    {
        _context.Articulos.Remove(articulo);
        await _context.SaveChangesAsync();
    }
    catch (DbUpdateException)
    {
        return BadRequest(new { mensaje = "No se puede eliminar el artículo porque ya tiene ventas registradas (Historial)." });
    }
    catch (Exception ex)
    {
        return StatusCode(500, new { mensaje = "Ocurrió un error interno al intentar eliminar." });
    }

    return NoContent();
}

        private bool ArticuloExists(string codigo)
        {
            return _context.Articulos.Any(e => e.Codigo == codigo);
        }
    }
}