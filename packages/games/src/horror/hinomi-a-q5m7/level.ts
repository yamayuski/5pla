import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 集落の火の見櫓の下と見張り小屋（x=-2.5〜2.5, z=0〜12）。半鐘 hanshou, 梯子 hashigo, 消防ホース hose, 詰所の机 tsumesho, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#807860");
  const wall = b.mat("#504830");
  const ceil = b.mat("#06080a");
  b.room("hm", [0, 0, 6.0], 5, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("hanshou", b.box("hanshou", [0.6, 0.8, 0.6], [-1.8, 1.6, 2.8], b.mat("#806030")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.6, 0.2], [1.9, 1.3, 5.2], b.mat("#706040")));
  b.register("hose", b.box("hose", [1.4, 0.4, 0.6], [-1.8, 0.2, 7.4], b.mat("#a08040")));
  b.register("tsumesho", b.box("tsumesho", [1.6, 0.8, 0.8], [1.8, 0.4, 9.2], b.mat("#6a5030")));
  b.sign("hm-s", ["詰所", "火の用心　無人　の　家　に　灯り　が　点く"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#06080a", fg: "#ffe0a0" });
  b.lamp("hm", [0, 3.1999999999999997, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("hm", [0, 3.1999999999999997, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hm-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hm-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
