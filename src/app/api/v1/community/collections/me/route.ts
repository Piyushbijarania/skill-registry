import { NextRequest } from 'next/server';
import { communityService } from '@/server/services/community.service';
import { successResponse, errorResponse, getAuthUser } from '@/server/utils/routeHandler';

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    const collections = await communityService.listUserCollections(user.id);
    return successResponse(collections, undefined, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
