import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夕暮れの空き地（x=-4〜4, z=0〜16）。土管 doukan, 草むらの看板 kanban, ボール bouru, フェンスの破れ yabure, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6040");
  const wall = b.mat("#403830");
  const ceil = b.mat("#201830");
  b.room("dk2", [0, 0, 8.0], 8, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04040a"), { locked: true, interactive: false });
  b.register("doukan", b.box("doukan", [1.0, 0.9, 1.8], [-1.5, 0.45, 8], b.mat("#808078")));
  b.register("kanban", b.box("kanban", [0.6, 0.5, 0.05], [3.0, 0.8, 3], b.mat("#c0a860")));
  b.register("bouru", b.box("bouru", [0.25, 0.25, 0.25], [0, 0.13, 4], b.mat("#d04040")));
  b.register("yabure", b.box("yabure", [0.1, 1.8, 1.4], [3.9, 0.9, 12], b.mat("#707078")));
  b.sign("dk2-s", ["空き地", "売地　（管理者　不明）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#383028", fg: "#fff0c0" });
  b.lamp("dk2", [0, 4.8, 4.8], "#f0b060", 0.09, 6, true);
  b.lamp("dk2", [0, 4.8, 11.2], "#f0b060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dk2-hito", [-1.5, 0, 11.0], { ...fig, cloth: "#0c0a10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dk2-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
