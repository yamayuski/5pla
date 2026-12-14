import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** スキー場のリフト乗り場（x=-3〜3, z=0〜14）。リフトのチェア chair, 運転室 unten, スキー板立て ita, 注意看板 kanban, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7a8a");
  const wall = b.mat("#7a8a9a");
  const ceil = b.mat("#3a4a5a");
  b.room("sl", [0, 0, 7.0], 6, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010305"), { locked: true, interactive: false });
  b.register("chair", b.box("chair", [1.2, 0.8, 0.6], [-1.5, 1.4, 4], b.mat("#a02828")));
  b.register("unten", b.box("unten", [1.2, 1.6, 1.2], [2.4, 0.8, 6], b.mat("#505860")));
  b.register("ita", b.box("ita", [1.2, 1.8, 0.3], [-2.6, 0.9, 9], b.mat("#6a8aa0")));
  b.register("kanban", b.box("kanban", [0.8, 0.5, 0.05], [2.8, 1.3, 12], b.mat("#d0d0c0")));
  b.sign("sl-s", ["リフト乗り場", "最終便　午後四時　（以降の　乗車は　禁止）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#304058", fg: "#e8f4ff" });
  b.lamp("sl", [0, 3.1999999999999997, 4.2], "#e8f4ff", 0.09, 6, true);
  b.lamp("sl", [0, 3.1999999999999997, 9.799999999999999], "#e8f4ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sl-hito", [0.0, 0, 12.6], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sl-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
