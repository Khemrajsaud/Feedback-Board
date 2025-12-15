
import connectedDB from "@/dbconfig/mongodb";
import Feedback from "@/models/Feedback";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectedDB();

    const feedbacks = await Feedback.find({});
    return NextResponse.json({ success: true, data: feedbacks });
  } catch (error) {
    console.error("Failed to fetch feedbacks:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch feedbacks" },
      { status: 500 }
    );
  }
}


// POST API
export async function POST(req: Request) {
  try {
    await connectedDB();
    const body = await req.json();
    const { title, description, status } = body;

    if (!title || !description) {
      return NextResponse.json(
        { success: false, message: "Missing fields" },
        { status: 400 }
      );
    }

    const newFeedback = await Feedback.create({ title, description, status, upvotes: 0 });
    return NextResponse.json({ success: true, data: newFeedback });
  } catch (error) {
    console.error("Failed to create feedback:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create feedback" },
      { status: 500 }
    );
  }
}
