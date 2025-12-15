import connectedDB from "@/dbconfig/mongodb";
import Feedback from "@/models/Feedback";
import { NextResponse } from "next/server";

// POST api for upvote
export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    await connectedDB();

    const { id } = await params;

    const feedback = await Feedback.findById(id);
    if (!feedback) {
      console.log("Feedback not found for ID:", id);
      return NextResponse.json(
        { success: false, message: "Feedback not found" },
        { status: 404 }
      );
    }

    feedback.upvotes += 1;
    await feedback.save();

    return NextResponse.json({ success: true, data: feedback });
  } catch (error) {
    console.error("Upvote error:", error);
    return NextResponse.json(
      { success: false, message: "Upvote failed" },
      { status: 500 }
    );
  }
}
