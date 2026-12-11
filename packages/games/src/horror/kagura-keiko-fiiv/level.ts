import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神楽殿（x=-3〜3, z=0〜12）。舞台 butai, 神楽面の棚 men, 太鼓 taiko, 衣装箱 isho, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a30");
  const wall = b.mat("#8a6a48");
  const ceil = b.mat("#3a2818");
  b.room("kg", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100a06"), { locked: true, interactive: false });
  b.register("butai", b.box("butai", [3.0, 0.3, 3.0], [0, 0.15, 5], b.mat("#7a5a38")));
  b.register("men", b.box("men", [0.4, 1.6, 1.4], [-2.8, 0.8, 9], b.mat("#5a3a20")));
  b.register("taiko", b.box("taiko", [0.8, 0.8, 0.8], [2.3, 0.4, 8], b.mat("#8a3020")));
  b.register("isho", b.box("isho", [0.8, 0.5, 0.6], [2.3, 0.25, 3], b.mat("#7a2a2a")));
  b.sign("kg-s", ["神楽殿", "奉納　明晩"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a2a20", fg: "#fff0d0" });
  b.lamp("kg", [0, 3.4, 3.5999999999999996], "#ffc880", 0.09, 6, true);
  b.lamp("kg", [0, 3.4, 8.399999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("maibito", [0, 0.3, 7.0], { ...fig, cloth: "#a02020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("maibito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
