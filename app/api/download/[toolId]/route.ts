import { NextRequest, NextResponse } from "next/server";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { r2Client, R2_BUCKET } from "@/lib/r2";
import { getToolById } from "@/lib/tools";

export async function GET(
  _request: NextRequest,
  { params }: { params: { toolId: string } }
) {
  const tool = getToolById(params.toolId);

  if (!tool) {
    return NextResponse.json({ error: "Tool not found" }, { status: 404 });
  }

  try {
    const command = new GetObjectCommand({
      Bucket: R2_BUCKET,
      Key: tool.r2Key,
    });

    // Presigned URL valid 15 phút
    const url = await getSignedUrl(r2Client, command, { expiresIn: 900 });

    return NextResponse.redirect(url);
  } catch (err) {
    console.error("Failed to generate presigned URL:", err);
    return NextResponse.json(
      { error: "Failed to generate download link" },
      { status: 500 }
    );
  }
}
