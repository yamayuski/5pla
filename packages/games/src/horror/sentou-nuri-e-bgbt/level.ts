import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 銭湯の男湯の洗い場と浴槽（x=-3〜3, z=0〜12）。壁のペンキ絵 efuji, 浴槽 yokusou, 番台の鏡 kagami2, 桶の山 okeyama, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8aa8a8");
  const wall = b.mat("#6a8888");
  const ceil = b.mat("#5a7878");
  b.room("nu", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a0a"), { locked: true, interactive: false });
  b.register("efuji", b.box("efuji", [3.0, 2.0, 0.1], [0.0, 2.4, 11.8], b.mat("#4a6aa0")));
  b.register("yokusou", b.box("yokusou", [2.4, 0.5, 2.0], [-1.5, 0.25, 6], b.mat("#5a8a9a")));
  b.register("kagami2", b.box("kagami2", [1.0, 1.0, 0.1], [2.8, 1.5, 4], b.mat("#a8b8c0")));
  b.register("okeyama", b.box("okeyama", [0.6, 0.8, 0.6], [2.4, 0.4, 8], b.mat("#c8a060")));
  b.sign("nu-s", ["男湯", "本日の湯　富士の湯"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a6a8a", fg: "#ffffff" });
  b.lamp("nu", [0, 3.8, 3.5999999999999996], "#f0f0d0", 0.09, 6, true);
  b.lamp("nu", [0, 3.8, 8.399999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuya", [1.4, 0, 9.6], { ...fig, cloth: "#4a5a5a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuya2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
