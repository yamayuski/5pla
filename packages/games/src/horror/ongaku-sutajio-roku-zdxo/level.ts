import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 録音スタジオのコントロールルーム（x=-3〜3, z=0〜10）。ミキサー mixer9、ブースの窓 booth, モニタースピーカー spk9、レコード棚 rack9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c2c34");
  const wall = b.mat("#44444e");
  const ceil = b.mat("#1c1c24");
  b.room("sj", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0c10"), { locked: true, interactive: false });
  b.register("mixer9", b.box("mixer9", [2.4, 0.3, 0.9], [0, 0.9, 4], b.mat("#202028")));
  b.register("booth", b.box("booth", [2.4, 1.2, 0.05], [0, 1.5, 9.85], b.mat("#304050")));
  b.register("spk9", b.box("spk9", [0.5, 0.8, 0.4], [-2.6, 1.6, 6], b.mat("#181818")));
  b.register("rack9", b.box("rack9", [0.5, 1.8, 1.6], [2.7, 0.9, 6.5], b.mat("#403830")));
  b.sign("st-s", ["REC", "ブースに入らないでください"], [0.8, 0.4], [-2.0, 2.2, 9.9], Math.PI, { bg: "#c01010", fg: "#ffe0e0" });
  b.lamp("sj", [0, 2.5, 3], "#a0b0f0", 0.08, 5, true);
  b.lamp("sj", [0, 2.5, 7], "#c0a0e0", 0.06, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("vocal", [1.8, 0, 8.4], { ...fig, cloth: "#202028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("vocal2", [0, 0, 9.2], { ...fig, cloth: "#08080c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
