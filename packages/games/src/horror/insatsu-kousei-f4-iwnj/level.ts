import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 印刷所の校正室（x=-3〜3, z=0〜10）。ゲラ机 gera, 赤ペン立て pen, 裁断機 saidan, 活字棚 katsuji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8bca0");
  const wall = b.mat("#d8ccb0");
  const ceil = b.mat("#807458");
  b.room("if", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("gera", b.box("gera", [1.4, 0.8, 0.9], [-1.8, 0.4, 3], b.mat("#e8e0c8")));
  b.register("pen", b.box("pen", [0.2, 0.3, 0.2], [0.3, 0.95, 4.5], b.mat("#a02020")));
  b.register("saidan", b.box("saidan", [1.2, 1.0, 0.8], [2.4, 0.5, 6], b.mat("#505858")));
  b.register("katsuji", b.box("katsuji", [2.0, 1.8, 0.4], [-2.5, 0.9, 8], b.mat("#403830")));
  b.sign("if-s", ["校正室", "校正は　赤字のみ　（誤植は　音読禁止）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a03030", fg: "#fff0e0" });
  b.lamp("if", [0, 2.4, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("if", [0, 2.4, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("if-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("if-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
