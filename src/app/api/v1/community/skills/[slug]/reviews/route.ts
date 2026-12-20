import { NextRequest } from 'next/server';
import { communityService } from '@/server/services/community.service';
import { submitReviewSchema } from '@/server/types/community.types';
import { successResponse, errorResponse, getAuthUser } from '@/server/utils/routeHandler';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const user = getAuthUser(req);
    const { slug } = await context.params;
    const body = await req.json();
    const validatedInput = submitReviewSchema.parse(body);

    const result = await communityService.submitReview(user.id, slug, validatedInput);
    return successResponse(result, undefined, 201);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const { searchParams } = new URL(req.url);
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : 1;
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 10;

    const result = await communityService.listReviews(slug, page, limit);
    return successResponse(result.reviews, {
      summary: result.summary,
      pagination: result.pagination,
    }, 200);
  } catch (error) {
    return errorResponse(error);
  }
}
