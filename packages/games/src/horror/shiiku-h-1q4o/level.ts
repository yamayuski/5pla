import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 校庭隅の飼育小屋（x=-3〜3, z=0〜12）。餌入れ esa, 止まり木 tomari, 当番表 toban, 金網の戸 ami, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606858");
  const wall = b.mat("#5a5040");
  const ceil = b.mat("#262a22");
  b.room("sk", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020302"), { locked: true, interactive: false });
  b.register("esa", b.box("esa", [0.6, 0.2, 0.4], [-2.0, 0.1, 3], b.mat("#a0804a")));
  b.register("tomari", b.box("tomari", [0.1, 0.1, 3.0], [2.4, 1.1, 5.5], b.mat("#6a5038")));
  b.register("toban", b.box("toban", [0.8, 0.6, 0.1], [-2.8, 1.4, 8], b.mat("#e0d8c0")));
  b.register("ami", b.box("ami", [1.2, 1.8, 0.1], [1.2, 0.9, 9.8], b.mat("#808880")));
  b.sign("sk-s", ["飼育小屋", "当番は　鍵を　閉めて　帰る"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#262a22", fg: "#d0e0c0" });
  b.lamp("sk", [0, 2.5999999999999996, 3.5999999999999996], "#d0e0c0", 0.09, 6, true);
  b.lamp("sk", [0, 2.5999999999999996, 8.399999999999999], "#d0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 10.6], { ...fig, cloth: "#080a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
