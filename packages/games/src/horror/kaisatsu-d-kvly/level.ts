import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人駅の改札口（x=-3〜3, z=0〜12）。自動改札機 kaisatsu, 時刻表 jikoku, ベンチ bench, 券売機 kenbai, ホームへの出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808878");
  const wall = b.mat("#686e60");
  const ceil = b.mat("#303428");
  b.room("kt", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("kaisatsu", b.box("kaisatsu", [0.6, 1.0, 1.2], [-0.9, 0.5, 3], b.mat("#505860")));
  b.register("jikoku", b.box("jikoku", [1.2, 0.8, 0.1], [2.8, 1.6, 5.5], b.mat("#d0d0c0")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [-2.2, 0.25, 7.5], b.mat("#6a5a40")));
  b.register("kenbai", b.box("kenbai", [0.8, 1.6, 0.5], [2.4, 0.8, 9.5], b.mat("#406080")));
  b.sign("kt-s", ["改札", "始発まで　あと　わずか　お待ちください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303428", fg: "#e0f0e0" });
  b.lamp("kt", [0, 2.8, 3.5999999999999996], "#e0f0e0", 0.09, 6, true);
  b.lamp("kt", [0, 2.8, 8.399999999999999], "#e0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 10.6], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
