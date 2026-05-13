import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { courses } = body;

    if (!courses || !Array.isArray(courses)) {
      return NextResponse.json(
        { error: "courses array is required" },
        { status: 400 }
      );
    }

    // Delete all existing courses (cascade will delete plans)
    await db.course.deleteMany();

    // Create new courses with their plans
    const createdCourses = [];
    for (const courseData of courses) {
      const { plans, ...courseFields } = courseData;

      const course = await db.course.create({
        data: {
          ...courseFields,
          plans: plans
            ? {
                create: plans,
              }
            : undefined,
        },
        include: { plans: true },
      });

      createdCourses.push(course);
    }

    return NextResponse.json(
      {
        success: true,
        courses: createdCourses,
        message: `Seeded ${createdCourses.length} courses successfully`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error seeding courses:", error);
    return NextResponse.json(
      { error: "Failed to seed courses" },
      { status: 500 }
    );
  }
}
