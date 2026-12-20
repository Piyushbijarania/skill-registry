import { NextRequest } from 'next/server';
import { authService } from '@/server/services/auth.service';
import { loginSchema } from '@/server/types/auth.types';
import { successResponse, errorResponse } from '@/server/utils/routeHandler';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedInput = loginSchema.parse(body);
    const result = await authService.login(validatedInput);
    return successResponse(result, undefined, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
