import { connectDB } from "@/lib/connectDb";
import { User } from "@/models/User";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const users = await User.find();
  return NextResponse.json(users);
}
export async function POST(request: Request) {
  await connectDB();
  const data = await request.json();
  const user = new User(data);
  await user.save();
  return NextResponse.json(user, { status: 201 });
}
export async function PUT(request: Request) {
  await connectDB();
  const data = await request.json();
  const { id, ...updateData } = data;
  const user = await User.findByIdAndUpdate(id, updateData, { new: true });
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  } 
  return NextResponse.json(user);
}

