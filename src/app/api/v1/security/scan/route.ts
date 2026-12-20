import { NextRequest } from 'next/server';
import { z } from 'zod';
import { skillSpectorAdapter } from '@/server/adapters/security/skillspector.adapter';
import { successResponse, errorResponse } from '@/server/utils/routeHandler';

const scanRequestSchema = z.object({
  content: z
    .string({ required_error: 'SKILL.md content is required' })
    .min(10, 'Content must be at least 10 characters long')
    .max(50000, 'Content cannot exceed 50,000 characters'),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { content } = scanRequestSchema.parse(body);

    const scanResult = await skillSpectorAdapter.scan(content);
    return successResponse(scanResult, undefined, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
