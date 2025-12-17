import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { articlesQuery } from '@/sanity/lib/queries';

export async function GET() {
  try {
    const articles = await client.fetch(articlesQuery);
    return NextResponse.json(articles);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch articles' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, content, imageUrl } = body;

    if (!title || !content) {
      return NextResponse.json({ error: 'Title and content required' }, { status: 400 });
    }

    const newArticle = await client.create({
      _type: 'article',
      title,
      content,
      imageUrl: imageUrl || undefined,
      publishedAt: new Date().toISOString(),
    });

    return NextResponse.json(newArticle, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create article' }, { status: 500 });
  }
}
