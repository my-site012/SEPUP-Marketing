"use client";

import React, { createContext, useContext } from "react";
import type { CmsSiteSettings } from "@/lib/cmsTypes";

const CmsContext = createContext<CmsSiteSettings | null>(null);

export function CmsProvider({
  settings,
  children,
}: {
  settings: CmsSiteSettings;
  children: React.ReactNode;
}) {
  return <CmsContext.Provider value={settings}>{children}</CmsContext.Provider>;
}

export function useCmsSettings(): CmsSiteSettings | null {
  return useContext(CmsContext);
}
