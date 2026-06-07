import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Log the contact message payload received
    console.log("✈️ [ATC] INCOMING BOOKING DISPATCH RECEIVED:");
    console.log(JSON.stringify(body, null, 2));

    // Here you can easily extend this to send mail via Resend/Nodemailer,
    // or push to a CRM / Google Sheet database.
    
    return NextResponse.json({ success: true, message: "Flight plan logged successfully" }, { status: 200 });
  } catch (error) {
    console.error("❌ [ATC] DISPATCH LOG FAILURE:", error);
    return NextResponse.json({ success: false, error: "Tower communication error" }, { status: 550 });
  }
}
