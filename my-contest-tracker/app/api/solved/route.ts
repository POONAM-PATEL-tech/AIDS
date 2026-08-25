import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'solved-problems.json');

async function readSolvedIds(): Promise<string[]> {
  try {
    const fileContent = await fs.readFile(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(fileContent) as { solved_ids?: unknown };

    if (!Array.isArray(parsed.solved_ids)) {
      return [];
    }

    const normalized = parsed.solved_ids.filter((value): value is string => typeof value === 'string' && value.trim().length > 0);
    return [...new Set(normalized)];
  } catch {
    return [];
  }
}

async function writeSolvedIds(ids: string[]) {
  const normalizedIds = [...new Set(ids.filter((value): value is string => typeof value === 'string' && value.trim().length > 0))];
  await fs.writeFile(DATA_FILE, JSON.stringify({ solved_ids: normalizedIds }, null, 2));
  return normalizedIds;
}

export async function GET() {
  const solvedIds = await readSolvedIds();
  return Response.json({ solved_ids: solvedIds });
}

export async function PUT(request: Request) {
  const body = await request.json().catch(() => ({}));
  const solvedIds = Array.isArray(body.solved_ids) ? body.solved_ids : [];
  const persisted = await writeSolvedIds(solvedIds);

  return Response.json({ solved_ids: persisted });
}
