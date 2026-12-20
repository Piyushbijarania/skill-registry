import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      status: 'healthy',
      service: 'ai-skill-registry',
      timestamp: new Date().toISOString(),
    },
  });
}
