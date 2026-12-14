import { NextRequest, NextResponse } from "next/server";
import { isCmsAuthenticated } from "@/lib/cmsAuth";
import { getCmsData, saveCmsData, saveUploadedMedia } from "@/lib/cmsStore";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isCmsAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.size > 8 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File size must be under 8 MB" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const saved = await saveUploadedMedia(file.name, buffer);

    if (saved.error || !saved.url) {
      return NextResponse.json(
        { error: saved.error || "Upload failed" },
        { status: 500 }
      );
    }

    // Also register in CMS media library
    const cms = await getCmsData();
    const mediaItem = {
      id: `media-${Date.now()}`,
      name: file.name,
      url: saved.url,
      uploadedAt: new Date().toISOString(),
    };
    cms.media = [mediaItem, ...cms.media];
    await saveCmsData(cms);

    return NextResponse.json({
      ok: true,
      item: mediaItem,
      syncedToGitHub: saved.syncedToGitHub,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload error" },
      { status: 500 }
    );
  }
}
