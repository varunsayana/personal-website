/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */
import config from '@payload-config'
import '@payloadcms/next/css'
import {
  REST_DELETE,
  REST_GET,
  REST_OPTIONS,
  REST_PATCH,
  REST_POST,
  REST_PUT,
} from '@payloadcms/next/routes'

function withDatabase(handler: ReturnType<typeof REST_GET>) {
  return (...args: Parameters<typeof handler>) => {
    if (!process.env.DATABASE_URL) return new Response(null, { status: 404 })
    return handler(...args)
  }
}

export const GET = withDatabase(REST_GET(config))
export const POST = withDatabase(REST_POST(config))
export const DELETE = withDatabase(REST_DELETE(config))
export const PATCH = withDatabase(REST_PATCH(config))
export const PUT = withDatabase(REST_PUT(config))
export const OPTIONS = withDatabase(REST_OPTIONS(config))
