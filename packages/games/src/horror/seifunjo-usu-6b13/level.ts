import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 水車小屋の製粉所（x=-3〜3, z=0〜12）。石臼 ishiusu, 粉袋 fukuro, 水車の軸 jiku, 帳面 chomen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7060");
  const wall = b.mat("#8a8070");
  const ceil = b.mat("#3a342c");
  b.room("sf", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("ishiusu", b.box("ishiusu", [1.4, 0.6, 1.4], [-1.8, 0.3, 3.5], b.mat("#908880")));
  b.register("fukuro", b.box("fukuro", [0.8, 0.9, 0.5], [2.5, 0.45, 5.5], b.mat("#d8d0c0")));
  b.register("jiku", b.box("jiku", [0.4, 2.4, 0.4], [-2.6, 1.2, 8], b.mat("#6a5030")));
  b.register("chomen", b.box("chomen", [0.4, 0.05, 0.3], [2.4, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("sf-s", ["製粉所", "挽き粉　本日分　二十貫"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a6050", fg: "#fff8e0" });
  b.lamp("sf", [0, 2.8, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("sf", [0, 2.8, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sei-musume", [1.6, 0, 9.8], { ...fig, cloth: "#d8d0c8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sei-musume2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
