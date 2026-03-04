'use client';

import { useMemo } from "react";
import { useLanguage } from "@/contexts/language-context";
import { resolveTranslation } from "@/lib/translations";

export function useTranslation() {
  const { language } = useLanguage();
  return useMemo(() => resolveTranslation(language), [language]);
}
