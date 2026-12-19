import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の大広間と廊下（x=-3〜3, z=0〜12）。座布団 zabuton, 卓袱台 chabudai, 掲示板 keiji, 襖 fusuma, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89868");
  const wall = b.mat("#7a6a48");
  const ceil = b.mat("#14100a");
  b.room("km", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("zabuton", b.box("zabuton", [2.4, 0.1, 1.6], [-1.4, 0.05, 3.2], b.mat("#7a2a3a")));
  b.register("chabudai", b.box("chabudai", [1.2, 0.4, 1.2], [1.6, 0.2, 5.0], b.mat("#6a4a2a")));
  b.register("keiji", b.box("keiji", [1.2, 0.9, 0.1], [-2.6, 1.4, 7.2], b.mat("#c0a070")));
  b.register("fusuma", b.box("fusuma", [0.2, 2.0, 2.0], [2.8, 1.0, 9.0], b.mat("#d8d0b0")));
  b.sign("km-s", ["大広間", "本日の会合　出席者　十二名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#14100a", fg: "#f0e0a0" });
  b.lamp("km", [0, 2.8, 3.5999999999999996], "#f0e0a0", 0.09, 6, true);
  b.lamp("km", [0, 2.8, 8.399999999999999], "#f0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 10.4], { ...fig, cloth: "#030200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
