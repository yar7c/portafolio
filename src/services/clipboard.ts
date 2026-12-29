/** Copia un texto al portapapeles. La promesa falla si el navegador no lo permite. */
export async function copyText(text: string): Promise<void> {
  await navigator.clipboard.writeText(text);
}
