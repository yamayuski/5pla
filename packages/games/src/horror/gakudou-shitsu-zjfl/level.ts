import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学童保育室（x=-3〜3, z=0〜10）。ロッカー locker4、絵日記 ehon、紙工作 kousaku、ブロックの山 block、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e0c890");
  const wall = b.mat("#f0e0b0");
  const ceil = b.mat("#c0a870");
  b.room("gs", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#403820"), { locked: true, interactive: false });
  b.register("locker4", b.box("locker4", [2.0, 1.6, 0.5], [-2.0, 0.8, 3], b.mat("#d08040")));
  b.register("ehon", b.box("ehon", [0.4, 0.04, 0.3], [0.5, 0.8, 4], b.mat("#f0e8d0")));
  b.register("kousaku", b.box("kousaku", [1.2, 0.7, 0.6], [2.2, 0.35, 6], b.mat("#e0a0a0")));
  b.register("block", b.box("block", [1.0, 0.6, 1.0], [-2.0, 0.3, 8], b.mat("#4080c0")));
  b.sign("gs-s", ["学童保育", "お迎えは　午後六時"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#40a0c0", fg: "#ffffff" });
  b.lamp("gs", [0, 2.4, 3.0], "#fff4c8", 0.09, 6, true);
  b.lamp("gs", [0, 2.4, 7.0], "#fff4c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo3", [1.8, 0, 8.4], { ...fig, cloth: "#e8c060", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo4", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
