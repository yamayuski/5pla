import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雨の住宅街の一本道（x=-1.5〜1.5, z=0〜18）。電柱 denchu, 自販機 jihanki, ゴミ置き場 gomi, 水たまり mizu, 自宅の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#1a2028");
  b.room("mk", [0, 0, 9.0], 3, 18, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("denchu", b.box("denchu", [0.3, 4.0, 0.3], [-1.3, 2.0, 4.0], b.mat("#4a4a48")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [1.2, 0.9, 7.0], b.mat("#c04040")));
  b.register("gomi", b.box("gomi", [0.8, 0.8, 0.6], [-1.2, 0.4, 11.0], b.mat("#306040")));
  b.register("mizu", b.box("mizu", [1.2, 0.02, 1.2], [0.5, 0.01, 14.0], b.mat("#203040")));
  b.sign("mk-s", ["住宅街", "この先　行き止まり　（私有地）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#505860", fg: "#e8f0f8" });
  b.lamp("mk", [0, 4.8, 5.3999999999999995], "#e0f0ff", 0.09, 6, true);
  b.lamp("mk", [0, 4.8, 12.6], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [0.0, 0, 16.2], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
