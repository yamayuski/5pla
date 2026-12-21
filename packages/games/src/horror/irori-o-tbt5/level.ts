import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 民宿の囲炉裏の間（x=-3〜3, z=0〜12）。囲炉裏 irori, 座布団 zabuton, 床の間の掛軸 kakejiku, 薪の籠 maki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a46");
  const wall = b.mat("#584430");
  const ceil = b.mat("#28200e");
  b.room("ir", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("irori", b.box("irori", [1.4, 0.3, 1.4], [0, 0.15, 5], b.mat("#403028")));
  b.register("zabuton", b.box("zabuton", [0.7, 0.1, 0.7], [-1.6, 0.05, 4.2], b.mat("#a03030")));
  b.register("kakejiku", b.box("kakejiku", [0.7, 1.4, 0.1], [2.0, 1.5, 11.9], b.mat("#d8d0b0")));
  b.register("maki", b.box("maki", [0.6, 0.5, 0.6], [-2.2, 0.25, 8], b.mat("#6a4a2a")));
  b.sign("ir-s", ["民宿", "夜の囲炉裏に　客は　数える　足りない"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#28200e", fg: "#f0b878" });
  b.lamp("ir", [0, 2.5999999999999996, 3.5999999999999996], "#f0b878", 0.09, 6, true);
  b.lamp("ir", [0, 2.5999999999999996, 8.399999999999999], "#f0b878", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ir-hito", [0.0, 0, 10.4], { ...fig, cloth: "#0a0602", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ir-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
