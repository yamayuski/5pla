import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 賃貸マンションの空室（x=-2.5〜2.5, z=0〜10）。間取り図 madori、押入れ oshiire、ベランダ窓 veranda、インターホン intaaphon、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0b0");
  const wall = b.mat("#e8e4d8");
  const ceil = b.mat("#b8b0a0");
  b.room("nk", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#38342c"), { locked: true, interactive: false });
  b.register("madori", b.box("madori", [0.5, 0.35, 0.03], [-2.45, 1.4, 3], b.mat("#f0f0f0")));
  b.register("oshiire", b.box("oshiire", [1.6, 1.8, 0.1], [-1.2, 0.9, 9.85], b.mat("#d8d0c0")));
  b.register("veranda", b.box("veranda", [1.4, 1.6, 0.05], [1.5, 1.2, 9.85], b.mat("#8898a8")));
  b.register("intaaphon", b.box("intaaphon", [0.2, 0.3, 0.05], [2.45, 1.4, 5], b.mat("#e0e0e0")));
  b.sign("nk-s", ["空室　内見可", "鍵は玄関の郵便受け"], [0.7, 0.35], [0, 2.1, 9.9], Math.PI, { bg: "#f0f0e8", fg: "#403830" });
  b.lamp("nk", [0, 2.3, 3], "#f0f0e0", 0.1, 5, true);
  b.lamp("nk", [0, 2.3, 7], "#e8e8d8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuusha", [2.0, 0, 8.6], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuusha2", [0, 0, 9.2], { ...fig, cloth: "#0c0c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
