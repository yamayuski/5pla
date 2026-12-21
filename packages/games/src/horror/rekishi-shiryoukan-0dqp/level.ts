import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 資料館の拓本室（x=-3〜3, z=0〜12）。拓本 takuhon、収蔵棚 shuzo、解説パネル panel、虫干し台 mushi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#443c2c");
  const wall = b.mat("#a09878");
  const ceil = b.mat("#8a8060");
  b.room("rs", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2418"), { locked: true, interactive: false });
  b.register("takuhon", b.box("takuhon", [1.2, 1.6, 0.04], [-2.95, 1.5, 4], b.mat("#e8e0c8")));
  b.register("shuzo", b.box("shuzo", [1.6, 2.0, 0.5], [2.6, 1.0, 6], b.mat("#6a5838")));
  b.register("panel", b.box("panel", [0.9, 1.2, 0.05], [-2.95, 1.5, 8.5], b.mat("#d8d0b0")));
  b.register("mushi", b.box("mushi", [1.6, 0.8, 1.0], [0, 0.4, 11], b.mat("#a89070")));
  b.sign("rs-s", ["収蔵庫", "関係者以外立入禁止"], [0.8, 0.4], [0, 2.4, 11.9], Math.PI, { bg: "#180c04", fg: "#f0d890" });
  b.lamp("rs", [0, 2.6, 4], "#ffe8c0", 0.15, 6, true);
  b.lamp("rs", [0, 2.6, 9], "#ffe0b0", 0.13, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gakugei", [2.0, 0, 9], { ...fig, cloth: "#403830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bohi", [0, 0, 10.8], { ...fig, cloth: "#303028", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
