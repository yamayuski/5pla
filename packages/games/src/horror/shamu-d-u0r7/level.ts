import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の社務所と授与所（x=-2〜2, z=0〜10）。おみくじの箱 omikuji, 絵馬 ema, 御札棚 ofuda, 賽銭箱 saisen, 境内への戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a08a64");
  const wall = b.mat("#7a6644");
  const ceil = b.mat("#241a0e");
  b.room("sj", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("omikuji", b.box("omikuji", [0.4, 0.5, 0.4], [-1.5, 0.9, 2.2], b.mat("#8a5a2a")));
  b.register("ema", b.box("ema", [0.9, 0.7, 0.1], [1.9, 1.5, 4.0], b.mat("#c8a870")));
  b.register("ofuda", b.box("ofuda", [1.2, 1.2, 0.4], [-1.6, 1.0, 6.0], b.mat("#6a4a2a")));
  b.register("saisen", b.box("saisen", [0.8, 0.6, 0.6], [1.4, 0.3, 8.0], b.mat("#5a4a3a")));
  b.sign("sj-s", ["社務所", "授与所は　日没にて　閉じます"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#241a0e", fg: "#ffe0b0" });
  b.lamp("sj", [0, 2.5999999999999996, 3.0], "#ffe0b0", 0.09, 6, true);
  b.lamp("sj", [0, 2.5999999999999996, 7.0], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sj-hito", [0.0, 0, 8.6], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sj-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
