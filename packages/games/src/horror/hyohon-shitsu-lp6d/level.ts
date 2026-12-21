import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 標本室（x=-5〜5, z=0〜14）。貸出簿 ledger（register、入口横の机）、標本棚 shelf-a/b/c（register）、
 * ラベル表示 label（sign）、出口 exit-door。人影 curator は奥の作業台、walker は通路。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a82");
  const wall = b.mat("#c8cac0");
  const ceil = b.mat("#d8dad0");
  b.room("hyohon", [0, 0, 7], 10, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a5a"), { locked: true, interactive: false });
  b.register("ledger", b.box("ledger", [0.6, 0.06, 0.4], [2.0, 0.9, 1.4], b.mat("#3a3a3a")));
  b.box("ledger-desk", [1.2, 0.85, 0.7], [2.0, 0.43, 1.4], b.mat("#8a7a5a"));
  for (let i = 0; i < 3; i++) {
    b.register("shelf-" + "abc"[i], b.box("shelf-" + "abc"[i], [0.6, 2.0, 3.0], [i % 2 === 0 ? -4.4 : 4.4, 1.0, 4 + i * 3.2], b.mat("#6a6a5a")));
  }
  b.sign("label", ["標本ラベル", "採集者：（空欄）"], [0.9, 0.4], [-4.08, 1.5, 4], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule", ["閲覧は一時間以内に"], [1.2, 0.3], [4.95, 1.8, 8], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.box("bench", [3, 0.85, 1.0], [0, 0.43, 12.2], b.mat("#8a8a80"));
  b.lamp("hyohon", [0, 2.9, 4], "#e8fff4", 0.45, 9, true);
  b.lamp("hyohon", [0, 2.9, 10], "#e8fff4", 0.45, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("curator", [0, 0, 13.0], { ...fig, cloth: "#e8e8e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("walker", [-1.0, 0, 6.5], { ...fig, cloth: "#2a2a30" }, false).rotation.y = Math.PI;
  return {};
};
