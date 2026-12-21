import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 荷造りが終わった2LDKの部屋（x=-3〜3, z=0〜10）。段ボール dan1, 養生された食器棚 shokki, カーテンのない窓 mado, 引っ越し見積書 mitsumori, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8b0a0");
  const wall = b.mat("#c8c0b0");
  const ceil = b.mat("#8a8478");
  b.room("hk", [0, 0, 5.0], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#070707"), { locked: true, interactive: false });
  b.register("dan1", b.box("dan1", [0.6, 0.5, 0.5], [-1.8, 0.25, 2.5], b.mat("#b08850")));
  b.register("shokki", b.box("shokki", [0.8, 1.6, 0.4], [2.4, 0.8, 4], b.mat("#8a7a60")));
  b.register("mado", b.box("mado", [1.4, 1.2, 0.05], [0, 1.4, 9.9], b.mat("#202838")));
  b.register("mitsumori", b.box("mitsumori", [0.4, 0.05, 0.3], [-2.2, 0.4, 6.5], b.mat("#f0f0e0")));
  b.sign("hk-s", ["新居前の旧居", "段ボール　全部で　十二箱"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a09888", fg: "#101010" });
  b.lamp("hk", [0, 2.3, 3.0], "#f0f0e0", 0.09, 6, true);
  b.lamp("hk", [0, 2.3, 7.0], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [1.8, 0, 8.4], { ...fig, cloth: "#1a1612", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
