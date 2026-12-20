import { NextRequest } from 'next/server';
import { communityService } from '@/server/services/community.service';
import { voteSkillSchema } from '@/server/types/community.types';
import { successResponse, errorResponse, getAuthUser } from '@/server/utils/routeHandler';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const user = getAuthUser(req);
    const { slug } = await context.params;
    const body = await req.json();
    const { voteValue } = voteSkillSchema.parse(body);

    const result = await communityService.voteSkill(user.id, slug, voteValue);
    return successResponse(result, undefined, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
