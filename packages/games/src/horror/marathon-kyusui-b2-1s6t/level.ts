import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** コース脇の給水所（x=-3〜3, z=0〜14）。長机 tsukue, 紙コップの列 cup, ゼッケン板 zekken, 給水タンク tank, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9aa8");
  const wall = b.mat("#aab8c4");
  const ceil = b.mat("#5a6068");
  b.room("mk", [0, 0, 7.0], 6, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030405"), { locked: true, interactive: false });
  b.register("tsukue", b.box("tsukue", [2.4, 0.8, 0.8], [0, 0.4, 4], b.mat("#d0d0d0")));
  b.register("cup", b.box("cup", [1.6, 0.15, 0.3], [0, 0.9, 4], b.mat("#f0f0f0")));
  b.register("zekken", b.box("zekken", [1.0, 1.2, 0.08], [-2.5, 1.2, 7], b.mat("#e0e0e0")));
  b.register("tank", b.box("tank", [0.7, 1.0, 0.7], [2.4, 0.5, 9], b.mat("#2060a0")));
  b.sign("mk-s", ["給水所", "走者の皆さん　あと　一〇〇メートル"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#206090", fg: "#ffffff" });
  b.lamp("mk", [0, 3.0, 4.2], "#e8f4ff", 0.09, 6, true);
  b.lamp("mk", [0, 3.0, 9.799999999999999], "#e8f4ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [0.0, 0, 12.2], { ...fig, cloth: "#101418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
