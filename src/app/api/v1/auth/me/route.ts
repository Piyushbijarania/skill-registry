import { NextRequest } from 'next/server';
import { authService } from '@/server/services/auth.service';
import { successResponse, errorResponse, getAuthUser } from '@/server/utils/routeHandler';

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    const profile = await authService.getCurrentUser(user.id);
    return successResponse(profile, undefined, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
