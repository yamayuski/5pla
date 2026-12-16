import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の観測所（x=-2.5〜2.5, z=0〜11）。雨量計 uryou, 記録紙 kiroku, 風速計 fusoku, 通信機 tsushin, 入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#7a8088");
  const ceil = b.mat("#2a3038");
  b.room("jz", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("uryou", b.box("uryou", [0.6, 1.0, 0.6], [-2.0, 0.5, 3], b.mat("#808890")));
  b.register("kiroku", b.box("kiroku", [1.0, 1.0, 0.5], [2.0, 0.5, 5], b.mat("#a0a0a0")));
  b.register("fusoku", b.box("fusoku", [0.3, 1.6, 0.3], [-2.2, 0.8, 8], b.mat("#606870")));
  b.register("tsushin", b.box("tsushin", [0.8, 0.8, 0.6], [2.0, 0.4, 9.5], b.mat("#303840")));
  b.sign("jz-s", ["観測所", "観測員は　毎朝　記録すること"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304050", fg: "#e0f0ff" });
  b.lamp("jz", [0, 2.5999999999999996, 3.3], "#d8e8f0", 0.09, 6, true);
  b.lamp("jz", [0, 2.5999999999999996, 7.699999999999999], "#d8e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jz-hito", [0.0, 0, 9.6], { ...fig, cloth: "#060808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jz-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
