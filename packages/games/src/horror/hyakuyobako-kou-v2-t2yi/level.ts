import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の校庭の隅（x=-3.5〜3.5, z=0〜12）。百葉箱 hyakuyo, 鉄棒 tetsubo, 飼育小屋 kogoya, 朝礼台 chorei, 校門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505850");
  const wall = b.mat("#606860");
  const ceil = b.mat("#303830");
  b.room("hy", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020302"), { locked: true, interactive: false });
  b.register("hyakuyo", b.box("hyakuyo", [0.7, 1.0, 0.7], [-1.5, 1.2, 3], b.mat("#e8e8e0")));
  b.register("tetsubo", b.box("tetsubo", [2.0, 1.4, 0.1], [2.0, 0.7, 5], b.mat("#707880")));
  b.register("kogoya", b.box("kogoya", [1.4, 1.0, 1.0], [-2.6, 0.5, 7.5], b.mat("#806040")));
  b.register("chorei", b.box("chorei", [1.4, 0.5, 1.0], [2.4, 0.25, 9.5], b.mat("#a0a0a0")));
  b.sign("hy-s", ["校庭", "観測日誌　（毎朝　八時　必ず　記入）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#404840", fg: "#e0f0ff" });
  b.lamp("hy", [0, 2.8, 3.5999999999999996], "#c0d8f0", 0.09, 6, true);
  b.lamp("hy", [0, 2.8, 8.399999999999999], "#c0d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hy-hito", [0.0, 0, 10.6], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hy-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
