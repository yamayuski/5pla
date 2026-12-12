import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の住宅街のゴミ集積所（x=-3〜3, z=0〜12）。ゴミ袋の山 gomi, 収集車 shuushuu, ネット net2, 電柱 denchu4, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a40");
  const wall = b.mat("#4a4a50");
  const ceil = b.mat("#2a2a30");
  b.room("gs", [0, 0, 6.0], 6, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04040a"), { locked: true, interactive: false });
  b.register("gomi", b.box("gomi", [1.4, 1.0, 1.4], [-2.0, 0.5, 4], b.mat("#2a2a2a")));
  b.register("shuushuu", b.box("shuushuu", [1.6, 1.8, 3.0], [2.2, 0.9, 6], b.mat("#4a6a8a")));
  b.register("net2", b.box("net2", [1.6, 0.1, 1.4], [-2.0, 0.9, 8], b.mat("#3a6a3a")));
  b.register("denchu4", b.box("denchu4", [0.3, 4.0, 0.3], [2.6, 2.0, 9], b.mat("#5a4a3a")));
  b.sign("gs-s", ["集積所", "燃えるごみ　火・金"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a6a3a", fg: "#ffffff" });
  b.lamp("gs", [0, 4.8, 3.5999999999999996], "#d0d0a0", 0.09, 6, true);
  b.lamp("gs", [0, 4.8, 8.399999999999999], "#d0d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyouin", [-1.6, 0, 9.8], { ...fig, cloth: "#d0a020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyouin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
