import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前の地下街（x=-3〜3, z=0〜13）。案内板 annai, 噴水 funsui, ベンチ benchi, 非常口の表示 hijo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706c60");
  const wall = b.mat("#807c70");
  const ceil = b.mat("#3a3830");
  b.room("tg", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("annai", b.box("annai", [1.0, 1.6, 0.1], [-2.6, 1.4, 3], b.mat("#c8c0a0")));
  b.register("funsui", b.box("funsui", [1.6, 0.5, 1.6], [0, 0.25, 6], b.mat("#606870")));
  b.register("benchi", b.box("benchi", [1.6, 0.5, 0.5], [2.4, 0.25, 8], b.mat("#705830")));
  b.register("hijo", b.box("hijo", [0.5, 0.2, 0.05], [-2.5, 2.4, 10], b.mat("#30d060")));
  b.sign("tg-s", ["地下街", "閉店後は　通り抜け　できません　（現在地　不明）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#403c30", fg: "#fff4d0" });
  b.lamp("tg", [0, 2.8, 3.9], "#f0e8c8", 0.09, 6, true);
  b.lamp("tg", [0, 2.8, 9.1], "#f0e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tg-hito", [0.0, 0, 11.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tg-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
