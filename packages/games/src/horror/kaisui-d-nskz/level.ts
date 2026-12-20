import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海水浴場の監視所と砂浜（x=-3〜3, z=0〜14）。放送マイク mic, 監視台 kanshi, 浮き輪 ukiwa, 浜のシャワー shower, 監視所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#908878");
  const wall = b.mat("#686050");
  const ceil = b.mat("#04060c");
  b.room("kd", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000104"), { locked: true, interactive: false });
  b.register("mic", b.box("mic", [0.4, 0.5, 0.4], [-2.0, 1.0, 2.6], b.mat("#303030")));
  b.register("kanshi", b.box("kanshi", [1.0, 2.2, 1.0], [2.0, 1.1, 5.0], b.mat("#e0e0d0")));
  b.register("ukiwa", b.box("ukiwa", [0.8, 0.2, 0.8], [-2.0, 0.1, 8.0], b.mat("#e04040")));
  b.register("shower", b.box("shower", [0.4, 2.0, 0.4], [2.2, 1.0, 10.0], b.mat("#808890")));
  b.sign("kd-s", ["監視所", "閉場　後　の　遊泳　禁止　迷子　の　お知らせ　中"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#04060c", fg: "#ffe0c0" });
  b.lamp("kd", [0, 2.8, 4.2], "#ffe0c0", 0.09, 6, true);
  b.lamp("kd", [0, 2.8, 9.799999999999999], "#ffe0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kd-hito", [0.0, 0, 12.4], { ...fig, cloth: "#000104", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kd-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
