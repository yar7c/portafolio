// El contrato está en `docs/API.md`. No hay base de datos: la lista sale de `data/`.
import type { NextRequest } from 'next/server';
import { TECHNOLOGIES } from '@/data/technologies';
import { answerTechnologies } from '@/domain/api';

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const { status, body } = answerTechnologies(TECHNOLOGIES, {
    grupo: searchParams.get('grupo'),
    fallo: searchParams.get('fallo'),
  });
  return Response.json(body, { status });
}
