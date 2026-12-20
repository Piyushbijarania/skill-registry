import { NextRequest, NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { AppError } from './errors';
import { verifyAccessToken } from './jwt';
import { AuthUser } from '../types/auth.types';

export function successResponse(data: any, meta?: Record<string, any>, status = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
      meta,
    },
    { status }
  );
}

export function errorResponse(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: error.name || 'APP_ERROR',
          message: error.message,
        },
      },
      { status: error.statusCode }
    );
  }

  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid input payload',
          details: error.errors,
        },
      },
      { status: 400 }
    );
  }

  const message = error instanceof Error ? error.message : 'Internal Server Error';
  console.error('[API Route Handler Error]:', error);

  return NextResponse.json(
    {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message,
      },
    },
    { status: 500 }
  );
}

export function getAuthUser(req: NextRequest): AuthUser {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Authorization header missing or malformed', 401);
  }

  const token = authHeader.split(' ')[1];
  const payload = verifyAccessToken(token);

  return {
    id: payload.userId,
    email: payload.email,
    displayName: payload.displayName,
    role: payload.role,
  };
}
