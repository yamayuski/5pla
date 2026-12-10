import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 食品倉庫（x=-3.5〜3.5, z=0〜12）。ラベル機 label, ダンボール山 danbo2, 検品表 kenpin, 冷蔵庫 reizo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c50");
  const wall = b.mat("#8a8e80");
  const ceil = b.mat("#6c7064");
  b.room("ss", [0, 0, 6.0], 7, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2e28"), { locked: true, interactive: false });
  b.register("label", b.box("label", [0.6, 0.8, 0.5], [-3.0, 0.4, 4], b.mat("#c8c8c0")));
  b.register("danbo2", b.box("danbo2", [2.0, 1.8, 1.6], [2.4, 0.9, 6], b.mat("#b89860")));
  b.register("kenpin", b.box("kenpin", [0.6, 0.05, 0.45], [0, 0.9, 3], b.mat("#f0f0e8")));
  b.register("reizo", b.box("reizo", [1.4, 2.2, 0.8], [-2.5, 1.1, 10.5], b.mat("#d8e0e0")));
  b.sign("ss-s", ["賞味期限　厳守", "期限切れは　廃棄"], [0.9, 0.5], [0, 2.6, 11.9], Math.PI, { bg: "#e8e0a0", fg: "#a02010" });
  b.lamp("ss", [0, 3.0, 4], "#f0f0e0", 0.14, 7, true);
  b.lamp("ss", [0, 3.0, 9], "#e8e8d8", 0.12, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kensa", [2.6, 0, 9], { ...fig, cloth: "#383c34", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haiki", [0, 0, 10.8], { ...fig, cloth: "#10100c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
