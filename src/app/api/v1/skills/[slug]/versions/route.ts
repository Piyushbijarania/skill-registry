import { NextRequest } from 'next/server';
import { skillService } from '@/server/services/skill.service';
import { publishVersionSchema } from '@/server/types/skill.types';
import { successResponse, errorResponse, getAuthUser } from '@/server/utils/routeHandler';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const user = getAuthUser(req);
    const { slug } = await context.params;
    const body = await req.json();
    const validatedInput = publishVersionSchema.parse(body);

    const version = await skillService.publishVersion(
      user.id,
      user.role,
      slug,
      validatedInput
    );

    return successResponse(version, undefined, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
