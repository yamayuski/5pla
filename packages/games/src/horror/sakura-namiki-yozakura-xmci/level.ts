import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 桜並木の下の広場（x=-4〜4, z=0〜12）。ブルーシート sheet9、一升瓶 issho、桜の幹 sakura9、提灯 chochin9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403038");
  const wall = b.mat("#604858");
  const ceil = b.mat("#302028");
  b.room("sc", [0, 0, 6.0], 8, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#140c10"), { locked: true, interactive: false });
  b.register("sheet9", b.box("sheet9", [2.6, 0.03, 2.0], [0, 0.02, 4], b.mat("#2060c0")));
  b.register("issho", b.cylinder("issho", 0.1, 0.4, [0.8, 0.2, 4.2], b.mat("#a0c0a0")));
  b.register("sakura9", b.cylinder("sakura9", 0.5, 3.0, [-2.5, 1.5, 8], b.mat("#403028")));
  b.register("chochin9", b.cylinder("chochin9", 0.25, 0.4, [2.6, 2.0, 6.5], b.mat("#e03030")));
  b.sign("sk2-s", ["場所取り", "午後六時から"], [0.8, 0.4], [0, 2.3, 11.9], Math.PI, { bg: "#f0c0d0", fg: "#803050" });
  b.lamp("sc", [0, 3.0, 4], "#ffa0b8", 0.1, 7, true);
  b.lamp("sc", [0, 3.0, 9], "#ff90b0", 0.08, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hanami", [-2.6, 0, 10.2], { ...fig, cloth: "#c09098", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hanami2", [0, 0, 11.2], { ...fig, cloth: "#301820", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
