import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 眼科医院の暗室と待合（x=-2.5〜2.5, z=0〜11）。視力表 shiryoku、検査機 kensaki、眼球模型 ganq、診察券入れ shinsatsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#30343a");
  const wall = b.mat("#5a6068");
  const ceil = b.mat("#484c52");
  b.room("gk", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202428"), { locked: true, interactive: false });
  b.register("shiryoku", b.box("shiryoku", [0.7, 1.4, 0.05], [0, 1.6, 10.9], b.mat("#e8e8e0")));
  b.register("kensaki", b.box("kensaki", [0.8, 0.7, 0.6], [-2.0, 0.9, 4], b.mat("#586068")));
  b.register("ganq", b.cylinder("ganq", 0.2, 0.2, [2.1, 1.0, 6], b.mat("#e0e0d8")));
  b.register("shinsatsu", b.box("shinsatsu", [0.5, 0.2, 0.3], [-2.2, 1.0, 8], b.mat("#80a0b0")));
  b.sign("gk-s", ["暗室", "検査中　入室禁止"], [0.8, 0.4], [2.45, 2.0, 8], -Math.PI / 2, { bg: "#080808", fg: "#ff5050" });
  b.lamp("gk", [0, 2.4, 4], "#c0d0e0", 0.12, 6, true);
  b.lamp("gk", [0, 2.4, 8], "#b8c8d8", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja", [1.8, 0, 8.5], { ...fig, cloth: "#303038", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ishi", [0, 0, 10.2], { ...fig, cloth: "#d8d8d8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
