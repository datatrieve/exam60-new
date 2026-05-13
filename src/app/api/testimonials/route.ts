import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, courseType, rating, review } = body

    // Validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Name is required and must be at least 2 characters' },
        { status: 400 }
      )
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { error: 'A valid email is required' },
        { status: 400 }
      )
    }

    if (!courseType || typeof courseType !== 'string') {
      return NextResponse.json(
        { error: 'Course type is required' },
        { status: 400 }
      )
    }

    if (!rating || typeof rating !== 'number' || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    if (!review || typeof review !== 'string' || review.trim().length < 10) {
      return NextResponse.json(
        { error: 'Review must be at least 10 characters' },
        { status: 400 }
      )
    }

    const submission = await db.testimonialSubmission.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        courseType: courseType.trim(),
        rating,
        review: review.trim(),
        isApproved: false,
      },
    })

    return NextResponse.json(
      {
        message: 'Testimonial submitted successfully! It will appear after approval.',
        id: submission.id,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating testimonial:', error)
    return NextResponse.json(
      { error: 'Failed to submit testimonial. Please try again.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const submissions = await db.testimonialSubmission.findMany({
      where: { isApproved: true },
      orderBy: { createdAt: 'desc' },
      take: 50,
    })

    return NextResponse.json(submissions)
  } catch (error) {
    console.error('Error fetching testimonials:', error)
    return NextResponse.json(
      { error: 'Failed to fetch testimonials' },
      { status: 500 }
    )
  }
}
