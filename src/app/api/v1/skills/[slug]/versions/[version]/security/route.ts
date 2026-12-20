import { NextRequest } from 'next/server';
import { securityService } from '@/server/services/security.service';
import { successResponse, errorResponse } from '@/server/utils/routeHandler';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string; version: string }> }
) {
  try {
    const { slug, version } = await context.params;
    const report = await securityService.getAssessment(slug, version);
    return successResponse(report, undefined, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
