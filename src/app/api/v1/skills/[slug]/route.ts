import { NextRequest } from 'next/server';
import { skillService } from '@/server/services/skill.service';
import { successResponse, errorResponse } from '@/server/utils/routeHandler';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const skill = await skillService.getSkillBySlug(slug);
    return successResponse(skill, undefined, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
