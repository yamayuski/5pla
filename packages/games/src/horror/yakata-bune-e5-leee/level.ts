import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 屋形船の座敷（x=-2〜2, z=0〜12）。膳の列 zen, 提灯 chouchin, 酒樽 taru, 船窓 madoR, 船尾の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a40");
  const wall = b.mat("#9a7a50");
  const ceil = b.mat("#3a2a18");
  b.room("yb", [0, 0, 6.0], 4, 12, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("zen", b.box("zen", [1.0, 0.4, 3.0], [-0.9, 0.2, 4], b.mat("#503018")));
  b.register("chouchin", b.box("chouchin", [0.4, 0.5, 0.4], [1.7, 1.8, 6], b.mat("#d04030")));
  b.register("taru", b.box("taru", [0.7, 0.8, 0.7], [-1.5, 0.4, 8], b.mat("#8a6a38")));
  b.register("madoR", b.box("madoR", [0.1, 0.8, 1.2], [1.95, 1.4, 10], b.mat("#101830")));
  b.sign("yb-s", ["座敷", "本日　貸切　十二名様"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#402818", fg: "#ffe0b0" });
  b.lamp("yb", [0, 2.1999999999999997, 3.5999999999999996], "#ffb870", 0.09, 6, true);
  b.lamp("yb", [0, 2.1999999999999997, 8.399999999999999], "#ffb870", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yb-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
