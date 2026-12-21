import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 耳鼻科の聴力検査室（x=-2.5〜2.5, z=0〜9）。防音ブース booth, ヘッドホン headphone, ボタン pushbtn, オージオグラム graph, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8c0c0");
  const wall = b.mat("#d0d8d8");
  const ceil = b.mat("#a8b0b0");
  b.room("jb", [0, 0, 4.5], 5, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0a"), { locked: true, interactive: false });
  b.register("booth", b.box("booth", [2.0, 2.0, 2.0], [-1.2, 1.0, 3], b.mat("#98a0a0")));
  b.register("headphone", b.box("headphone", [0.3, 0.2, 0.2], [0.8, 0.9, 3], b.mat("#202020")));
  b.register("pushbtn", b.box("pushbtn", [0.1, 0.1, 0.1], [0.8, 0.85, 3.6], b.mat("#d04040")));
  b.register("graph", b.box("graph", [0.8, 0.6, 0.05], [2.4, 1.5, 6], b.mat("#f0f0e8")));
  b.sign("jb-s", ["検査室", "検査中　お静かに"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#889090", fg: "#f8ffff" });
  b.lamp("jb", [0, 2.4, 2.6999999999999997], "#f0f8f8", 0.09, 6, true);
  b.lamp("jb", [0, 2.4, 6.3], "#f0f8f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jb-hito", [1.4, 0, 7.0], { ...fig, cloth: "#101414", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jb-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
