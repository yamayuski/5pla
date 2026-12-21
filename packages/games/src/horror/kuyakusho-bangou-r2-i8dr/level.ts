import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 区役所の窓口フロア（x=-3〜3, z=0〜10）。番号札機 fuda, 窓口 madoguchi, 電光掲示 keiji, 記入台 kinyu, 通用口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c8c0");
  const wall = b.mat("#d8d8d0");
  const ceil = b.mat("#686860");
  b.room("kb", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020203"), { locked: true, interactive: false });
  b.register("fuda", b.box("fuda", [0.4, 1.0, 0.4], [-2.2, 0.5, 2.0], b.mat("#2050a0")));
  b.register("madoguchi", b.box("madoguchi", [2.0, 1.0, 0.6], [1.8, 0.5, 4.5], b.mat("#b0a890")));
  b.register("keiji", b.box("keiji", [1.2, 0.4, 0.1], [0.0, 2.4, 9.8], b.mat("#101010")));
  b.register("kinyu", b.box("kinyu", [1.0, 0.9, 0.6], [-2.0, 0.45, 6.5], b.mat("#a09070")));
  b.sign("kb-s", ["窓口", "番号札を　お取りください　お待ちの方　一名"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#205080", fg: "#e8f4ff" });
  b.lamp("kb", [0, 2.8, 3.0], "#f0f0e0", 0.09, 6, true);
  b.lamp("kb", [0, 2.8, 7.0], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 8.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
