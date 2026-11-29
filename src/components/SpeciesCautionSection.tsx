import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { AnimalGroup } from "@/data/speciesAtlasMeta";
import type { AppLocale } from "@/i18n/routing";

import { AnchoredHeading } from "@/components/AnchoredHeading";
import { PhoneLinkedText } from "@/components/PhoneLinkedText";
import {
  SPECIES_CAUTION_KINDS,
  type SpeciesCaution,
  type SpeciesCautionKind,
} from "@/data/speciesTypes";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { SPECIES_SECTION_IDS } from "@/lib/toc";

type SpeciesCautionSectionProps = {
  caution: SpeciesCaution;
  group: AnimalGroup;
  locale: AppLocale;
};

const GRID_COLUMNS = [
  "",
  "lg:grid-cols-1",
  "lg:grid-cols-2",
  "lg:grid-cols-3",
  "lg:grid-cols-4",
];

const KIND_LABEL_KEYS = {
  encounter: "cautionEncounter",
  when: "cautionWhen",
  where: "cautionWhere",
  why: "cautionWhy",
} as const satisfies Record<SpeciesCautionKind, string>;

export async function SpeciesCautionSection({
  caution,
  group,
  locale,
}: SpeciesCautionSectionProps) {
  const entries = SPECIES_CAUTION_KINDS.flatMap((kind) => {
    const entry = caution[kind];
    return entry ? [{ ...entry, kind }] : [];
  });
  if (entries.length === 0) return null;

  const t = await getTranslations({ locale, namespace: "profile" });
  const full = entries.length > 2;

  return (
    <section className="bg-[#f5efe1] pt-9 pb-10 lg:py-16 dark:bg-[#1f1b12]">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-[60px]">
        <div className="mx-auto max-w-[1320px]">
          <div className="px-1 lg:flex lg:items-end lg:justify-between lg:gap-8 lg:px-0">
            <div>
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#7d6224] uppercase dark:text-[#d4b05c]">
                {t("cautionEyebrow")}
              </p>
              <AnchoredHeading
                anchorLabel={t("anchorLink")}
                className="mt-2.5 font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.012em] lg:mt-3.5 lg:text-[44px] lg:leading-[1.1]"
                id={SPECIES_SECTION_IDS.caution}
              >
                {t("cautionTitle")}
              </AnchoredHeading>
            </div>
            {group === "snake" ? (
              <Link
                className="group/bite mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium whitespace-nowrap text-foreground lg:mt-0"
                href="/snakes/gvelis-nakbeni"
              >
                <span className="text-[13.5px] font-normal text-muted-foreground">
                  {t("cautionBiteLead")}
                </span>
                <span className="border-b border-foreground/30 pb-0.5 transition-colors group-hover/bite:border-current">
                  {t("cautionBiteLink")}
                </span>
                <ArrowRight aria-hidden="true" className="size-[15px]" />
              </Link>
            ) : null}
          </div>
          <dl
            className={cn(
              "mt-5 grid gap-2.5 lg:mt-8 lg:gap-4",
              GRID_COLUMNS[entries.length],
            )}
          >
            {entries.map((entry, index) => {
              const last = index === entries.length - 1;
              return (
                <div
                  className={cn(
                    "flex flex-col rounded-[22px] border px-[18px] pt-[18px] pb-5 lg:rounded-[28px] lg:px-[26px] lg:pt-6 lg:pb-[26px]",
                    full && "lg:min-h-[236px]",
                    last
                      ? "border-transparent bg-[#1a211c] dark:bg-[#2f6b4f]"
                      : "border-transparent bg-card shadow-[0_1px_2px_rgba(14,20,17,0.04),0_16px_40px_rgba(14,20,17,0.06)] dark:border-border dark:shadow-none",
                  )}
                  key={entry.kind}
                >
                  <dt
                    className={cn(
                      "text-[11px] font-medium tracking-[0.14em]",
                      last ? "text-white/70" : "text-muted-foreground",
                    )}
                  >
                    {t(KIND_LABEL_KEYS[entry.kind], { group })}
                  </dt>
                  <dd
                    className={cn(
                      "mt-[9px] font-display text-[18px] leading-[1.3] font-semibold tracking-[-0.005em] lg:mt-3 lg:text-[21px] lg:leading-tight",
                      last ? "text-white" : "text-foreground",
                    )}
                  >
                    {entry.title}
                  </dd>
                  <dd
                    className={cn(
                      "mt-2.5 text-[14.5px] leading-[1.55] lg:text-[15px]",
                      last ? "text-white/78" : "text-muted-foreground",
                    )}
                  >
                    <PhoneLinkedText>{entry.body}</PhoneLinkedText>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
