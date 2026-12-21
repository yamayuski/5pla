import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 寺の写経堂（x=-2.5〜2.5, z=0〜11）。写経机 tsukue, 硯 suzuri, 経文の巻物 kyomon, 位牌棚 ihai, 外への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a50");
  const wall = b.mat("#5a4a34");
  const ceil = b.mat("#2a2014");
  b.room("sk", [0, 0, 5.5], 5, 11, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("tsukue", b.box("tsukue", [1.6, 0.7, 0.8], [-1.2, 0.35, 3], b.mat("#4a3420")));
  b.register("suzuri", b.box("suzuri", [0.4, 0.1, 0.3], [0.2, 0.75, 3], b.mat("#101010")));
  b.register("kyomon", b.box("kyomon", [0.9, 0.2, 0.3], [1.8, 0.9, 6], b.mat("#d0c090")));
  b.register("ihai", b.box("ihai", [1.4, 1.6, 0.4], [-1.6, 0.8, 9], b.mat("#2a1a10")));
  b.sign("sk-s", ["写経堂", "墨が　乾くまで　筆を　離すな"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a2014", fg: "#f0d8a0" });
  b.lamp("sk", [0, 2.8, 3.3], "#f0d8a0", 0.09, 6, true);
  b.lamp("sk", [0, 2.8, 7.699999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 9.4], { ...fig, cloth: "#060402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
