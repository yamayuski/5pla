import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 隕石展示室（x=-3〜3, z=0〜12）。展示ケース case, 重量計 juryou, 解説パネル panel, 磁石 jishaku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#202838");
  const wall = b.mat("#303c58");
  const ceil = b.mat("#10141c");
  b.room("in", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("case", b.box("case", [1.2, 1.0, 1.0], [-2.0, 0.5, 3.5], b.mat("#304050")));
  b.register("juryou", b.box("juryou", [0.5, 0.1, 0.5], [2.5, 0.05, 4.5], b.mat("#808888")));
  b.register("panel", b.box("panel", [1.2, 0.9, 0.1], [-2.9, 1.6, 8], b.mat("#e0e0d8")));
  b.register("jishaku", b.box("jishaku", [0.3, 0.3, 0.3], [2.5, 0.95, 9], b.mat("#a02020")));
  b.sign("in-s", ["展示室", "隕石　撮影禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3050a0", fg: "#ffffff" });
  b.lamp("in", [0, 2.8, 3.5999999999999996], "#a0c0ff", 0.09, 6, true);
  b.lamp("in", [0, 2.8, 8.399999999999999], "#a0c0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("uchuujin", [1.7, 0, 9.4], { ...fig, cloth: "#808898", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("uchuujin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
