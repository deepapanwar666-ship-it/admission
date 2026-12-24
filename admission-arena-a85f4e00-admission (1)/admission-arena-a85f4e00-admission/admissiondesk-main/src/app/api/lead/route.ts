import { NextRequest, NextResponse } from "next/server";
import { createDownloadToken } from "@/lib/download-token";

const ALLOWED_PDF_SLUGS = new Set([
  "jee-mains-2027-exam-date",
  "jee-advanced-2027-syllabus",
  "mp-board-12th-time-table-2027",
  "uttaranchal-university-bba-fees-2027",
  "neet-2027-syllabus-chapter-wise",
  "dbit-dehradun-2027",
  "DBUU_Fee_Structure_All_Courses_2026",
  "Uttaranchal_University_brochure",
  "Uttaranchal_University_BSc_Nursing_Fee_Structure_2027-28",
  "JEE_Mains_2027_Syllabus_with_Weightage",
  "NEET_Physics_Syllabus_2027",
  "uttaranchal-university-courses-and-fee-structure-2027",
  "clat-exam-syllabus-2027-with-weightage",
  "uttaranchal-university-btech-fees-2027-28-with-hostel-charges",
  "graphic-era-university-brochure",
  "graphic-era-university-bba-fees-2027-28",
  "up-12-time-table-for-exam",
  "xat-2027-exam-syllabus",
  "graphic-era-university-bsc-nursing-fees-and-hostel-2026",
  "graphic-era-university-btech-fees-2027-28",
  "nmat-exam-syllabus-pdf-2026",
  "graphic-era-university-fee-structure-2027",
  "graphic-era-university-mba-fees-2027",
  "graphic-era-university-llb-fees-2027",
  "graphic-era-university-bca-fees-2027",
  "NMAT_2027_Syllabus",
  "Graphic_Era_University_MCA_Fee_Structure_2027",
  "CUET_2027_Syllabus",
]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));

    const name = body.name || body.fullName;
    const phone = body.phone || body.mobile;
    const email = body.email;
    const course = body.course || body.program || "B.Tech";

    if (!name || !phone || !email) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, Phone and Email are required.",
        },
        { status: 400 }
      );
    }

    const receivedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "medium",
    });

    const payload = {
      receivedAt,
      name,
      phone,
      email,
      state: body.state || "",
      university: body.university || "General Inquiry",
      program: course,
      programLevel: body.programLevel || "UG",
      specializationInterest: body.specializationInterest || "",
      source: body.source || request.headers.get("referer") || "",
      userAgent: request.headers.get("user-agent") || "Unknown",
    };

    const cleanUrl =
  "https://script.google.com/macros/s/AKfycbxbhLHYuFyh5ZjWKqEOM73lxNo_izh6nABwdq5DHSqhN1IXxNkT6evo3JfI3emL5LMe/exec";
    
    // Send lead to Google Sheet
    const response = await fetch(cleanUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      redirect: "follow",
    });

    const responseText = await response.text();

    console.log("Google Apps Script status:", response.status);
    console.log("Google Apps Script response:", responseText);

    if (!response.ok) {
      throw new Error(
        `Google Apps Script returned ${response.status}: ${responseText}`
      );
    }

    // Get the PDF slug sent by the blog form
    const requestedSlug =
      typeof body.downloadSlug === "string"
        ? body.downloadSlug.trim()
        : "";

    // Only allow PDFs configured on the server
    const downloadSlug = ALLOWED_PDF_SLUGS.has(requestedSlug)
      ? requestedSlug
      : null;

    // Generate PDF token only when this is a protected blog PDF request
    const downloadToken = downloadSlug
      ? createDownloadToken(downloadSlug)
      : null;

    return NextResponse.json({
      success: true,
      message: "Lead submitted successfully!",
      ...(downloadSlug && downloadToken
        ? {
            downloadSlug,
            downloadToken,
          }
        : {}),
    });
  } catch (error: any) {
    console.error("API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}
