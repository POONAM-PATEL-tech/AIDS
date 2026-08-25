import { getProblemById } from '@/data/problems';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const problem = getProblemById(id);

  if (!problem) {
    return Response.json({ error: 'Problem not found' }, { status: 404 });
  }

  return Response.json(problem);
}
