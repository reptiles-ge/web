"use client";

import { createContext, type ReactNode, useContext, useMemo } from "react";

import type { AppLocale } from "@/i18n/routing";

import {
  type LocaleSpeciesHref,
  type LocaleSwitchIndex,
  type PackedLocaleSwitchIndex,
  speciesHrefFromIndex,
  unpackLocaleSwitchIndex,
} from "@/lib/localeSwitch";

const LocaleSwitchContext = createContext<LocaleSwitchIndex | null>(null);

export function LocaleSwitchProvider({
  children,
  index,
}: {
  children: ReactNode;
  index: LocaleSwitchIndex | PackedLocaleSwitchIndex;
}) {
  const value = useMemo(
    () => ("species" in index ? unpackLocaleSwitchIndex(index) : index),
    [index],
  );
  return (
    <LocaleSwitchContext.Provider value={value}>
      {children}
    </LocaleSwitchContext.Provider>
  );
}

export function useLocaleSwitchIndex() {
  const index = useOptionalLocaleSwitchIndex();
  if (!index) {
    throw new Error("LocaleSwitchProvider is required");
  }
  return index;
}

export function useOptionalLocaleSwitchIndex() {
  return useContext(LocaleSwitchContext);
}

export function useSpeciesHref(
  id: string,
  locale: AppLocale,
): LocaleSpeciesHref {
  return speciesHrefFromIndex(useLocaleSwitchIndex(), id, locale);
}
