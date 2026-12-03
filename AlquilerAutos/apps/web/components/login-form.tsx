"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input"
import { api, type Usuario } from "@/lib/api"

type Modo = "login" | "registro" | "cambiar"

const textos = {
  login: {
    titulo: "Bienvenido de nuevo",
    descripcion: "Inicia sesión con tu correo y contraseña",
    boton: "Iniciar sesión",
  },
  registro: {
    titulo: "Crear cuenta",
    descripcion: "Completa los datos para registrarte",
    boton: "Registrarme",
  },
  cambiar: {
    titulo: "Cambiar contraseña",
    descripcion: "Ingresa tu correo, tu contraseña actual y la nueva",
    boton: "Cambiar contraseña",
  },
}

export function LoginForm() {
  const router = useRouter()
  const [modo, setModo] = useState<Modo>("login")
  const [nombre, setNombre] = useState("")
  const [correo, setCorreo] = useState("")
  const [contrasena, setContrasena] = useState("")
  const [contrasenaNueva, setContrasenaNueva] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [exito, setExito] = useState<string | null>(null)
  const [cargando, setCargando] = useState(false)

  function irAModo(nuevo: Modo, mensajeExito: string | null = null) {
    setModo(nuevo)
    setError(null)
    setExito(mensajeExito)
    setContrasena("")
    setContrasenaNueva("")
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setExito(null)
    setCargando(true)

    try {
      if (modo === "registro") {
        const res = await api<{ mensaje: string }>("/api/auth/registro", {
          nombre,
          correo,
          contrasena,
        })
        irAModo("login", res.mensaje)
      } else if (modo === "cambiar") {
        const res = await api<{ mensaje: string }>("/api/auth/cambiar-contrasena", {
          correo,
          contrasenaActual: contrasena,
          contrasenaNueva,
        })
        irAModo("login", res.mensaje)
      } else {
        const usuario = await api<Usuario>("/api/auth/login", {
          correo,
          contrasena,
        })
        localStorage.setItem("usuario", JSON.stringify(usuario))
        router.push("/autos")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado.")
    } finally {
      setCargando(false)
    }
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">{textos[modo].titulo}</CardTitle>
        <CardDescription>{textos[modo].descripcion}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            {modo === "registro" && (
              <Field>
                <FieldLabel htmlFor="nombre">Nombre</FieldLabel>
                <Input
                  id="nombre"
                  maxLength={20}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              </Field>
            )}

            <Field>
              <FieldLabel htmlFor="correo">Correo electrónico</FieldLabel>
              <Input
                id="correo"
                type="email"
                placeholder="correo@ejemplo.com"
                maxLength={40}
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </Field>

            <Field>
              <div className="flex items-center">
                <FieldLabel htmlFor="contrasena">
                  {modo === "cambiar" ? "Contraseña actual" : "Contraseña"}
                </FieldLabel>
                {modo === "login" && (
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      irAModo("cambiar")
                    }}
                    className="ml-auto text-sm underline-offset-4 hover:underline"
                  >
                    ¿Olvidaste tu contraseña?
                  </a>
                )}
              </div>
              <Input
                id="contrasena"
                type="password"
                maxLength={20}
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />
            </Field>

            {modo === "cambiar" && (
              <Field>
                <FieldLabel htmlFor="contrasenaNueva">Nueva contraseña</FieldLabel>
                <Input
                  id="contrasenaNueva"
                  type="password"
                  maxLength={20}
                  value={contrasenaNueva}
                  onChange={(e) => setContrasenaNueva(e.target.value)}
                  required
                />
              </Field>
            )}

            {error && <p className="text-sm text-destructive">{error}</p>}
            {exito && <p className="text-sm text-green-600">{exito}</p>}

            <Field>
              <Button type="submit" disabled={cargando}>
                {cargando ? "Cargando..." : textos[modo].boton}
              </Button>
              <FieldDescription className="text-center">
                {modo === "login" ? (
                  <>
                    ¿No tienes cuenta?{" "}
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        irAModo("registro")
                      }}
                    >
                      Regístrate
                    </a>
                  </>
                ) : (
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      irAModo("login")
                    }}
                  >
                    Volver a iniciar sesión
                  </a>
                )}
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}