import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 集配所の区分室（x=-3〜3, z=0〜12）。消印機 keshiin, 区分棚 kubun, 郵袋 fukuro, 私書箱 shisho, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6050");
  const wall = b.mat("#788068");
  const ceil = b.mat("#2c3224");
  b.room("kz", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a06"), { locked: true, interactive: false });
  b.register("keshiin", b.box("keshiin", [0.6, 0.5, 0.4], [-2.5, 0.9, 3], b.mat("#404848")));
  b.register("kubun", b.box("kubun", [0.5, 2.0, 2.0], [-2.7, 1.0, 7], b.mat("#706850")));
  b.register("fukuro", b.box("fukuro", [0.8, 0.5, 0.6], [2.4, 0.25, 5], b.mat("#808060")));
  b.register("shisho", b.box("shisho", [0.4, 1.2, 0.5], [2.7, 0.6, 9], b.mat("#505850")));
  b.sign("kz-s", ["区分室", "消印　押し忘れ　確認"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#384030", fg: "#f0f0d0" });
  b.lamp("kz", [0, 2.8, 3.5999999999999996], "#e0e0b0", 0.09, 6, true);
  b.lamp("kz", [0, 2.8, 8.399999999999999], "#e0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yubin-kage", [1.7, 0, 9.5], { ...fig, cloth: "#181c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yubin-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
