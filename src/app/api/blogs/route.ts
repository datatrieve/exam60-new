import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const blogs = await db.blog.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        slug: true,
        content: true,
        featured_image: true,
        meta_title: true,
        meta_description: true,
        status: true,
        createdAt: true,
      },
    })
    return NextResponse.json(blogs)
  } catch {
    return NextResponse.json([])
  }
}
