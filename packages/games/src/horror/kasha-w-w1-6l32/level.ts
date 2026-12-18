import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 斎場の親族控室と廊下（x=-2.5〜2.5, z=0〜12）。電光表示 hyouji, 座卓 takuo, 急須のポット pot, 案内の札 fuda, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a090");
  const wall = b.mat("#b8b0a0");
  const ceil = b.mat("#484038");
  b.room("kw", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("hyouji", b.box("hyouji", [1.0, 0.4, 0.1], [0, 2.0, 0.2], b.mat("#101010")));
  b.register("takuo", b.box("takuo", [1.8, 0.4, 0.9], [-1.2, 0.2, 4], b.mat("#5a3a28")));
  b.register("pot", b.box("pot", [0.4, 0.5, 0.4], [2.0, 0.9, 6], b.mat("#c0c0b8")));
  b.register("fuda", b.box("fuda", [0.4, 0.6, 0.1], [-2.4, 1.4, 8.5], b.mat("#e8e0c8")));
  b.sign("kw-s", ["親族控室", "ご案内までの間　静かに　お待ちください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#383028", fg: "#f0e8d0" });
  b.lamp("kw", [0, 2.5999999999999996, 3.5999999999999996], "#f0e8d0", 0.09, 6, true);
  b.lamp("kw", [0, 2.5999999999999996, 8.399999999999999], "#f0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kw-hito", [0.0, 0, 10.4], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kw-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
