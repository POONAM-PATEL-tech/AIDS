import { getAllProblems } from '@/data/problems';

export async function GET() {
  return Response.json(getAllProblems());
}
