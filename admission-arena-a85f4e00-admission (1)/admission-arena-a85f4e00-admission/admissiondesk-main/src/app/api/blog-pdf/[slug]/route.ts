import { NextRequest, NextResponse } from "next/server";
import { verifyDownloadToken } from "@/lib/download-token";
import fs from "fs";
import path from "path";

const PDF_FILES: Record<string, string> = {
  "jee-mains-2027-exam-date": "jee-main-2027-syllabus.pdf",

  "jee-advanced-2027-syllabus":
    "Admission_Desk_JEE_Advanced_2027_Syllabus.pdf",

  "mp-board-12th-time-table-2027":
    "MP_Board_12th_Detailed_Date_Sheet_2027.pdf",

 "uttaranchal-university-bba-fees-2027":
    "Fee_Structure-Bachelor_of_Business_Administration__BBA_.pdf",

  "neet-2027-syllabus-chapter-wise":
    "neet-2027-syllabus-chapter-wise.pdf",
  
   "dbit-dehradun-2027":
    "dbit-dehradun-2027.pdf",

  "DBUU_Fee_Structure_All_Courses_2026":
    "DBUU_Fee_Structure_All_Courses_2026.pdf",

  "Uttaranchal_University_brochure":
    "Uttaranchal University brochure.pdf",

   "Uttaranchal_University_BSc_Nursing_Fee_Structure_2027-28":
    "Uttaranchal_University_BSc_Nursing_Fee_Structure_2027-28.pdf",

   "JEE_Mains_2027_Syllabus_with_Weightage":
    "JEE_Mains_2027_Syllabus_with_Weightage.pdf",

  "NEET_Physics_Syllabus_2027":
    "NEET_Physics_Syllabus_2027.pdf",
  
   "uttaranchal-university-courses-and-fee-structure-2027":
    "Uttaranchal_University_Courses_and_Fee_Structure_2027.pdf",

  "clat-exam-syllabus-2027-with-weightage":
    "CLAT_Exam_Syllabus_2027_Weightage.pdf",

   "uttaranchal-university-btech-fees-2027-28-with-hostel-charges":
    "Uttaranchal_University_Btech_and_Hostel_Fee_Structure.pdf",

   "graphic-era-university-brochure":
    "GEHU-Brochure-2027-march.pdf",

   "graphic-era-university-bba-fees-2027-28":
    "graphic_era_university_bba_fees_2027_28.pdf",

  "up-12-time-table-for-exam":
    "TimeTable_2027_Vigyapti.pdf",

   "xat-2027-exam-syllabus":
    "XAT_2027_Exam_Syllabus.pdf",

  "graphic-era-university-bsc-nursing-fees-and-hostel-2026":
    "Graphic_Era_University_BSc_Nursing_Fees_and_Hostel_2026.pdf",

  "graphic-era-university-btech-fees-2027-28":
    "Graphic-Era-University-BTech-Fees-pdf-2027-28.pdf",

  "nmat-exam-syllabus-pdf-2026":
    "NMAT-Exam-Syllabus-PDF-2026.pdf",

   "graphic-era-university-fee-structure-2027":
    "Graphic_Era_University_Fee_Structure.pdf",

     "graphic-era-university-mba-fees-2027":
    "MBA_Fee_Graphic_Era.pdf",
  
   "graphic-era-university-llb-fees-2027":
    "Graphic-Era-Law-Fees.pdf",
  
  "graphic-era-university-bca-fees-2027":
    "BCA_Fee_Graphic_Era.pdf",

  "NMAT_2027_Syllabus":
    "NMAT_2027_Syllabus.pdf",

  "Graphic_Era_University_MCA_Fee_Structure_2027":
    "Graphic_Era_University_MCA_Fee_Structure_2027.pdf",

  "CUET_2027_Syllabus":
    "CUET_2027_Syllabus.pdf",
  
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const token = request.nextUrl.searchParams.get("token");

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "Download token is required",
        },
        { status: 401 }
      );
    }

    if (!verifyDownloadToken(token, slug)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired download token",
        },
        { status: 403 }
      );
    }

    const filename = PDF_FILES[slug];

    if (!filename) {
      return NextResponse.json(
        {
          success: false,
          message: "PDF not found",
        },
        { status: 404 }
      );
    }

    const filePath = path.join(
      process.cwd(),
      "protected-pdfs",
      filename
    );

    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        {
          success: false,
          message: "PDF file does not exist",
        },
        { status: 404 }
      );
    }

    const fileBuffer = fs.readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": fileBuffer.length.toString(),
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("PDF download error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to download PDF",
      },
      { status: 500 }
    );
  }
}
