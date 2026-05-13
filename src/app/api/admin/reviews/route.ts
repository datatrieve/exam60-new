import { db } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { authorName, reviewBody, rating, courseType, isFeatured } = body

    if (!authorName || !reviewBody) {
      return NextResponse.json({ error: 'Author name and review required' }, { status: 400 })
    }

    const review = await db.review.create({
      data: {
        authorName,
        reviewBody,
        rating: rating || 5,
        courseType: courseType || 'cseet',
        isFeatured: isFeatured || false,
      },
    })

    return NextResponse.json(review)
  } catch {
    return NextResponse.json({ error: 'Failed to create review' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, authorName, reviewBody, rating, courseType, isFeatured } = body

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }

    const review = await db.review.update({
      where: { id },
      data: {
        ...(authorName && { authorName }),
        ...(reviewBody && { reviewBody }),
        ...(rating !== undefined && { rating }),
        ...(courseType && { courseType }),
        ...(isFeatured !== undefined && { isFeatured }),
      },
    })

    return NextResponse.json(review)
  } catch {
    return NextResponse.json({ error: 'Failed to update review' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }

    await db.review.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to delete review' }, { status: 500 })
  }
}
