import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉館後の屋内スケートリンク（x=-4〜4, z=0〜16）。リンクの氷 koori, ベンチ bench, 整氷車 seihyou, 貸靴 kashigutsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0b0c0");
  const wall = b.mat("#b8c8d8");
  const ceil = b.mat("#808890");
  b.room("sr", [0, 0, 8.0], 8, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080c"), { locked: true, interactive: false });
  b.register("koori", b.box("koori", [4.0, 0.05, 6.0], [0, 0.02, 8], b.mat("#d0e8f8")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.4], [-3.4, 0.25, 3], b.mat("#6a7078")));
  b.register("seihyou", b.box("seihyou", [1.4, 1.2, 2.0], [3.2, 0.6, 5], b.mat("#e0a020")));
  b.register("kashigutsu", b.box("kashigutsu", [0.5, 0.3, 0.3], [-3.4, 0.15, 6], b.mat("#c04040")));
  b.sign("sr-s", ["リンク", "整氷中　立入禁止"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#7888a0", fg: "#f0ffff" });
  b.lamp("sr", [0, 4.8, 4.8], "#e0f0ff", 0.09, 6, true);
  b.lamp("sr", [0, 4.8, 11.2], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sr-hito", [0.0, 0, 13.5], { ...fig, cloth: "#101820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sr-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
