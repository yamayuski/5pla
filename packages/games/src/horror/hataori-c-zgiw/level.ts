import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山里の古い機織り小屋（x=-2〜2, z=0〜10）。機 hata, 糸巻き ito, 反物の棚 tana, 囲炉裏 irori, 外の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#4a3e30");
  const ceil = b.mat("#1c1610");
  b.room("hb", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("hata", b.box("hata", [1.6, 1.4, 1.0], [-1.0, 0.7, 3.5], b.mat("#5a3a20")));
  b.register("ito", b.box("ito", [0.4, 0.4, 0.4], [1.5, 0.2, 4.5], b.mat("#a04040")));
  b.register("tana", b.box("tana", [1.0, 1.8, 0.4], [-1.6, 0.9, 7.0], b.mat("#6a4a30")));
  b.register("irori", b.box("irori", [1.0, 0.2, 1.0], [1.0, 0.1, 8.0], b.mat("#303028")));
  b.sign("hb-s", ["機織り小屋", "織りかけを　ほどくな　糸が　切れる"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#1c1610", fg: "#ffd8a0" });
  b.lamp("hb", [0, 2.5999999999999996, 3.0], "#ffd8a0", 0.09, 6, true);
  b.lamp("hb", [0, 2.5999999999999996, 7.0], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hb-hito", [0.0, 0, 8.6], { ...fig, cloth: "#050402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hb-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
