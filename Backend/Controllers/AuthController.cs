using Microsoft.AspNetCore.Mvc;
using Backend.Models; // Para acceder al DbContext y Usuario
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Inyección de dependencias: Recibimos la conexión a la BD
        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        // POST: api/Auth/login
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            // 1. Buscamos el usuario en la BD que coincida en Nombre Y Clave
            // Nota: En un entorno real, me gustaría aplicar hashing y salting a las contraseñas, 
            var usuario = await _context.Usuarios
                .FirstOrDefaultAsync(u => u.NombreUsuario == request.Usuario && u.Clave == request.Clave);

            // 2. Si no existe, retornamos 401 (Unauthorized)
            if (usuario == null)
            {
                return Unauthorized(new { mensaje = "Credenciales incorrectas" });
            }

            // 3. Si existe, retornamos 200 (OK) con los datos del usuario
            // Retornamos el ID porque es necesario para crear facturas después
            return Ok(new 
            { 
                mensaje = "Login exitoso", 
                usuarioId = usuario.Id, 
                nombre = usuario.NombreUsuario 
            });
        }
    }

    // Clase auxiliar para recibir los datos del Login (DTO)
    // Nota: En un entorno real, usaría Data Annotations para validaciones
    public class LoginRequest
    {
        public string Usuario { get; set; } = null!;
        public string Clave { get; set; } = null!;
    }
}