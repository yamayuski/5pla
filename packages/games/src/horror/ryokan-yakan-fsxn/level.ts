import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山奥の旅館のフロント（x=-3〜3, z=0〜10）。鍵棚 kagidana、宿泊カード card10、呼び鈴 yobirin、宿帳 yadochou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c4838");
  const wall = b.mat("#80684e");
  const ceil = b.mat("#46321e");
  b.room("ry", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#180e06"), { locked: true, interactive: false });
  b.register("kagidana", b.box("kagidana", [2.4, 1.6, 0.3], [-1.0, 0.8, 9.7], b.mat("#503820")));
  b.register("card10", b.box("card10", [0.5, 0.3, 0.4], [2.2, 0.95, 3], b.mat("#e8e0c8")));
  b.register("yobirin", b.box("yobirin", [0.2, 0.15, 0.2], [1.0, 0.95, 4], b.mat("#c8a030")));
  b.register("yadochou", b.box("yadochou", [0.5, 0.05, 0.4], [-2.2, 0.95, 5], b.mat("#d8d0b0")));
  b.sign("ry-s", ["フロント", "夜間　ご用の方は　お呼びください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a07030", fg: "#ffffff" });
  b.lamp("ry", [0, 2.5999999999999996, 3.0], "#f0d090", 0.09, 6, true);
  b.lamp("ry", [0, 2.5999999999999996, 7.0], "#f0d090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku11", [1.8, 0, 8.4], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku12", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
