import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町内の神輿蔵（x=-3〜3, z=0〜11）。神輿 mikoshi, 担ぎ棒 katsugi, 半纏 hanten, 提灯 chochin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#503828");
  const wall = b.mat("#604838");
  const ceil = b.mat("#281c10");
  b.room("mk", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("mikoshi", b.box("mikoshi", [2.0, 2.0, 1.6], [0, 1.0, 4], b.mat("#b08020")));
  b.register("katsugi", b.box("katsugi", [0.2, 0.2, 3.0], [-2.4, 0.8, 6], b.mat("#604020")));
  b.register("hanten", b.box("hanten", [0.8, 1.0, 0.1], [2.8, 1.4, 7.5], b.mat("#204880")));
  b.register("chochin", b.box("chochin", [0.5, 0.6, 0.5], [-2.0, 1.9, 9.5], b.mat("#d03020")));
  b.sign("mk-s", ["神輿蔵", "明日　宵宮　担ぎ手　募集中　（最後の一人　まだ）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403020", fg: "#fff0c8" });
  b.lamp("mk", [0, 3.0, 3.3], "#ffc880", 0.09, 6, true);
  b.lamp("mk", [0, 3.0, 7.699999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
