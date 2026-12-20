import { NextRequest } from 'next/server';
import { authService } from '@/server/services/auth.service';
import { registerSchema } from '@/server/types/auth.types';
import { successResponse, errorResponse } from '@/server/utils/routeHandler';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedInput = registerSchema.parse(body);
    const result = await authService.register(validatedInput);
    return successResponse(result, undefined, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
