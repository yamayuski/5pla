import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ビルのエントランスホール（x=-4〜4, z=0〜14）。回転扉 tobira, 受付 uketsuke, 案内板 annai, 警備モニター monita, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b0b8");
  const wall = b.mat("#b8c0c8");
  const ceil = b.mat("#5a6068");
  b.room("kt", [0, 0, 7.0], 8, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020203"), { locked: true, interactive: false });
  b.register("tobira", b.box("tobira", [2.4, 2.6, 2.4], [0, 1.3, 1.5], b.mat("#80a0b0")));
  b.register("uketsuke", b.box("uketsuke", [2.0, 1.0, 0.8], [-2.5, 0.5, 6], b.mat("#505860")));
  b.register("annai", b.box("annai", [1.2, 1.8, 0.2], [3.3, 0.9, 8], b.mat("#304060")));
  b.register("monita", b.box("monita", [0.8, 0.6, 0.2], [-3.5, 1.0, 10], b.mat("#101820")));
  b.sign("kt-s", ["エントランス", "本日の営業は　終了しました　（関係者のみ入館可）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#203040", fg: "#e8f0f8" });
  b.lamp("kt", [0, 4.8, 4.2], "#e0f0ff", 0.09, 6, true);
  b.lamp("kt", [0, 4.8, 9.799999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 12.4], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
