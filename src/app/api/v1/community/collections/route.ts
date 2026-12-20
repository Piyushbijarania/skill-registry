import { NextRequest } from 'next/server';
import { communityService } from '@/server/services/community.service';
import { createCollectionSchema } from '@/server/types/community.types';
import { successResponse, errorResponse, getAuthUser } from '@/server/utils/routeHandler';

export async function POST(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    const body = await req.json();
    const validatedInput = createCollectionSchema.parse(body);

    const collection = await communityService.createCollection(user.id, validatedInput);
    return successResponse(collection, undefined, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
