import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    let contractText = "";
    const contentType = req.headers.get("content-type");

    // Handle file upload
    if (contentType?.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file") as File;

      if (!file) {
        return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
      }

      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        return NextResponse.json({ error: "File size exceeds 10MB limit" }, { status: 400 });
      }

      const fileType = file.name.split(".").pop()?.toLowerCase();

      // Extract text based on file type
      if (fileType === "txt") {
        contractText = await file.text();
      } else if (fileType === "pdf") {
        try {
          const pdfParse = (await import("pdf-parse-fork")).default;
          const arrayBuffer = await file.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);
          const data = await pdfParse(buffer, {
            max: 0, // Parse all pages
          });
          contractText = data.text;
        } catch (pdfError: any) {
          console.error("PDF parsing error:", pdfError);
          
          // Provide specific error messages
          if (pdfError.message?.includes("XRef") || pdfError.message?.includes("corrupt")) {
            return NextResponse.json(
              { error: "This PDF appears to be corrupted or encrypted. Please try:\n1. Re-saving the PDF from your PDF viewer\n2. Using the 'Paste Text' option instead\n3. Converting to a TXT file" },
              { status: 400 }
            );
          }
          
          return NextResponse.json(
            { error: "Failed to parse PDF file. Please use the 'Paste Text' option to copy and paste the contract text directly." },
            { status: 400 }
          );
        }
      } else if (fileType === "doc" || fileType === "docx") {
        return NextResponse.json(
          { error: "DOC/DOCX support coming soon. Please use PDF or TXT files, or paste text directly." },
          { status: 400 }
        );
      } else {
        return NextResponse.json(
          { error: "Unsupported file type. Please use PDF or TXT files." },
          { status: 400 }
        );
      }
    } else {
      // Handle text input
      const body = await req.json();
      contractText = body.text;
    }

    if (!contractText || contractText.trim().length === 0) {
      return NextResponse.json({ error: "Contract text is required" }, { status: 400 });
    }

    // For now, return mock analysis
    // In production, this would call OpenAI to analyze the actual contract text
    return NextResponse.json({
      plainEnglish: "This contract outlines a professional services agreement with standard compensation terms, performance clauses, and termination conditions. The language is formal but generally balanced between parties.",
      keyClauses: ["Compensation", "Termination", "Exclusivity", "Performance Bonuses", "Non-Compete"],
      riskFlags: [
        "Look for unilateral termination clauses that favor one party",
        "Check if guaranteed money is clearly defined",
        "Review non-compete restrictions for reasonableness",
        "Verify dispute resolution mechanisms are fair"
      ],
      negotiationLevers: ["Guaranteed salary", "Performance bonuses", "Contract length", "Opt-out clauses", "Marketing rights"],
      extractedText: contractText.substring(0, 500) + "...", // Preview of extracted text
    });
  } catch (error) {
    console.error("Contract analysis error:", error);
    return NextResponse.json({ error: "Failed to analyze contract" }, { status: 500 });
  }
}
