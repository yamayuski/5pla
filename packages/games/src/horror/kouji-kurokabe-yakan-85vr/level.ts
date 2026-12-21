import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間の道路工事現場（x=-3〜3, z=0〜14）。誘導灯 yuudou、三角コーン cone、工事の看板 kanban、仮設信号 shingou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303438");
  const wall = b.mat("#484c52");
  const ceil = b.mat("#1c1e22");
  b.room("kj2", [0, 0, 7.0], 6, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("yuudou", b.box("yuudou", [0.1, 0.8, 0.1], [-2.2, 0.4, 3], b.mat("#e04020")));
  b.register("cone", b.box("cone", [0.4, 0.7, 0.4], [2.2, 0.35, 5], b.mat("#e06020")));
  b.register("kanban", b.box("kanban", [1.2, 1.0, 0.1], [-2.0, 1.0, 8], b.mat("#e0c020")));
  b.register("shingou", b.box("shingou", [0.3, 2.0, 0.3], [2.5, 1.0, 10], b.mat("#303030")));
  b.sign("kj2-s", ["工事中", "この先　車線規制"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#e0a020", fg: "#202020" });
  b.lamp("kj2", [0, 3.8, 4.2], "#ffc060", 0.09, 6, true);
  b.lamp("kj2", [0, 3.8, 9.799999999999999], "#ffc060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenC", [0.0, 0, 11.6], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenC2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
