import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 温泉街の足湯広場（x=-3〜3, z=0〜12）。足湯の縁 ashiyu, 手ぬぐい掛け tenugui, 石灯籠 touro, 湯の花の看板 kanban, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8a70");
  const wall = b.mat("#aa9a80");
  const ceil = b.mat("#4a4034");
  b.room("ou", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("ashiyu", b.box("ashiyu", [2.4, 0.4, 1.0], [0, 0.2, 4], b.mat("#7a6a58")));
  b.register("tenugui", b.box("tenugui", [1.2, 1.2, 0.1], [-2.6, 1.0, 6], b.mat("#c8c0a8")));
  b.register("touro", b.box("touro", [0.5, 1.2, 0.5], [2.5, 0.6, 8], b.mat("#6a6a60")));
  b.register("kanban", b.box("kanban", [0.8, 0.5, 0.05], [-2.0, 1.0, 10.5], b.mat("#403020")));
  b.sign("ou-s", ["足湯広場", "足湯　営業時間　午後九時まで　（湯は　止めておりません）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a3028", fg: "#ffe8c0" });
  b.lamp("ou", [0, 2.8, 3.5999999999999996], "#ffe0b0", 0.09, 6, true);
  b.lamp("ou", [0, 2.8, 8.399999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ou-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ou-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
