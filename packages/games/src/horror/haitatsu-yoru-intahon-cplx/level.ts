import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 一軒家の玄関ホールと居間（x=-3〜3, z=0〜12）。インターホン interhon, 玄関扉 tobira, 居間の電話 denwa3, 窓のカーテン curtain3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a888");
  const wall = b.mat("#8a7858");
  const ceil = b.mat("#a89870");
  b.room("ih", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050404"), { locked: true, interactive: false });
  b.register("interhon", b.box("interhon", [0.3, 0.4, 0.1], [-2.4, 1.4, 3.5], b.mat("#e0e0d8")));
  b.register("tobira", b.box("tobira", [1.0, 2.0, 0.1], [0.0, 1.0, 1.0], b.mat("#6a4a30")));
  b.register("denwa3", b.box("denwa3", [0.4, 0.3, 0.4], [2.2, 0.8, 6], b.mat("#2a2a2a")));
  b.register("curtain3", b.box("curtain3", [1.6, 2.0, 0.1], [-1.5, 1.0, 10], b.mat("#8a6a6a")));
  b.sign("ih-s", ["居間", "訪問販売　お断り"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a89a6a", fg: "#402010" });
  b.lamp("ih", [0, 2.5999999999999996, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("ih", [0, 2.5999999999999996, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hanbai", [0, 0, 9.6], { ...fig, cloth: "#2a2a30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hanbai2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
