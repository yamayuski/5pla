import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 仮設事務所（x=-2.5〜2.5, z=0〜10）。点呼簿 tenko2、ヘルメット棚 helmet、無線機 musen5、現場監視カメラ camera9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6858");
  const wall = b.mat("#8c8a78");
  const ceil = b.mat("#585648");
  b.room("kg", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#262420"), { locked: true, interactive: false });
  b.register("tenko2", b.box("tenko2", [0.5, 0.05, 0.4], [0.5, 0.9, 3.5], b.mat("#e8e0c8")));
  b.register("helmet", b.box("helmet", [1.6, 0.4, 0.3], [-2.3, 1.8, 6], b.mat("#e0c020")));
  b.register("musen5", b.box("musen5", [0.3, 0.3, 0.2], [2.3, 1.1, 5.5], b.mat("#303030")));
  b.register("camera9", b.box("camera9", [0.7, 0.5, 0.1], [2.45, 1.6, 8.2], b.mat("#102010")));
  b.sign("kg-s", ["ご安全に", "本日の無事故　0日"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#20a040", fg: "#ffffff" });
  b.lamp("kg", [0, 2.3, 3], "#f0f0d0", 0.12, 5, true);
  b.lamp("kg", [0, 2.3, 7], "#e8e8c8", 0.1, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin", [1.8, 0, 8.4], { ...fig, cloth: "#c0a020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyoin2", [0, 0, 9.2], { ...fig, cloth: "#181408", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
