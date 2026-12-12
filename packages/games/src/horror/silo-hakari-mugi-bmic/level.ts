import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 牧場のサイロ小屋（x=-3〜3, z=0〜11）。サイロ口 siloguchi, 梯子 hashigo, 飼料袋 shiryou, 温度計 ondo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605840");
  const wall = b.mat("#807858");
  const ceil = b.mat("#302c18");
  b.room("sl", [0, 0, 5.5], 6, 11, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0804"), { locked: true, interactive: false });
  b.register("siloguchi", b.box("siloguchi", [1.0, 0.2, 1.0], [-1.5, 0.1, 4], b.mat("#303030")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.4, 0.1], [2.7, 1.2, 4], b.mat("#808080")));
  b.register("shiryou", b.box("shiryou", [1.0, 0.6, 0.8], [-2.3, 0.3, 8], b.mat("#c0a060")));
  b.register("ondo", b.box("ondo", [0.3, 0.5, 0.1], [2.9, 1.5, 8.5], b.mat("#d0d0c0")));
  b.sign("sl-s", ["サイロ", "立入禁止　ガス注意"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a08030", fg: "#202020" });
  b.lamp("sl", [0, 3.1999999999999997, 3.3], "#f0e0a0", 0.09, 6, true);
  b.lamp("sl", [0, 3.1999999999999997, 7.699999999999999], "#f0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("saiyou-h", [1.6, 0, 9.4], { ...fig, cloth: "#403820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("saiyou-h2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
