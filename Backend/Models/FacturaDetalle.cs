using System;
using System.Collections.Generic;

namespace Backend.Models;

public partial class FacturaDetalle
{
    public int Id { get; set; }

    public int FacturaId { get; set; }

    public string ArticuloId { get; set; } = null!;

    public int Cantidad { get; set; }

    public decimal PrecioUnitario { get; set; }

    public decimal MontoIva { get; set; }

    public decimal SubTotalLinea { get; set; }

    public virtual Articulo Articulo { get; set; } = null!;

    public virtual Factura Factura { get; set; } = null!;
}
