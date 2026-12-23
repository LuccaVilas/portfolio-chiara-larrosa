const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Dirección pública del sitio; en Vercel la completa la propia plataforma. */
export const siteUrl = new URL(host ? `https://${host}` : "http://localhost:3000");
