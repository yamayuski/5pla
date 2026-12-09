import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郵便局の区分室（x=-5〜5, z=0〜12）。区分機 sorter、誤配ケース tray、台帳 ledger、投函口 slot、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#b0b0a0");
  const ceil = b.mat("#8a8a80");
  b.room("post", [0, 0, 6.0], 10, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#704030"), { locked: true, interactive: false });
  b.register("sorter", b.box("sorter", [3.0, 1.0, 1.0], [-3, 0.5, 4], b.mat("#586870")));
  b.register("tray", b.box("tray", [1.0, 0.4, 0.6], [3.5, 0.9, 6], b.mat("#c8b070")));
  b.register("ledger", b.box("ledger", [0.5, 0.06, 0.4], [4.6, 1.0, 9], b.mat("#d8d0b0")));
  b.register("slot", b.box("slot", [1.2, 0.3, 0.1], [0, 1.2, 11.9], b.mat("#101010")));
  b.sign("batch", ["区分中", "宛先不明　００１通"], [1.2, 0.4], [-4.95, 2.2, 7], Math.PI / 2, { bg: "#201810", fg: "#ffb040" });
  b.lamp("post", [-2, 2.8, 4], "#ffe8c0", 0.3, 9, true);
  b.lamp("post", [2, 2.8, 9], "#ffe0b0", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("clerk", [3, 0, 11], { ...fig, cloth: "#506070", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sender", [-3, 0, 10.8], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
