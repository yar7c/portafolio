/**
 * La dirección pública del sitio, con las variables que pone Vercel: la de la
 * rama en una vista previa y la de producción en lo demás. Sin ellas, la local.
 */
export function siteUrl(env: Record<string, string | undefined>): string {
  const host =
    env.VERCEL_ENV === 'preview'
      ? (env.VERCEL_BRANCH_URL ?? env.VERCEL_URL)
      : (env.VERCEL_PROJECT_PRODUCTION_URL ?? env.VERCEL_URL);
  return host ? `https://${host}` : 'http://localhost:3000';
}
