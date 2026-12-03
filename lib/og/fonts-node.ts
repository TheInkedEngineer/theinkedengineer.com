export async function loadFontFromFs(file: string) {
  const fs = await import('node:fs/promises')
  const path = `${process.cwd()}/public/fonts/${file}`
  const buf = await fs.readFile(path)
  return new Uint8Array(buf).buffer
}
