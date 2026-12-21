import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公会堂の舞台袖（x=-3〜3, z=0〜13）。幕 maku, 演台 endai, 音響卓 onkyou, 照明盤 shomei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#503038");
  const wall = b.mat("#6a4450");
  const ceil = b.mat("#24141a");
  b.room("kh", [0, 0, 6.5], 6, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080406"), { locked: true, interactive: false });
  b.register("maku", b.box("maku", [2.4, 2.6, 0.2], [0, 1.3, 3], b.mat("#a02030")));
  b.register("endai", b.box("endai", [0.8, 1.1, 0.6], [-2.2, 0.55, 5.5], b.mat("#583820")));
  b.register("onkyou", b.box("onkyou", [1.0, 0.8, 0.6], [2.4, 0.4, 6], b.mat("#303038")));
  b.register("shomei", b.box("shomei", [0.5, 1.4, 0.3], [-2.6, 0.7, 9], b.mat("#404040")));
  b.sign("kh-s", ["舞台袖", "式典　明日午前十時"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#902030", fg: "#ffffff" });
  b.lamp("kh", [0, 3.8, 3.9], "#ffc8d0", 0.09, 6, true);
  b.lamp("kh", [0, 3.8, 9.1], "#ffc8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanji-h", [1.7, 0, 10.4], { ...fig, cloth: "#181418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanji-h2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
