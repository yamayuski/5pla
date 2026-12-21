import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** PAの休憩所（x=-3〜3, z=0〜13）。仮眠室のベッド kamin, 自販機 jihan5, 道路情報板 jouhou, 長椅子 isu3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#687078");
  const ceil = b.mat("#262c34");
  b.room("pk", [0, 0, 6.5], 6, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060810"), { locked: true, interactive: false });
  b.register("kamin", b.box("kamin", [0.9, 0.5, 2.0], [-2.2, 0.25, 3.5], b.mat("#506080")));
  b.register("jihan5", b.box("jihan5", [0.8, 1.8, 0.7], [2.4, 0.9, 5], b.mat("#c03030")));
  b.register("jouhou", b.box("jouhou", [1.2, 0.6, 0.1], [-2.7, 1.8, 8], b.mat("#101810")));
  b.register("isu3", b.box("isu3", [1.6, 0.5, 0.5], [2.0, 0.25, 10], b.mat("#605850")));
  b.sign("pk-s", ["休憩所", "仮眠室　空き　一"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#404860", fg: "#e8f0ff" });
  b.lamp("pk", [0, 2.5999999999999996, 3.9], "#d0e0f8", 0.09, 6, true);
  b.lamp("pk", [0, 2.5999999999999996, 9.1], "#d0e0f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pa-hito", [1.5, 0, 10.6], { ...fig, cloth: "#10141c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pa-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
