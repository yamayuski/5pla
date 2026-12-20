import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の無人コインランドリー（x=-2〜2, z=0〜9）。乾燥機 kansoki, 洗濯機 sentakuki, 折りたたみ台 oridai, 両替機 ryogae, 自動ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c8c0");
  const wall = b.mat("#a8a8a0");
  const ceil = b.mat("#101414");
  b.room("ci", [0, 0, 4.5], 4, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000202"), { locked: true, interactive: false });
  b.register("kansoki", b.box("kansoki", [1.0, 1.8, 0.8], [-1.5, 0.9, 2.6], b.mat("#d0d0d8")));
  b.register("sentakuki", b.box("sentakuki", [1.0, 1.0, 0.8], [1.5, 0.5, 4.2], b.mat("#b0b8c0")));
  b.register("oridai", b.box("oridai", [1.4, 0.9, 0.7], [-1.2, 0.45, 5.8], b.mat("#c0b090")));
  b.register("ryogae", b.box("ryogae", [0.6, 1.2, 0.4], [1.6, 0.6, 7.4], b.mat("#8a9a8a")));
  b.sign("ci-s", ["店内", "二番乾燥機　故障中　使用不可"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#101414", fg: "#e0f8ff" });
  b.lamp("ci", [0, 2.5999999999999996, 2.6999999999999997], "#e0f8ff", 0.09, 6, true);
  b.lamp("ci", [0, 2.5999999999999996, 6.3], "#e0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ci-hito", [0.0, 0, 7.6], { ...fig, cloth: "#010202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ci-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
