import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const reviews = await db.review.findMany({
      orderBy: { datePublished: 'desc' },
    })
    return NextResponse.json(reviews)
  } catch {
    return NextResponse.json([])
  }
}
