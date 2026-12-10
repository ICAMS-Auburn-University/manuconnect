import { readFile } from 'node:fs/promises';
import path from 'node:path';

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  if (process.env.NODE_ENV !== 'development') return new Response(null, { status: 404 });
  const { name } = await params;
  if (!['cube.step', 'cube2.step'].includes(name)) return new Response(null, { status: 404 });
  const contents = await readFile(path.join(process.cwd(), 'node_modules/occt-import-js/test/testfiles/cube-fcstd', name));
  return new Response(Uint8Array.from(contents).buffer, { headers: { 'Content-Type': 'application/octet-stream' } });
}