import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

const VALID_COURSES = ['cseet', 'cs-executive', 'cs-professional', 'other']

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, courseInterest, message } = body

    // Validation
    const errors: string[] = []

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      errors.push('Name must be at least 2 characters.')
    }

    if (!email || typeof email !== 'string') {
      errors.push('Email is required.')
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.push('Please provide a valid email address.')
    }

    if (phone && typeof phone === 'string') {
      const cleaned = phone.replace(/\s/g, '')
      if (!/^[6-9]\d{9}$/.test(cleaned)) {
        errors.push('Please provide a valid 10-digit Indian phone number.')
      }
    }

    if (!courseInterest || !VALID_COURSES.includes(courseInterest)) {
      errors.push('Please select a valid course interest.')
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      errors.push('Message must be at least 10 characters.')
    }

    if (errors.length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 })
    }

    // Store in database
    const submission = await db.contactSubmission.create({
      data: {
        name: name.trim(),
        email: email.trim(),
        phone: phone ? phone.trim() : null,
        courseInterest,
        message: message.trim(),
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Thank you for reaching out! We will get back to you within 24 hours.',
      id: submission.id,
    })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { success: false, errors: ['Something went wrong. Please try again later.'] },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Method not allowed' }, { status: 405 })
}
