import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貸切露天風呂（x=-2.5〜2.5, z=0〜12）。脱衣籠 kago, 体重計 taijuu, 風呂の縁 fuchi, 洗い場 araiba, 脱衣所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7a6a");
  const wall = b.mat("#7a8a7a");
  const ceil = b.mat("#2a382a");
  b.room("on", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("kago", b.box("kago", [0.8, 0.4, 0.6], [-2.0, 0.2, 3], b.mat("#a08050")));
  b.register("taijuu", b.box("taijuu", [0.6, 0.15, 0.6], [2.0, 0.08, 5], b.mat("#d0d0d0")));
  b.register("fuchi", b.box("fuchi", [4.0, 0.4, 0.4], [0, 0.2, 7.5], b.mat("#607060")));
  b.register("araiba", b.box("araiba", [1.0, 0.5, 0.8], [2.0, 0.25, 10], b.mat("#908070")));
  b.sign("on-s", ["脱衣所", "貸切時間は　四十五分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#305040", fg: "#e0ffe8" });
  b.lamp("on", [0, 2.5999999999999996, 3.5999999999999996], "#d8f0d8", 0.09, 6, true);
  b.lamp("on", [0, 2.5999999999999996, 8.399999999999999], "#d8f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("on-hito", [0.0, 0, 10.6], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("on-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
