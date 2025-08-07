import { connectDB } from "@/lib/connectDb";
import { Food } from "@/models/Foods";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const foods = await Food.find();
  return NextResponse.json(foods);
}  
export async function POST(request: Request) {
    await connectDB()
    const data = await request.json();
    const food = new Food(data);
    await food.save();
    return NextResponse.json(food, { status: 201 });
}
