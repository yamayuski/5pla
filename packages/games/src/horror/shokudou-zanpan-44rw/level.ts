import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 社員食堂（x=-3〜3, z=0〜12）。食券機 kenbaiki, 配膳台 haizen, 大鍋 nabe, 掲示 menu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a890");
  const wall = b.mat("#c8c8b0");
  const ceil = b.mat("#706c58");
  b.room("sd2", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201e14"), { locked: true, interactive: false });
  b.register("kenbaiki", b.box("kenbaiki", [0.7, 1.6, 0.4], [-2.5, 0.8, 3], b.mat("#506070")));
  b.register("haizen", b.box("haizen", [1.8, 0.9, 0.6], [1.8, 0.45, 5], b.mat("#b0b0a8")));
  b.register("nabe", b.box("nabe", [0.9, 0.7, 0.9], [-2.2, 0.35, 8.5], b.mat("#505050")));
  b.register("menu", b.box("menu", [0.9, 0.6, 0.1], [2.9, 1.6, 9], b.mat("#f0e8c8")));
  b.sign("sd2-s", ["食堂", "本日の日替わり　完売"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a08040", fg: "#ffffff" });
  b.lamp("sd2", [0, 2.8, 3.5999999999999996], "#fff0c0", 0.09, 6, true);
  b.lamp("sd2", [0, 2.8, 8.399999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chubo-h", [-1.6, 0, 10.2], { ...fig, cloth: "#f0f0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chubo-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
