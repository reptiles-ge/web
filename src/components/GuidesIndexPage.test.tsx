import { fireEvent, render, screen, within } from "@testing-library/react";
import { createTranslator, NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";

import type { GuideArticleSummary } from "@/lib/guideArticlesApi";

import { GuidesIndexPage } from "@/components/GuidesIndexPage";
import { HomeGuides } from "@/components/home/HomeGuides";

import en from "../../messages/en.json";
import { getGuideArticles } from "../../tests/fixtures/guideArticles";

vi.mock("next-intl/server", () => ({
  getTranslations: async ({ namespace }: { namespace: "guidesIndex" }) =>
    createTranslator({ locale: "en", messages: en, namespace }),
}));

const guides = getGuideArticles() as unknown as GuideArticleSummary[];

async function renderPage(view: "all" | "hikers") {
  const node = await GuidesIndexPage({ guides, locale: "en", view });
  return render(
    <NextIntlClientProvider locale="en" messages={en}>
      {node}
    </NextIntlClientProvider>,
  );
}

describe("GuidesIndexPage", () => {
  it("shows every guide with the all filter selected and searches them", async () => {
    await renderPage("all");

    expect(
      screen.getByRole("heading", { level: 1, name: "Practical guides" }),
    ).toBeInTheDocument();
    const filters = screen.getByRole("navigation", {
      name: en.guidesIndex.filterLabel,
    });
    const active = within(filters).getByRole("link", { current: "page" });
    expect(active).toHaveTextContent(
      new RegExp(`All guides\\s*${guides.length}`),
    );
    expect(
      within(filters).getByRole("link", { name: /For hikers/ }),
    ).toHaveAttribute("href", "/guides/hikers");
    expect(screen.getAllByRole("listitem")).toHaveLength(guides.length);

    const search = screen.getByRole("searchbox", {
      name: en.guidesIndex.searchLabel,
    });
    fireEvent.change(search, { target: { value: "zzzz-no-guide" } });
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(screen.getByRole("status")).toHaveTextContent(en.guidesIndex.empty);
    fireEvent.click(
      screen.getByRole("button", { name: en.guidesIndex.showAll }),
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(guides.length);
  });

  it("preselects an audience with its own cover, copy and guides", async () => {
    const { container } = await renderPage("hikers");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Practical guides for hikers",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: en.guidesIndex.hikers.aboutTitle,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(en.guidesIndex.hikers.about)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { current: "page", name: /For hikers\s*4/ }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("searchbox")).toBeNull();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(container.innerHTML).toContain("guides-hub-hikers");
    expect(
      screen.getByRole("link", { name: en.guidesIndex.breadcrumbGuides }),
    ).toHaveAttribute("href", "/guides");
  });
});

describe("HomeGuides", () => {
  it("links the three audience cards and all guides", async () => {
    const node = await HomeGuides({ locale: "en" });
    render(
      <NextIntlClientProvider locale="en" messages={en}>
        {node}
      </NextIntlClientProvider>,
    );

    for (const [name, href] of [
      ["For hikers", "/guides/hikers"],
      ["For anglers", "/guides/anglers"],
      ["For hunters", "/guides/hunters"],
    ] as const) {
      expect(
        screen.getByRole("link", { name: new RegExp(name) }),
      ).toHaveAttribute("href", href);
    }
    expect(
      screen.getAllByRole("link", { name: en.home.guides.all })[0],
    ).toHaveAttribute("href", "/guides");
  });
});
