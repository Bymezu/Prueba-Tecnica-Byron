using System;
using System.Collections.Generic;

namespace Backend.Models;

public partial class Factura
{
    public int Id { get; set; }

    public DateTime? Fecha { get; set; }

    public int UsuarioId { get; set; }

    public decimal Total { get; set; }

    public virtual ICollection<FacturaDetalle> FacturaDetalles { get; set; } = new List<FacturaDetalle>();

    public virtual Usuario Usuario { get; set; } = null!;
}
