IF NOT EXISTS (SELECT *
FROM sys.databases
WHERE name = 'PruebaTecnicaDB')
BEGIN
    CREATE DATABASE PruebaTecnicaDB;
END
GO

USE PruebaTecnicaDB;
GO

-- TABLA 1: USUARIOS
IF OBJECT_ID('Usuarios', 'U') IS NOT NULL DROP TABLE Usuarios;
CREATE TABLE Usuarios
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    NombreUsuario VARCHAR(50) NOT NULL UNIQUE,
    Clave VARCHAR(100) NOT NULL
    -- Se realizz validacion simple
);
GO

-- TABLA 2: ARTICULOS
IF OBJECT_ID('Articulos', 'U') IS NOT NULL DROP TABLE Articulos;
CREATE TABLE Articulos
(
    Codigo VARCHAR(20) PRIMARY KEY,
    -- "ART01" sugiere alfanumérico 
    Nombre VARCHAR(100) NOT NULL,
    Precio DECIMAL(18, 2) NOT NULL,
    -- Mayor a 0
    AplicaIVA BIT NOT NULL DEFAULT 0
    -- Check booleano
);
GO

-- TABLA 3: FACTURAS (ENCABEZADO)
IF OBJECT_ID('Facturas', 'U') IS NOT NULL DROP TABLE Facturas;
CREATE TABLE Facturas
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    -- Consecutivo automático
    Fecha DATETIME DEFAULT GETDATE(),
    UsuarioId INT NOT NULL,
    Total DECIMAL(18, 2) NOT NULL,
    CONSTRAINT FK_Facturas_Usuarios FOREIGN KEY (UsuarioId) REFERENCES Usuarios(Id)
);
GO

-- TABLA 4: FACTURA_DETALLES (DETALLE)
-- Relación con artículos y desglose de montos
IF OBJECT_ID('FacturaDetalles', 'U') IS NOT NULL DROP TABLE FacturaDetalles;
CREATE TABLE FacturaDetalles
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    FacturaId INT NOT NULL,
    ArticuloId VARCHAR(20) NOT NULL,
    Cantidad INT NOT NULL,
    PrecioUnitario DECIMAL(18, 2) NOT NULL,
    MontoIVA DECIMAL(18, 2) NOT NULL,
    -- 13% si aplica
    SubTotalLinea DECIMAL(18, 2) NOT NULL,
    -- (Precio + IVA) * Cantidad

    CONSTRAINT FK_Detalles_Factura FOREIGN KEY (FacturaId) REFERENCES Facturas(Id),
    CONSTRAINT FK_Detalles_Articulo FOREIGN KEY (ArticuloId) REFERENCES Articulos(Codigo)
);
GO


-- DATOS DE PRUEBA
-- Para poder probar el Login y el POS inmediatamente
-- Usuario Admin
INSERT INTO Usuarios
    (NombreUsuario, Clave)
VALUES
    ('admin', '1234');

-- Artículos de ejemplo
INSERT INTO Articulos
    (Codigo, Nombre, Precio, AplicaIVA)
VALUES
    ('ART01', 'Teclado', 1000.00, 1),
    -- Aplica IVA
    ('ART02', 'Mouse', 500.00, 0);    -- No Aplica IVA
GO
