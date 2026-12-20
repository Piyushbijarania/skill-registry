import { NextRequest } from 'next/server';
import { compositionService } from '@/server/services/composition.service';
import { composeSkillsSchema } from '@/server/types/composition.types';
import { successResponse, errorResponse, getAuthUser } from '@/server/utils/routeHandler';

export async function POST(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    const body = await req.json();
    const validatedInput = composeSkillsSchema.parse(body);

    const result = await compositionService.composeSkills(user.id, validatedInput);
    return successResponse(result, undefined, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
