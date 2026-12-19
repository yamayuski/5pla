import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の電柱が並ぶ一本道（x=-2.5〜2.5, z=0〜13）。電柱 denchu, 回覧板 kairan, 自販機 jihan, ゴミ集積所 gomi, 自宅の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6068");
  const wall = b.mat("#4a4048");
  const ceil = b.mat("#16101c");
  b.room("kr", [0, 0, 6.5], 5, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02000a"), { locked: true, interactive: false });
  b.register("denchu", b.box("denchu", [0.3, 3.5, 0.3], [-2.0, 1.7, 3.5], b.mat("#4a4038")));
  b.register("kairan", b.box("kairan", [0.5, 0.7, 0.1], [1.9, 1.2, 5.5], b.mat("#d8d0a0")));
  b.register("jihan", b.box("jihan", [0.8, 1.8, 0.7], [-1.9, 0.9, 8.0], b.mat("#a03030")));
  b.register("gomi", b.box("gomi", [1.2, 1.0, 0.8], [1.8, 0.5, 10.5], b.mat("#40604a")));
  b.sign("kr-s", ["住宅街", "カラスに　餌を　やらないでください"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#16101c", fg: "#e0c8f0" });
  b.lamp("kr", [0, 3.8, 3.9], "#e0c8f0", 0.09, 6, true);
  b.lamp("kr", [0, 3.8, 9.1], "#e0c8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 11.6], { ...fig, cloth: "#05030a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
