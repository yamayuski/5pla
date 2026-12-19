import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の砂丘を横切る遊歩道と砂地（x=-3〜3, z=0〜12）。風紋の杭 kui, 流木 ryuboku, 双眼鏡の台 sogan, 古いテント tento, 駐車場への道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a5a");
  const wall = b.mat("#6a5a3e");
  const ceil = b.mat("#1e1a28");
  b.room("sk", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02020a"), { locked: true, interactive: false });
  b.register("kui", b.box("kui", [0.15, 1.0, 0.15], [-2.2, 0.5, 3.0], b.mat("#6a4a2a")));
  b.register("ryuboku", b.box("ryuboku", [1.6, 0.3, 0.4], [1.8, 0.15, 5.0], b.mat("#6a5a48")));
  b.register("sogan", b.box("sogan", [0.4, 1.2, 0.4], [-1.8, 0.6, 7.5], b.mat("#404048")));
  b.register("tento", b.box("tento", [1.6, 1.0, 1.4], [2.0, 0.5, 9.5], b.mat("#7a7060")));
  b.sign("sk-s", ["砂丘", "日の出前の　立入は　危険です　遭難注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1e1a28", fg: "#c8d0ff" });
  b.lamp("sk", [0, 3.1999999999999997, 3.5999999999999996], "#c8d0ff", 0.09, 6, true);
  b.lamp("sk", [0, 3.1999999999999997, 8.399999999999999], "#c8d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 10.8], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
