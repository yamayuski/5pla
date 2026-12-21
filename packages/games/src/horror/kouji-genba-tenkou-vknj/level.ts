import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の工事区間の路上（x=-3〜3, z=0〜12）。誘導灯 yuudou, コーン cone, 仮設信号 shingou, 掘削穴 ana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a40");
  const wall = b.mat("#4a4a50");
  const ceil = b.mat("#2a2a30");
  b.room("kj", [0, 0, 6.0], 7, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#05050a"), { locked: true, interactive: false });
  b.register("yuudou", b.box("yuudou", [0.1, 1.0, 0.1], [-2.2, 0.5, 3.5], b.mat("#e03020")));
  b.register("cone", b.box("cone", [0.4, 0.7, 0.4], [2.4, 0.35, 5], b.mat("#f06020")));
  b.register("shingou", b.box("shingou", [0.3, 2.4, 0.3], [-2.6, 1.2, 7.5], b.mat("#3a3a3a")));
  b.register("ana", b.box("ana", [1.8, 0.05, 1.8], [1.8, 0.02, 8.5], b.mat("#0a0a0a")));
  b.sign("kj-s", ["工事区間", "夜間工事　片側交互通行"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#f0a020", fg: "#202020" });
  b.lamp("kj", [0, 4.8, 3.5999999999999996], "#f0a040", 0.09, 6, true);
  b.lamp("kj", [0, 4.8, 8.399999999999999], "#f0a040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kisei", [1.6, 0, 9.8], { ...fig, cloth: "#d0a020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kisei2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
