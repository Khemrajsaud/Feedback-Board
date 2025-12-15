
import { NextResponse } from "next/server";
import connectedDB from "@/dbconfig/mongodb";
import Feedback from "@/models/Feedback";
import mongoose from "mongoose";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectedDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID" },
          { status: 404 }
      );
    }

    const body = await req.json();

    const updated = await Feedback.findByIdAndUpdate(
      id,
      {
        title: body.title,
        description: body.description,
        status: body.status,
      },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Feedback not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    console.error("PATCH error:", error);
    return NextResponse.json(
      { success: false, message: "Update failed" },
      { status: 500 }
    );
  }
}

