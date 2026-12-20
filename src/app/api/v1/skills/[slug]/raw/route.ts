import { NextRequest, NextResponse } from 'next/server';
import { skillService } from '@/server/services/skill.service';
import { NotFoundError } from '@/server/utils/errors';
import { errorResponse } from '@/server/utils/routeHandler';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const requestedVersion = req.nextUrl.searchParams.get('version');

    const skill = await skillService.getSkillBySlug(slug);
    const versions = skill.versions || [];

    const targetVersion = requestedVersion
      ? versions.find((v) => v.version === requestedVersion)
      : versions[0];

    if (!targetVersion || !targetVersion.readmeContent) {
      throw new NotFoundError(
        'SkillVersion',
        requestedVersion ? `${slug}@${requestedVersion}` : slug
      );
    }

    return new NextResponse(targetVersion.readmeContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Content-Disposition': 'inline; filename="SKILL.md"',
        'Cache-Control': 'public, max-age=60',
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
