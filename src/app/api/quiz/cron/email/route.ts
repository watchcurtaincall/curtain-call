import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 60;

// Weekly quiz reminder emails have been discontinued by administrator
export async function GET(req: NextRequest) {
  return handler(req);
}

export async function POST(req: NextRequest) {
  return handler(req);
}

async function handler(_req: NextRequest) {
  return NextResponse.json({
    message: 'Weekly quiz reminder emails have been discontinued by administrator.',
    sent: 0,
    discontinued: true
  }, { status: 200 });
}
