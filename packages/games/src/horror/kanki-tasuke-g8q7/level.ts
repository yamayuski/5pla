import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** トンネル換気所（x=-3〜3, z=0〜12）。送風機 soufuuki, 監視盤 kanshi, 点検簿 tenken3, 非常電話 denwa5, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505858");
  const wall = b.mat("#687070");
  const ceil = b.mat("#282e2e");
  b.room("kt2", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("soufuuki", b.box("soufuuki", [1.8, 1.8, 1.0], [-1.8, 0.9, 3.5], b.mat("#606868")));
  b.register("kanshi", b.box("kanshi", [1.0, 1.2, 0.4], [2.5, 0.6, 5.5], b.mat("#404848")));
  b.register("tenken3", b.box("tenken3", [0.4, 0.05, 0.3], [-2.4, 0.95, 8], b.mat("#d8d0b0")));
  b.register("denwa5", b.box("denwa5", [0.3, 0.4, 0.2], [2.7, 1.4, 9.5], b.mat("#e0b020")));
  b.sign("kt2-s", ["換気所", "トンネル内　通行止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304848", fg: "#e0fff8" });
  b.lamp("kt2", [0, 3.1999999999999997, 3.5999999999999996], "#c0e8e0", 0.09, 6, true);
  b.lamp("kt2", [0, 3.1999999999999997, 8.399999999999999], "#c0e8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tonneru-kage", [1.6, 0, 9.4], { ...fig, cloth: "#101414", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tonneru-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
