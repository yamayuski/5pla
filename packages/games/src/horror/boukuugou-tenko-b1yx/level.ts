import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 裏山の防空壕（x=-2〜2, z=0〜14）。壁の名前 namae、木箱 hako6、古い時計 tokei, 梯子 hashigo、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5040");
  const wall = b.mat("#7a6e58");
  const ceil = b.mat("#3a3224");
  b.room("bk", [0, 0, 7.0], 4, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("namae", b.box("namae", [1.0, 0.8, 0.1], [-1.9, 1.2, 3], b.mat("#9a8e78")));
  b.register("hako6", b.box("hako6", [0.6, 0.5, 0.5], [1.4, 0.25, 5], b.mat("#705830")));
  b.register("tokei", b.box("tokei", [0.3, 0.3, 0.1], [1.9, 1.6, 8], b.mat("#c0b080")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.0, 0.1], [-1.6, 1.0, 10.5], b.mat("#604830")));
  b.sign("bk-s", ["防空壕", "点呼　十二名"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#605030", fg: "#f0e0b0" });
  b.lamp("bk", [0, 2.1999999999999997, 4.2], "#f0d8a0", 0.09, 6, true);
  b.lamp("bk", [0, 2.1999999999999997, 9.799999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tenkoyaku", [1.0, 0, 11.4], { ...fig, cloth: "#5a5a40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tenkoyaku2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
