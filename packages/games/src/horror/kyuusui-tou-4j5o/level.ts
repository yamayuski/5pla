import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の屋上と給水塔（x=-3〜3, z=0〜12）。ポンプ盤 pump、水位計 gauge、梯子 rung、貯水槽の蓋 lid、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484c50");
  const wall = b.mat("#808488");
  const ceil = b.mat("#202428");
  b.room("ky", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303438"), { locked: true, interactive: false });
  b.register("pump", b.box("pump", [1.0, 1.2, 0.5], [-2.5, 0.6, 4], b.mat("#586068")));
  b.register("gauge", b.cylinder("gauge", 0.3, 0.1, [2.5, 1.4, 5], b.mat("#d0d0c0")));
  b.register("rung", b.box("rung", [0.5, 2.6, 0.1], [2.5, 1.3, 8], b.mat("#707070")));
  b.register("lid", b.box("lid", [1.2, 0.15, 1.2], [-2.0, 0.08, 9], b.mat("#505860")));
  b.sign("kt", ["給水塔", "立入禁止"], [0.8, 0.4], [0, 2.4, 11.9], Math.PI, { bg: "#201008", fg: "#ffb030" });
  b.lamp("ky", [0, 2.8, 4], "#c0d0e0", 0.2, 8, true);
  b.lamp("ky", [0, 2.8, 9], "#b0c0d8", 0.18, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jumin", [-2.0, 0, 7], { ...fig, cloth: "#383c44", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizu", [0, 0, 11.2], { ...fig, cloth: "#102030", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
