import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山寺の石段と山門（x=-2〜2, z=0〜16）。石灯籠 tourou、地蔵 jizoK、山門の札 fuda、手水舎 chozu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a443a");
  const wall = b.mat("#566056");
  const ceil = b.mat("#222a22");
  b.room("ts", [0, 0, 8.0], 4, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("tourou", b.box("tourou", [0.5, 1.2, 0.5], [-1.5, 0.6, 3], b.mat("#808880")));
  b.register("jizoK", b.box("jizoK", [0.5, 0.9, 0.5], [1.5, 0.45, 6], b.mat("#909888")));
  b.register("fuda", b.box("fuda", [0.8, 0.5, 0.05], [-1.9, 1.8, 9], b.mat("#605030")));
  b.register("chozu", b.box("chozu", [0.8, 0.7, 0.6], [1.4, 0.35, 11], b.mat("#707870")));
  b.sign("ts-s", ["山門", "千段　まで　あと"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#604020", fg: "#f0e0b0" });
  b.lamp("ts", [0, 3.8, 4.8], "#ffd890", 0.09, 6, true);
  b.lamp("ts", [0, 3.8, 11.2], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("souryo", [0.0, 0, 13.4], { ...fig, cloth: "#302018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("souryo2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
