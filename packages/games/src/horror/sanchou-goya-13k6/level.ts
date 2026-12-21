import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の避難小屋（x=-2.5〜2.5, z=0〜10）。無線機 musen5, 登山届 tozan, ストーブ stove, 小窓 mado6, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c4030");
  const wall = b.mat("#7c6a50");
  const ceil = b.mat("#584a38");
  b.room("sg", [0, 0, 5.0], 5, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#241c14"), { locked: true, interactive: false });
  b.register("musen5", b.box("musen5", [0.5, 0.3, 0.3], [-2.0, 1.0, 3.5], b.mat("#303830")));
  b.register("tozan", b.box("tozan", [0.5, 0.05, 0.4], [0.5, 0.9, 5], b.mat("#e0d8c0")));
  b.register("stove", b.cylinder("stove", 0.3, 0.8, [1.8, 0.4, 7], b.mat("#383838")));
  b.register("mado6", b.box("mado6", [0.05, 0.8, 1.2], [2.45, 1.5, 8.5], b.mat("#e8f0f8")));
  b.sign("sg-s", ["山頂避難小屋", "遭難届は　無線で"], [0.8, 0.4], [0, 2.0, 9.9], Math.PI, { bg: "#a03020", fg: "#f8f0e0" });
  b.lamp("sg", [0, 2.2, 3], "#f0c880", 0.12, 5, true);
  b.lamp("sg", [0, 2.2, 7], "#e8c078", 0.1, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sonansha", [2.0, 0, 8.7], { ...fig, cloth: "#e0e8f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yukionna", [0, 0, 9.3], { ...fig, cloth: "#d8e0e8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
