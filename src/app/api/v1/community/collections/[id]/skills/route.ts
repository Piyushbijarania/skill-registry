import { NextRequest } from 'next/server';
import { communityService } from '@/server/services/community.service';
import { addSkillToCollectionSchema } from '@/server/types/community.types';
import { successResponse, errorResponse, getAuthUser } from '@/server/utils/routeHandler';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = getAuthUser(req);
    const { id } = await context.params;
    const body = await req.json();
    const { skillId } = addSkillToCollectionSchema.parse(body);

    const item = await communityService.addSkillToCollection(user.id, id, skillId);
    return successResponse(item, undefined, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
