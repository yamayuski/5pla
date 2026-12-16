import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の保健室（x=-3〜3, z=0〜10）。体重計 taijuu, 身長計 shinchou, ベッド bed, 薬品棚 kusuri, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0b8a8");
  const wall = b.mat("#c0c8b8");
  const ceil = b.mat("#606858");
  b.room("kt", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040504"), { locked: true, interactive: false });
  b.register("taijuu", b.box("taijuu", [0.6, 0.15, 0.5], [-1.0, 0.08, 3], b.mat("#d0d0c8")));
  b.register("shinchou", b.box("shinchou", [0.3, 1.8, 0.3], [2.4, 0.9, 4.5], b.mat("#a0a098")));
  b.register("bed", b.box("bed", [1.0, 0.5, 2.0], [-2.2, 0.25, 6.5], b.mat("#e0e0e8")));
  b.register("kusuri", b.box("kusuri", [1.2, 1.8, 0.4], [2.4, 0.9, 8.5], b.mat("#a8b0a0")));
  b.sign("kt-s", ["保健室", "健康診断　記録　（異常のある児童は　残ること）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#586050", fg: "#f4ffe8" });
  b.lamp("kt", [0, 2.4, 3.0], "#f0ffe0", 0.09, 6, true);
  b.lamp("kt", [0, 2.4, 7.0], "#f0ffe0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 8.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
