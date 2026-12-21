import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂へ向かうゴンドラの中と山頂駅（x=-1.5〜1.5, z=0〜11）。定員表示 teiin, 窓 mado, 非常ボタン hijo, 手すり tesuri, 山頂駅の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a70");
  const wall = b.mat("#445058");
  const ceil = b.mat("#181e22");
  b.room("rw", [0, 0, 5.5], 3, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000203"), { locked: true, interactive: false });
  b.register("teiin", b.box("teiin", [0.6, 0.3, 0.1], [-1.4, 1.9, 2.5], b.mat("#103010")));
  b.register("mado", b.box("mado", [1.0, 0.8, 0.1], [0.0, 1.4, 5.0], b.mat("#203040")));
  b.register("hijo", b.box("hijo", [0.2, 0.2, 0.1], [1.4, 1.2, 7.0], b.mat("#c03030")));
  b.register("tesuri", b.box("tesuri", [0.1, 0.1, 1.0], [-1.3, 1.0, 9.0], b.mat("#808080")));
  b.sign("rw-s", ["ゴンドラ", "定員　六名　現在　一名"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#181e22", fg: "#e0f0ff" });
  b.lamp("rw", [0, 2.1999999999999997, 3.3], "#e0f0ff", 0.09, 6, true);
  b.lamp("rw", [0, 2.1999999999999997, 7.699999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rw-hito", [0.0, 0, 9.6], { ...fig, cloth: "#040608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rw-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
