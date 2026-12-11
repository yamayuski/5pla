import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 湖上の調査船の船室（x=-2.5〜2.5, z=0〜10）。採水瓶棚 saisui、顕微鏡 kenbikyou、船内日誌 senshitsu、水温計 suion、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#40504c");
  const wall = b.mat("#5c706c");
  const ceil = b.mat("#2c3834");
  b.room("ss", [0, 0, 5.0], 5, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1210"), { locked: true, interactive: false });
  b.register("saisui", b.box("saisui", [1.8, 1.4, 0.4], [-1.6, 0.7, 3], b.mat("#7090a0")));
  b.register("kenbikyou", b.box("kenbikyou", [0.4, 0.5, 0.3], [1.8, 0.95, 4], b.mat("#303838")));
  b.register("senshitsu", b.box("senshitsu", [0.5, 0.04, 0.4], [1.8, 0.95, 6], b.mat("#e8e0c8")));
  b.register("suion", b.box("suion", [0.3, 0.8, 0.1], [2.3, 1.2, 8.5], b.mat("#a0b0b0")));
  b.sign("ss-s", ["船室", "調査船　夜間観測中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2080a0", fg: "#ffffff" });
  b.lamp("ss", [0, 2.1999999999999997, 3.0], "#c0e0d8", 0.09, 6, true);
  b.lamp("ss", [0, 2.1999999999999997, 7.0], "#c0e0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chousa", [-1.6, 0, 8.6], { ...fig, cloth: "#303c40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chousa2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
