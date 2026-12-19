import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の神社の参道と拝殿前（x=-2.5〜2.5, z=0〜13）。百度石 ishi, 賽銭箱 saisen, 鈴 suzu, 石灯籠 toro, 鳥居 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5048");
  const wall = b.mat("#343a32");
  const ceil = b.mat("#0e1210");
  b.room("hy", [0, 0, 6.5], 5, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("ishi", b.box("ishi", [0.6, 1.2, 0.4], [-1.6, 0.6, 3.0], b.mat("#707068")));
  b.register("saisen", b.box("saisen", [1.4, 0.8, 0.8], [0.0, 0.4, 10.0], b.mat("#5a4030")));
  b.register("suzu", b.box("suzu", [0.3, 0.4, 0.3], [0.0, 2.4, 9.2], b.mat("#c0a040")));
  b.register("toro", b.box("toro", [0.5, 1.4, 0.5], [2.0, 0.7, 6.0], b.mat("#606058")));
  b.sign("hy-s", ["拝殿前", "ひとりで　百度　歩く者　後ろを　振り向くべからず"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0e1210", fg: "#e0e8d0" });
  b.lamp("hy", [0, 3.1999999999999997, 3.9], "#e0e8d0", 0.09, 6, true);
  b.lamp("hy", [0, 3.1999999999999997, 9.1], "#e0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hy-hito", [0.0, 0, 11.6], { ...fig, cloth: "#030503", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hy-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
