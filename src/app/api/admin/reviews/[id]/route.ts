import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const review = await db.review.findUnique({ where: { id } });

    if (!review) {
      return NextResponse.json(
        { error: "Review not found" },
        { status: 404 }
      );
    }

    if (body.rating !== undefined && (body.rating < 1 || body.rating > 5)) {
      return NextResponse.json(
        { error: "Rating must be between 1 and 5" },
        { status: 400 }
      );
    }

    const updatedReview = await db.review.update({
      where: { id },
      data: {
        ...(body.authorName !== undefined && {
          authorName: body.authorName,
        }),
        ...(body.authorImage !== undefined && {
          authorImage: body.authorImage,
        }),
        ...(body.reviewBody !== undefined && {
          reviewBody: body.reviewBody,
        }),
        ...(body.rating !== undefined && { rating: body.rating }),
        ...(body.courseType !== undefined && {
          courseType: body.courseType,
        }),
        ...(body.isFeatured !== undefined && {
          isFeatured: body.isFeatured,
        }),
      },
    });

    return NextResponse.json({ review: updatedReview });
  } catch (error) {
    console.error("Error updating review:", error);
    return NextResponse.json(
      { error: "Failed to update review" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const review = await db.review.findUnique({ where: { id } });

    if (!review) {
      return NextResponse.json(
        { error: "Review not found" },
        { status: 404 }
      );
    }

    await db.review.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting review:", error);
    return NextResponse.json(
      { error: "Failed to delete review" },
      { status: 500 }
    );
  }
}
