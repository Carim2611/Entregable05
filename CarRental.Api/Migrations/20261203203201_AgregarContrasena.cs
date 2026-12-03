using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CarRental.Api.Migrations;

/// <inheritdoc />
public partial class _20261203203201_AgregarContrasena : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<string>(
            name: "Contrasena",
            table: "Usuario",
            type: "nvarchar(20)",
            maxLength: 20,
            nullable: false,
            defaultValue: "");

        migrationBuilder.CreateIndex(
            name: "IX_Usuario_Correo",
            table: "Usuario",
            column: "Correo",
            unique: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropIndex(
            name: "IX_Usuario_Correo",
            table: "Usuario");

        migrationBuilder.DropColumn(
            name: "Contrasena",
            table: "Usuario");
    }
}
