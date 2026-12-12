import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 花火工場の火薬庫（x=-3〜3, z=0〜11）。打ち上げ筒の山 tsutsu, 玉の棚 tama, 導火線の束 doka, 在庫帳 zaiko, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a3a");
  const wall = b.mat("#7a6a58");
  const ceil = b.mat("#3a3022");
  b.room("hk", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0a06"), { locked: true, interactive: false });
  b.register("tsutsu", b.box("tsutsu", [1.4, 1.0, 1.0], [-2.0, 0.5, 4], b.mat("#8a7a60")));
  b.register("tama", b.box("tama", [0.5, 1.8, 2.0], [2.7, 0.9, 4], b.mat("#6a5a40")));
  b.register("doka", b.box("doka", [0.4, 0.3, 0.4], [2.3, 0.15, 8], b.mat("#c8b890")));
  b.register("zaiko", b.box("zaiko", [0.4, 0.05, 0.3], [-2.4, 1.0, 8], b.mat("#e0d8b8")));
  b.sign("hk-s", ["火薬庫", "火気厳禁"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#d03020", fg: "#ffffff" });
  b.lamp("hk", [0, 2.8, 3.3], "#ffc880", 0.09, 6, true);
  b.lamp("hk", [0, 2.8, 7.699999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shokunin", [-1.6, 0, 8.8], { ...fig, cloth: "#3a3228", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shokunin2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
