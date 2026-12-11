import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の集会所（x=-3〜3, z=0〜11）。回覧板 kairan, 掲示板 keiji, 座卓 zataku, 郵便受け post, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09a88");
  const wall = b.mat("#c0baa8");
  const ceil = b.mat("#787260");
  b.room("dk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181610"), { locked: true, interactive: false });
  b.register("kairan", b.box("kairan", [0.4, 0.05, 0.3], [-2.3, 0.95, 4], b.mat("#8a6a3a")));
  b.register("keiji", b.box("keiji", [1.4, 1.0, 0.1], [2.8, 1.6, 5], b.mat("#7a8a60")));
  b.register("zataku", b.box("zataku", [1.4, 0.5, 0.9], [-0.5, 0.25, 7], b.mat("#6a4a30")));
  b.register("post", b.box("post", [1.0, 0.6, 0.3], [2.4, 0.3, 8.5], b.mat("#808890")));
  b.sign("dk-s", ["集会所", "町内会　ごみ当番表"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#5a7a3a", fg: "#ffffff" });
  b.lamp("dk", [0, 2.5999999999999996, 3.3], "#fff0c8", 0.09, 6, true);
  b.lamp("dk", [0, 2.5999999999999996, 7.699999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rinjin", [1.6, 0, 9.4], { ...fig, cloth: "#505048", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rinjin2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
