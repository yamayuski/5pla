import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 観光洞窟の通路（x=-1.5〜1.5, z=0〜17）。ガイドロープ rope, 鍾乳石 shounyu, 案内看板 kanban, 非常灯 hijou, 出口の鉄扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5448");
  const wall = b.mat("#6a6458");
  const ceil = b.mat("#2a2418");
  b.room("kg", [0, 0, 8.5], 3, 17, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("rope", b.box("rope", [0.05, 0.05, 2.5], [-1.2, 0.8, 3], b.mat("#c0a060")));
  b.register("shounyu", b.box("shounyu", [0.4, 1.2, 0.4], [1.0, 2.4, 7], b.mat("#a09880")));
  b.register("kanban", b.box("kanban", [0.6, 0.5, 0.1], [-1.4, 1.4, 10.5], b.mat("#a08040")));
  b.register("hijou", b.box("hijou", [0.3, 0.2, 0.2], [1.3, 2.4, 14], b.mat("#20c040")));
  b.sign("kg-s", ["洞窟", "足元に　ご注意ください　（夜間　立入禁止）"], [0.9, 0.45], [0, 2.3, 16.9], Math.PI, { bg: "#604820", fg: "#ffe8b0" });
  b.lamp("kg", [0, 2.8, 5.1], "#ffe0b0", 0.09, 6, true);
  b.lamp("kg", [0, 2.8, 11.899999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kg-hito", [0.0, 0, 15.6], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kg-hito2", [0, 0, 16.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
