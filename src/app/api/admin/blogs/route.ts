import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

// GET all blogs (for admin)
export async function GET() {
  try {
    const blogs = await db.blog.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(blogs)
  } catch {
    return NextResponse.json([])
  }
}

// POST - Create blog
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, slug, content, featured_image, meta_title, meta_description, status } = body

    if (!title || !slug) {
      return NextResponse.json({ error: 'Title and slug required' }, { status: 400 })
    }

    // Check for unique slug
    const existing = await db.blog.findUnique({ where: { slug } })
    if (existing) {
      return NextResponse.json({ error: 'Slug already exists' }, { status: 400 })
    }

    const blog = await db.blog.create({
      data: {
        title,
        slug,
        content: content || '',
        featured_image: featured_image || null,
        meta_title: meta_title || null,
        meta_description: meta_description || null,
        status: status || 'draft',
      },
    })

    return NextResponse.json(blog)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create blog' }, { status: 500 })
  }
}

// PUT - Update blog
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, title, slug, content, featured_image, meta_title, meta_description, status } = body

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }

    const blog = await db.blog.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(slug && { slug }),
        ...(content !== undefined && { content }),
        ...(featured_image !== undefined && { featured_image }),
        ...(meta_title !== undefined && { meta_title }),
        ...(meta_description !== undefined && { meta_description }),
        ...(status && { status }),
      },
    })

    return NextResponse.json(blog)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 })
  }
}

// DELETE - Delete blog
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }

    await db.blog.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 })
  }
}
