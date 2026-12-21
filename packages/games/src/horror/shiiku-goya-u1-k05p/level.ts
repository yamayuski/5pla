import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 校庭の隅の飼育小屋（x=-2〜2, z=0〜9）。うさぎ小屋 usagi, 餌箱 esa, 当番表 touban, 水槽 suisou, 金網の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a78");
  const wall = b.mat("#5a5040");
  const ceil = b.mat("#706858");
  b.room("sg", [0, 0, 4.5], 4, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("usagi", b.box("usagi", [1.0, 0.8, 0.8], [-1.3, 0.4, 3], b.mat("#a09080")));
  b.register("esa", b.box("esa", [0.5, 0.3, 0.4], [1.4, 0.15, 4.5], b.mat("#b08850")));
  b.register("touban", b.box("touban", [0.5, 0.4, 0.05], [-1.9, 1.4, 6], b.mat("#f0f0d0")));
  b.register("suisou", b.box("suisou", [0.6, 0.4, 0.4], [1.4, 0.2, 7], b.mat("#6090a0")));
  b.sign("sg-s", ["飼育小屋", "本日の当番　　六年　　　　　"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#406040", fg: "#f0fff0" });
  b.lamp("sg", [0, 2.1999999999999997, 2.6999999999999997], "#ffe0b0", 0.09, 6, true);
  b.lamp("sg", [0, 2.1999999999999997, 6.3], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 7.6], { ...fig, cloth: "#0a0a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
