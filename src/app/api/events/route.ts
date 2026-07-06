import { NextResponse } from 'next/server';
import { BAYSE_API_URL, APP_CONFIG } from '../../../lib/config';

export async function GET() {
  const publicKey = process.env.NEXT_PUBLIC_BAYSE_PUBLIC_KEY;

  if (!publicKey) {
    return NextResponse.json(
      { error: 'API key not configured' },
      { status: 401 }
    );
  }

  try {
    const response = await fetch(
      `${BAYSE_API_URL}/v1/pm/events?size=10&trending=true&status=open&currency=${APP_CONFIG.currency}`,
      {
        headers: {
          'X-Public-Key': publicKey,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: errorData.message || `API Error: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();

    // Return only slug, title, and category for each event
    const slimmedEvents = data.events?.map((event: { slug: string; title: string; category: string }) => ({
      slug: event.slug,
      title: event.title,
      category: event.category,
    })) || [];

    return NextResponse.json({ data: slimmedEvents });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}