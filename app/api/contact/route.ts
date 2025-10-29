
// Esta ruta API no se usa en la versión estática para S3
// El formulario de contacto abre Gmail directamente sin base de datos

export const dynamic = 'force-static'

export function GET() {
  return new Response('API route not available in static export', { status: 404 })
}

export function POST() {
  return new Response('API route not available in static export', { status: 404 })
}
