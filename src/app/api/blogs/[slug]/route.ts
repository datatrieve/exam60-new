import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const blog = await db.blog.findUnique({
      where: { slug },
    })
    if (!blog) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    return NextResponse.json(blog)
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}
