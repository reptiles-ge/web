import type { ReactNode } from "react";

import { render, screen, within } from "@testing-library/react";
import { createTranslator } from "next-intl";
import { describe, expect, it, vi } from "vitest";

import type { AppLocale } from "@/i18n/routing";

import { SpeciesCautionSection } from "@/components/SpeciesCautionSection";

import en from "../../messages/en.json";
import ka from "../../messages/ka.json";
import ru from "../../messages/ru.json";
import tr from "../../messages/tr.json";

const messages = { en, ka, ru, tr };

vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

vi.mock("next-intl/server", () => ({
  getTranslations: async ({
    locale,
    namespace,
  }: {
    locale: AppLocale;
    namespace: "profile";
  }) => createTranslator({ locale, messages: messages[locale], namespace }),
}));

const caution = {
  encounter: { body: "Do not try to catch it.", title: "Keep a safe distance" },
  when: { body: "At dusk in summer.", title: "In summer" },
  where: { body: "Dry rocky places.", title: "Rock crevices" },
  why: { body: "When it feels threatened.", title: "It does not seek people" },
};

describe("SpeciesCautionSection", () => {
  it("renders the four cards in reading order with the bite guide link for a snake", async () => {
    const node = await SpeciesCautionSection({
      caution,
      group: "snake",
      locale: "en",
    });
    render(<>{node}</>);
    expect(
      screen.getByRole("heading", { level: 2, name: /Where to take care/ }),
    ).toHaveAttribute("id", "caution");
    const terms = screen.getAllByRole("term").map((term) => term.textContent);
    expect(terms).toEqual(["Where", "When", "Why it bites", "If you meet it"]);
    expect(screen.getByRole("link", { name: /Snake bite/ })).toHaveAttribute(
      "href",
      "/snakes/gvelis-nakbeni",
    );
    const list = screen.getAllByRole("term")[0]!.closest("dl")!;
    expect(list.className).toContain("lg:grid-cols-4");
    expect(within(list).getByText("Do not try to catch it.")).toBeTruthy();
  });

  it("keeps a short block in two columns and names a sting without the snake link", async () => {
    const node = await SpeciesCautionSection({
      caution: { encounter: caution.encounter, why: caution.why },
      group: "scorpion",
      locale: "ka",
    });
    render(<>{node}</>);
    expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual(
      ["რატომ ნესტრავს", "თუ შეგხვდათ"],
    );
    expect(screen.queryByRole("link", { name: /გველის ნაკბენი/ })).toBeNull();
    expect(screen.getAllByRole("term")[0]!.closest("dl")!.className).toContain(
      "lg:grid-cols-2",
    );
  });

  it("renders nothing without entries", async () => {
    expect(
      await SpeciesCautionSection({
        caution: {},
        group: "snake",
        locale: "en",
      }),
    ).toBeNull();
  });
});
