import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { FooterEmergency } from "@/components/FooterEmergency";
import { pathnames } from "@/i18n/pathnames";
import { GUARDIAN_DOG_GUIDE_ID } from "@/lib/guideEmergency";

const route = vi.hoisted(() => ({ path: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => route.path }));

describe("FooterEmergency", () => {
  it.each([
    ["ka", "/gidebi/nagazi-bilikze"],
    ["en", "/en/guides/nagazi-bilikze"],
    ["ru", "/ru/guides/nagazi-bilikze"],
    ["tr", "/tr/rehberler/nagazi-bilikze"],
  ] as const)(
    "switches the footer only on the %s dog guide",
    (locale, path) => {
      const prefix = locale === "ka" ? "" : "/" + locale;
      const dogGuidePath =
        prefix +
        pathnames["/guides/[slug]"][locale].replace(
          "[slug]",
          GUARDIAN_DOG_GUIDE_ID,
        );
      const banner = () => (
        <FooterEmergency dogGuidePath={dogGuidePath} message="dog emergency">
          default emergency
        </FooterEmergency>
      );
      route.path = path;
      const { rerender } = render(banner());
      expect(screen.getByText("dog emergency")).toBeInTheDocument();
      route.path = path + "/";
      rerender(banner());
      expect(screen.getByText("dog emergency")).toBeInTheDocument();
      route.path = path + "-other";
      rerender(banner());
      expect(screen.getByText("default emergency")).toBeInTheDocument();
      expect(screen.queryByText("dog emergency")).toBeNull();
    },
  );
});
