export const API_URL = "http://localhost:5240"

export type Usuario = { id: number; nombre: string; correo: string }

type Respuesta =
  | { mensaje?: string; errors?: Record<string, string[]> }
  | string
  | null

export async function api<T = unknown>(
  path: string,
  body?: object,
  method = "POST"
): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error("No se pudo conectar con el servidor.")
  }

  const texto = await res.text()
  let data: Respuesta = null
  try {
    data = texto ? JSON.parse(texto) : null
  } catch {
    data = null
  }

  if (!res.ok) {
    if (typeof data === "string") throw new Error(data)
    if (data?.mensaje) throw new Error(data.mensaje)
    if (data?.errors) {
      const primero = Object.values(data.errors)[0]
      if (primero?.[0]) throw new Error(primero[0])
    }
    // BadRequest("texto") del backend llega como texto plano
    if (texto && data === null) throw new Error(texto)
    throw new Error("Ocurrió un error inesperado.")
  }

  return data as T
}