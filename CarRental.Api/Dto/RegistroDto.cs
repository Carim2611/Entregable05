using System.ComponentModel.DataAnnotations;

namespace CarRental.Api.Dto;

public class RegistroDto
{
    [Required(ErrorMessage = "El nombre es obligatorio.")]
    [MaxLength(20, ErrorMessage = "El nombre no puede pasar de 20 caracteres.")]
    public string Nombre { get; set; }

    [Required(ErrorMessage = "El correo es obligatorio.")]
    [EmailAddress(ErrorMessage = "El correo no es válido.")]
    [MaxLength(40, ErrorMessage = "El correo no puede pasar de 40 caracteres.")]
    public string Correo { get; set; }

    [Required(ErrorMessage = "La contraseña es obligatoria.")]
    [MinLength(6, ErrorMessage = "La contraseña debe tener al menos 6 caracteres.")]
    [MaxLength(20, ErrorMessage = "La contraseña no puede pasar de 20 caracteres.")]
    public string Contrasena { get; set; }
}

public class LoginDto
{
    [Required(ErrorMessage = "El correo es obligatorio.")]
    public string Correo { get; set; }

    [Required(ErrorMessage = "La contraseña es obligatoria.")]
    public string Contrasena { get; set; }
}

public class CambiarContrasenaDto
{
    [Required(ErrorMessage = "El correo es obligatorio.")]
    public string Correo { get; set; }

    [Required(ErrorMessage = "La contraseña actual es obligatoria.")]
    public string ContrasenaActual { get; set; }

    [Required(ErrorMessage = "La nueva contraseña es obligatoria.")]
    [MinLength(6, ErrorMessage = "La nueva contraseña debe tener al menos 6 caracteres.")]
    [MaxLength(20, ErrorMessage = "La nueva contraseña no puede pasar de 20 caracteres.")]
    public string ContrasenaNueva { get; set; }
}