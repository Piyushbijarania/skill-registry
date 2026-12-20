import { NextRequest } from 'next/server';
import { z } from 'zod';
import { discoveryService } from '@/server/services/discovery.service';
import { successResponse, errorResponse } from '@/server/utils/routeHandler';

const discoveryRequestSchema = z.object({
  prompt: z
    .string({ required_error: 'Prompt is required' })
    .min(5, 'Prompt must be at least 5 characters long')
    .max(1000, 'Prompt cannot exceed 1000 characters')
    .trim(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt } = discoveryRequestSchema.parse(body);
    const result = await discoveryService.discover(prompt);

    return successResponse(result, undefined, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
