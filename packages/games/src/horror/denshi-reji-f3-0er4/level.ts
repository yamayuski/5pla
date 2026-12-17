import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** スーパーのセルフレジコーナー（x=-5〜5, z=0〜16）。セルフレジ jidou, かご kago3, 袋詰め台 fukuro, 呼び出しランプ lamp2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9a8a");
  const wall = b.mat("#9aaa9a");
  const ceil = b.mat("#3a4a3a");
  b.room("dr", [0, 0, 8.0], 10, 16, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("jidou", b.box("jidou", [1.0, 1.4, 0.8], [-2, 0.7, 5], b.mat("#506070")));
  b.register("kago3", b.box("kago3", [0.6, 0.4, 0.4], [3, 0.2, 4], b.mat("#c04030")));
  b.register("fukuro", b.box("fukuro", [1.6, 0.9, 0.8], [0, 0.45, 9], b.mat("#a0a8a8")));
  b.register("lamp2", b.box("lamp2", [0.2, 0.4, 0.2], [-4, 2.2, 12], b.mat("#ff4040")));
  b.sign("dr-s", ["セルフレジ", "お会計は　こちら　（係員を　お呼びください）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#e04040", fg: "#fff0f0" });
  b.lamp("dr", [0, 3.4, 4.8], "#f0fff0", 0.09, 6, true);
  b.lamp("dr", [0, 3.4, 11.2], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dr-hito", [0.0, 0, 14.4], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dr-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
