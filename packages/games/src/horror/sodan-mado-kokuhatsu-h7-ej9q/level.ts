import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間窓口だけが灯る役所のロビー（x=-3〜3, z=0〜12）。番号発券機 hakken, 窓口 madoguchi, 書類棚 shorui, 記入台 kinyu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8a0");
  const wall = b.mat("#b0b8b0");
  const ceil = b.mat("#808880");
  b.room("yk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("hakken", b.box("hakken", [0.4, 1.2, 0.4], [-2.3, 0.6, 2], b.mat("#d0d0d0")));
  b.register("madoguchi", b.box("madoguchi", [2.4, 1.0, 0.6], [1.6, 0.5, 8], b.mat("#807868")));
  b.register("shorui", b.box("shorui", [0.6, 1.8, 0.3], [-2.5, 0.9, 6], b.mat("#8a8878")));
  b.register("kinyu", b.box("kinyu", [0.9, 0.9, 0.5], [0.5, 0.45, 4], b.mat("#a09880")));
  b.sign("yk-s", ["夜間窓口", "お呼びするまで　お待ちください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#606860", fg: "#e0ffe8" });
  b.lamp("yk", [0, 2.8, 3.5999999999999996], "#e8fff0", 0.09, 6, true);
  b.lamp("yk", [0, 2.8, 8.399999999999999], "#e8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yk-hito", [0.0, 0, 9.8], { ...fig, cloth: "#0c100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
