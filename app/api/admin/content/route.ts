import { NextRequest, NextResponse } from "next/server";
import { isCmsAuthenticated } from "@/lib/cmsAuth";
import { getCmsData, saveCmsData } from "@/lib/cmsStore";
import { CmsData } from "@/lib/cmsTypes";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isCmsAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getCmsData();
  return NextResponse.json({
    data,
    githubConfigured: Boolean(process.env.GITHUB_TOKEN),
  });
}

export async function PUT(req: NextRequest) {
  if (!isCmsAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as { data?: CmsData };
    if (!body.data) {
      return NextResponse.json(
        { error: "Missing CMS data payload" },
        { status: 400 }
      );
    }
    const result = await saveCmsData(body.data);
    if (!result.savedLocally && !result.syncedToGitHub) {
      return NextResponse.json({ error: result.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save" },
      { status: 500 }
    );
  }
}
