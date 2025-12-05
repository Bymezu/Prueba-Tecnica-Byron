using Microsoft.AspNetCore.Mvc;
using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FacturasController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Constructor
        public FacturasController(AppDbContext context)
        {
            _context = context;
        }

        // POST: api/Facturas (Guardar venta)
        [HttpPost]
        public async Task<ActionResult<Factura>> PostFactura(CrearFacturaDto facturaDto)
        {
            // Validacion 1: La factura debe tener detalles
            if (facturaDto.Detalles == null || !facturaDto.Detalles.Any())
            {
                return BadRequest(new { mensaje = "La factura debe tener al menos un artículo." });
            }

            // Usamos una transacción para asegurar integridad
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                // 1. Crear el Encabezado
                var nuevaFactura = new Factura
                {
                    UsuarioId = facturaDto.UsuarioId,
                    Fecha = DateTime.Now,
                    Total = 0
                };

                _context.Facturas.Add(nuevaFactura);
                await _context.SaveChangesAsync();

                decimal totalFactura = 0;

                // 2. Procesar los Detalles
                foreach (var item in facturaDto.Detalles)
                {
                    var articuloDb = await _context.Articulos.FindAsync(item.ArticuloId);

                    if (articuloDb == null)
                    {
                        throw new Exception($"El artículo con código {item.ArticuloId} no existe.");
                    }

                    decimal precio = articuloDb.Precio;
                    decimal montoIva = articuloDb.AplicaIva ? precio * 0.13m : 0;
                    decimal subTotalLinea = (precio + montoIva) * item.Cantidad;

                    var detalle = new FacturaDetalle
                    {
                        FacturaId = nuevaFactura.Id,
                        ArticuloId = item.ArticuloId,
                        Cantidad = item.Cantidad,
                        PrecioUnitario = precio,
                        MontoIva = montoIva,
                        SubTotalLinea = subTotalLinea
                    };

                    _context.FacturaDetalles.Add(detalle);
                    totalFactura += subTotalLinea;
                }

                // 3. Actualizar Total
                nuevaFactura.Total = totalFactura;
                await _context.SaveChangesAsync();

                await transaction.CommitAsync();

                return CreatedAtAction("GetFactura", new { id = nuevaFactura.Id }, new { id = nuevaFactura.Id, total = totalFactura, mensaje = "Venta registrada correctamente" });
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                return BadRequest(new { mensaje = "Error al procesar la venta: " + ex.Message });
            }
        }

        // GET: api/Facturas {id} (Obtener factura con detalles)
        [HttpGet("{id}")]
        public async Task<ActionResult<object>> GetFactura(int id)
        {
            var factura = await _context.Facturas
                .Include(f => f.Usuario)
                .Include(f => f.FacturaDetalles)
                .ThenInclude(d => d.Articulo)
                .FirstOrDefaultAsync(f => f.Id == id);

            if (factura == null)
            {
                return NotFound();
            }

            return new
            {
                Folio = factura.Id,
                Fecha = factura.Fecha,
                Cajero = factura.Usuario.NombreUsuario,
                Total = factura.Total,
                Detalles = factura.FacturaDetalles.Select(d => new
                {
                    Producto = d.Articulo.Nombre,
                    Cantidad = d.Cantidad,
                    Precio = d.PrecioUnitario,
                    IVA = d.MontoIva,
                    Subtotal = d.SubTotalLinea
                })
            };
        }
    }

    // DTOs con 'required' para evitar warnings de CS8618
    // Los warnings de CS8618 son sobre propiedades no inicializadas en clases no nulas.
    public class CrearFacturaDto
    {
        public int UsuarioId { get; set; }
        public required List<DetalleFacturaDto> Detalles { get; set; }
    }

    public class DetalleFacturaDto
    {
        public required string ArticuloId { get; set; }
        public int Cantidad { get; set; }
    }
}