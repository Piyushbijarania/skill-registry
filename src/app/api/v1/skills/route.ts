import { NextRequest } from 'next/server';
import { skillService } from '@/server/services/skill.service';
import { createSkillSchema, listSkillsQuerySchema } from '@/server/types/skill.types';
import { successResponse, errorResponse, getAuthUser } from '@/server/utils/routeHandler';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || undefined;
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : 1;
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 10;

    const validatedQuery = listSkillsQuerySchema.parse({ search, page, limit });
    const result = await skillService.listSkills(validatedQuery);

    return successResponse(result.skills, result.pagination, 200);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    const body = await req.json();
    const validatedInput = createSkillSchema.parse(body);

    const skill = await skillService.createSkill(user.id, validatedInput);
    return successResponse(skill, undefined, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
