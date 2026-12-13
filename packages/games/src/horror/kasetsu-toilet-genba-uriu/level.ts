import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工事現場の仮設トイレ小屋と詰所（x=-3〜3, z=0〜12）。仮設トイレの扉 tobira, 点検表 tenken, 懐中の工具箱 kobako, 清掃バケツ bucket, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c58");
  const wall = b.mat("#707470");
  const ceil = b.mat("#282c28");
  b.room("kt", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("tobira", b.box("tobira", [0.9, 2.0, 0.1], [-2.3, 1.0, 3], b.mat("#40688c")));
  b.register("tenken", b.box("tenken", [0.4, 0.05, 0.3], [2.5, 0.95, 5], b.mat("#d8d0b0")));
  b.register("kobako", b.box("kobako", [0.7, 0.4, 0.4], [-2.4, 0.2, 7.5], b.mat("#c04030")));
  b.register("bucket", b.box("bucket", [0.4, 0.5, 0.4], [2.5, 0.25, 9.5], b.mat("#5080c0")));
  b.sign("kt-s", ["詰所", "点検　全十室　空室"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304030", fg: "#e8ffe8" });
  b.lamp("kt", [0, 2.3, 3.5999999999999996], "#d8f0d0", 0.09, 6, true);
  b.lamp("kt", [0, 2.3, 8.399999999999999], "#d8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kasetsu-sagyo", [1.6, 0, 9.6], { ...fig, cloth: "#c0a030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kasetsu-sagyo2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
