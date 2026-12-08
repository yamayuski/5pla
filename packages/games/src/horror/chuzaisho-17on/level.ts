import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 山あいの駐在所（x=-3〜3, z=0〜9）。落とし物棚 shelf（奥）、拾得物台帳 ledger、
 * 電話 phone、巡回中の札 patrol、出口 exit-door。人影 officer は奥の宿直室の戸口、
 * lost は棚の前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#c8c4b4");
  const ceil = b.mat("#dcd8c8");
  b.room("box", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  b.register("desk", b.box("desk", [2.0, 0.8, 0.8], [-1.5, 0.4, 3], b.mat("#6a4a30")));
  b.register("phone", b.box("phone", [0.25, 0.15, 0.25], [-1.5, 0.88, 3], b.mat("#222222"), { collide: false }));
  b.register("shelf", b.box("shelf", [3.0, 1.6, 0.5], [0, 0.8, 8.6], b.mat("#8a7a60")));
  b.sign("tag-1", ["拾得者　山田", "傘"], [0.5, 0.25], [-0.9, 1.3, 8.3], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("tag-2", ["拾得者　佐藤", "片方の靴"], [0.5, 0.25], [0, 1.3, 8.3], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("tag-3", ["拾得者　田中", "腕時計"], [0.5, 0.25], [0.9, 1.3, 8.3], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("patrol", ["パトロール中", "戻り　午前零時"], [0.9, 0.35], [-2.95, 1.6, 5], Math.PI / 2, { bg: "#1a3a6a", fg: "#fff" });
  b.lamp("box", [0, 2.4, 3], "#fff0d0", 0.5, 8, true);
  b.lamp("box", [0, 2.4, 7], "#fff0d0", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("officer", [2.4, 0, 6], { ...fig, cloth: "#1a2a4a" }, false).rotation.y = Math.PI;
  b.figure("lost", [0, 0, 7.6], { ...fig, cloth: "#4a4038", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
