"use client"

import { useEffect, useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Field, FieldGroup, FieldLabel } from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input"
import { api } from "@/lib/api"

type Auto = {
  id: number
  marca: string
  modelo: string
  precio: number
  anio: number
}

export default function AutosPage() {
  const router = useRouter()
  const [listo, setListo] = useState(false)
  const [autos, setAutos] = useState<Auto[]>([])
  const [editandoId, setEditandoId] = useState<number | null>(null)
  const [marca, setMarca] = useState("")
  const [modelo, setModelo] = useState("")
  const [precio, setPrecio] = useState("")
  const [anio, setAnio] = useState(String(new Date().getFullYear()))
  const [error, setError] = useState<string | null>(null)
  const [cargando, setCargando] = useState(false)

  async function cargarAutos() {
    try {
      setAutos(await api<Auto[]>("/api/autos", undefined, "GET"))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado.")
    }
  }

  useEffect(() => {
    if (!localStorage.getItem("usuario")) {
      router.replace("/login")
      return
    }
    setListo(true)
    cargarAutos()
  }, [router])

  function limpiarFormulario() {
    setEditandoId(null)
    setMarca("")
    setModelo("")
    setPrecio("")
    setAnio(String(new Date().getFullYear()))
  }

  async function guardar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setCargando(true)

    const auto = {
      id: editandoId ?? 0,
      marca,
      modelo,
      precio: Number(precio),
      anio: Number(anio),
    }

    try {
      if (editandoId) {
        await api(`/api/autos/${editandoId}`, auto, "PUT")
      } else {
        await api("/api/autos", auto, "POST")
      }
      limpiarFormulario()
      await cargarAutos()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado.")
    } finally {
      setCargando(false)
    }
  }

  function editar(auto: Auto) {
    setEditandoId(auto.id)
    setMarca(auto.marca)
    setModelo(auto.modelo)
    setPrecio(String(auto.precio))
    setAnio(String(auto.anio))
    setError(null)
  }

  async function eliminar(auto: Auto) {
    if (!confirm(`¿Eliminar ${auto.marca} ${auto.modelo}?`)) return
    setError(null)
    try {
      await api(`/api/autos/${auto.id}`, undefined, "DELETE")
      if (editandoId === auto.id) limpiarFormulario()
      await cargarAutos()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado.")
    }
  }

  function cerrarSesion() {
    localStorage.removeItem("usuario")
    router.replace("/login")
  }

  if (!listo) return null

  return (
    <div className="min-h-svh bg-muted p-6 md:p-10">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Autos</h1>
          <Button variant="outline" onClick={cerrarSesion}>
            Cerrar sesión
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{editandoId ? "Editar auto" : "Nuevo auto"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={guardar}>
              <FieldGroup>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="marca">Marca</FieldLabel>
                    <Input
                      id="marca"
                      value={marca}
                      onChange={(e) => setMarca(e.target.value)}
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="modelo">Modelo</FieldLabel>
                    <Input
                      id="modelo"
                      value={modelo}
                      onChange={(e) => setModelo(e.target.value)}
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="precio">Precio</FieldLabel>
                    <Input
                      id="precio"
                      type="number"
                      step="0.01"
                      min="0"
                      value={precio}
                      onChange={(e) => setPrecio(e.target.value)}
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="anio">Año</FieldLabel>
                    <Input
                      id="anio"
                      type="number"
                      value={anio}
                      onChange={(e) => setAnio(e.target.value)}
                      required
                    />
                  </Field>
                </div>

                {error && <p className="text-sm text-destructive">{error}</p>}

                <div className="flex gap-2">
                  <Button type="submit" disabled={cargando}>
                    {cargando
                      ? "Guardando..."
                      : editandoId
                        ? "Guardar cambios"
                        : "Agregar auto"}
                  </Button>
                  {editandoId && (
                    <Button type="button" variant="outline" onClick={limpiarFormulario}>
                      Cancelar
                    </Button>
                  )}
                </div>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="overflow-x-auto pt-6">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="py-2 pr-4">Marca</th>
                  <th className="py-2 pr-4">Modelo</th>
                  <th className="py-2 pr-4">Año</th>
                  <th className="py-2 pr-4">Precio</th>
                  <th className="py-2"></th>
                </tr>
              </thead>
              <tbody>
                {autos.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-muted-foreground">
                      No hay autos registrados.
                    </td>
                  </tr>
                )}
                {autos.map((auto) => (
                  <tr key={auto.id} className="border-b last:border-0">
                    <td className="py-2 pr-4">{auto.marca}</td>
                    <td className="py-2 pr-4">{auto.modelo}</td>
                    <td className="py-2 pr-4">{auto.anio}</td>
                    <td className="py-2 pr-4">{auto.precio}</td>
                    <td className="flex justify-end gap-2 py-2">
                      <Button size="sm" variant="outline" onClick={() => editar(auto)}>
                        Editar
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => eliminar(auto)}>
                        Eliminar
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}