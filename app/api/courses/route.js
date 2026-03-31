import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Course from "@/models/Course";

export async function GET() {
  try {
    await connectDB();

    const courses = await Course.find({}).populate("videos").sort({ createdAt: -1 });

    return NextResponse.json({ courses });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch courses.", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const user = await getAuthUser();
    if (!user || !user.isAdmin) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { title, description } = await req.json();

    if (!title || !description) {
      return NextResponse.json({ message: "Title and description are required." }, { status: 400 });
    }

    await connectDB();

    const course = await Course.create({
      title,
      description,
      videos: [],
    });

    return NextResponse.json({ message: "Course created.", course }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create course.", error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  try {
    const user = await getAuthUser();
    if (!user || !user.isAdmin) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ message: "Course id is required." }, { status: 400 });
    }

    await connectDB();

    const deletedCourse = await Course.findByIdAndDelete(id);

    if (!deletedCourse) {
      return NextResponse.json({ message: "Course not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "Course deleted successfully." });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete course.", error: error.message },
      { status: 500 }
    );
  }
}
