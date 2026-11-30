using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CarRental.Api.Models;

[Table("Alquiler")]
public class Alquiler
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Required]
    [Column("UsuarioId")]
    public int UsuarioId { get; set; }

    [Column("Usuario")]
    public Usuario Usuario { get; set; }

    [Required]
    [Column("AutoId")]
    public int AutoId { get; set; }

    [Column("Auto")]
    public Auto Auto { get; set; }

    [Column("FechaInicio")]
    public DateTime FechaInicio { get; set; }

    [Column("FechaFin")]
    public DateTime FechaFin { get; set; }

    public decimal Precio { get; set; }
}