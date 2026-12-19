import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山麓の剥製工房の作業場（x=-2.5〜2.5, z=0〜11）。作業台 dai, 鹿の頭 shika, 梟 fukuro, 目玉の引き出し hikidashi, 勝手口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#4a3e30");
  const ceil = b.mat("#1a140e");
  b.room("hk", [0, 0, 5.5], 5, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("dai", b.box("dai", [1.6, 0.9, 0.8], [-1.6, 0.45, 3.0], b.mat("#5a4028")));
  b.register("shika", b.box("shika", [0.6, 0.6, 0.6], [2.2, 1.9, 5.5], b.mat("#8a6a40")));
  b.register("fukuro", b.box("fukuro", [0.4, 0.6, 0.4], [-2.0, 1.5, 7.5], b.mat("#7a6a50")));
  b.register("hikidashi", b.box("hikidashi", [1.0, 0.8, 0.5], [1.8, 0.4, 9.0], b.mat("#3a2a1a")));
  b.sign("hk-s", ["工房", "展示物に　触れるな　作りかけは　特に"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#1a140e", fg: "#ffe0b0" });
  b.lamp("hk", [0, 2.8, 3.3], "#ffe0b0", 0.09, 6, true);
  b.lamp("hk", [0, 2.8, 7.699999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 9.6], { ...fig, cloth: "#050402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
