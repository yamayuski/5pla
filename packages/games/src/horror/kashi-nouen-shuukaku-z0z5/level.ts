import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市民農園の道具小屋（x=-3〜3, z=0〜12）。畝 une, 大根 daikon, 鍬 kuwa, 区画札 kukaku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a30");
  const wall = b.mat("#6a5a3c");
  const ceil = b.mat("#241c10");
  b.room("kn", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("une", b.box("une", [1.6, 0.4, 1.0], [-1.8, 0.2, 3.5], b.mat("#604830")));
  b.register("daikon", b.box("daikon", [0.2, 0.6, 0.2], [2.4, 0.3, 5], b.mat("#f0f0e0")));
  b.register("kuwa", b.box("kuwa", [0.15, 1.2, 0.4], [-2.5, 0.6, 8], b.mat("#808078")));
  b.register("kukaku", b.box("kukaku", [0.5, 0.4, 0.05], [2.9, 1.5, 9.5], b.mat("#d8c890")));
  b.sign("kn-s", ["農具小屋", "区画　十七番　野菜　持ち去り禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#383018", fg: "#fff0c0" });
  b.lamp("kn", [0, 2.3, 3.5999999999999996], "#e0d0a0", 0.09, 6, true);
  b.lamp("kn", [0, 2.3, 8.399999999999999], "#e0d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nouen-hito", [1.8, 0, 9.4], { ...fig, cloth: "#140c04", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nouen-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
