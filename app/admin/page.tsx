import React from "react";
import { redirect } from "next/navigation";
import { isCmsAuthenticated } from "@/lib/cmsAuth";
import { getCmsData } from "@/lib/cmsStore";
import CmsDashboard from "@/components/admin/CmsDashboard";

export const dynamic = "force-dynamic";

export default async function AdminCmsPage() {
  if (!isCmsAuthenticated()) {
    redirect("/admin/login");
  }

  const initialData = await getCmsData();
  const githubConfigured = Boolean(process.env.GITHUB_TOKEN);

  return (
    <CmsDashboard
      initialData={initialData}
      githubConfigured={githubConfigured}
    />
  );
}
