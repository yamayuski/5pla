import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃坑の連絡所（x=-3〜3, z=0〜14）。呼び出しベル beru, トロッコ torokko, 点呼板 tenko, ヘルメット棚 herumet, 坑道口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5048");
  const wall = b.mat("#4a4038");
  const ceil = b.mat("#2a2420");
  b.room("kz", [0, 0, 7.0], 6, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("beru", b.box("beru", [0.3, 0.4, 0.3], [-2.6, 1.3, 2.5], b.mat("#a08040")));
  b.register("torokko", b.box("torokko", [1.2, 0.8, 1.8], [0.5, 0.4, 6], b.mat("#605850")));
  b.register("tenko", b.box("tenko", [1.0, 1.2, 0.08], [2.9, 1.4, 8], b.mat("#b09860")));
  b.register("herumet", b.box("herumet", [1.4, 0.5, 0.3], [-2.6, 1.4, 10], b.mat("#908060")));
  b.sign("kz-s", ["連絡所", "入坑者　記名のこと"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#504020", fg: "#ffe8b0" });
  b.lamp("kz", [0, 2.5999999999999996, 4.2], "#ffc860", 0.09, 6, true);
  b.lamp("kz", [0, 2.5999999999999996, 9.799999999999999], "#ffc860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kz-hito", [0.0, 0, 12.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kz-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
