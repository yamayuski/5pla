import { expect, it } from "vite-plus/test";
import { config as camp } from "./camp-tent/config";
import { config as lastTrain } from "./last-train/config";
import { config as nightShift } from "./night-shift/config";
import { listHorrorEntries, listHorrorSlugs } from "./list";
import { listStartableHorrorSlugs } from "./registry";

it("index.ts があるシーンを自動で列挙する", async () => {
  const slugs = listHorrorSlugs();
  expect(slugs).toContain("after-festival");
  expect(slugs).toContain("ryokan-loop");
  expect(slugs).toContain("camp-tent");
  expect(slugs).toContain("hide-and-seek");
  expect(new Set(slugs).size).toBe(slugs.length);
  // ビルド時に確定した一覧と、startHorror が起動できる作品（index.ts）が一致する
  expect([...slugs].sort()).toEqual(listStartableHorrorSlugs().sort());

  const entries = await listHorrorEntries();
  expect(entries.map((entry) => entry.slug)).toEqual(
    [...slugs].sort((a, b) => a.localeCompare(b, "en")),
  );
  expect(entries.every((entry) => entry.title.length > 0)).toBe(true);
  // 静的に読んだ title が実際の config と一致する
  for (const config of [camp, lastTrain, nightShift]) {
    expect(entries.find((entry) => entry.slug === config.slug)?.title).toBe(config.title);
  }
  expect(entries.find((entry) => entry.slug === "camp-tent")?.title).toBe("消えた焚き火");
});

it("last-train だけ視線中心を目の高さに固定する", () => {
  expect(lastTrain.lookNodeCenter).toBe("eye");
  expect(camp.lookNodeCenter).toBeUndefined();
  expect(nightShift.lookNodeCenter).toBeUndefined();
});
