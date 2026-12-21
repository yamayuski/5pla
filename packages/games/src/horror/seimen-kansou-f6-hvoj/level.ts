import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製麺所の乾燥室（x=-3〜3, z=0〜13）。麺の簾 sudare, 製麺機 seimenki, 計量計 keiryo, 冷蔵庫 reizoko, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0a8");
  const wall = b.mat("#d8d0b8");
  const ceil = b.mat("#6a6450");
  b.room("sm", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050504"), { locked: true, interactive: false });
  b.register("sudare", b.box("sudare", [2.0, 1.8, 0.1], [0, 1.4, 3.5], b.mat("#f0e8d0")));
  b.register("seimenki", b.box("seimenki", [1.4, 1.2, 1.6], [-2.2, 0.6, 6], b.mat("#a0a098")));
  b.register("keiryo", b.box("keiryo", [0.6, 0.9, 0.5], [2.4, 0.45, 8], b.mat("#707068")));
  b.register("reizoko", b.box("reizoko", [1.0, 1.8, 0.8], [-2.4, 0.9, 10.5], b.mat("#c0c8c8")));
  b.sign("sm-s", ["乾燥室", "熱気注意　長時間の入室禁止"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#605030", fg: "#fff0c0" });
  b.lamp("sm", [0, 3.0, 3.9], "#fff0c8", 0.09, 6, true);
  b.lamp("sm", [0, 3.0, 9.1], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sm-hito", [0.0, 0, 11.6], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sm-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
