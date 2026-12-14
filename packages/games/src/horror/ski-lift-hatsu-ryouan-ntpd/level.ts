import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** スキー場のリフト乗り場と山頂小屋（x=-3〜3, z=0〜14）。リフトの座席 seat, 緊急停止ボタン stopbtn, ゴーグル gogle, 雪かき shovel, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#7a8088");
  const ceil = b.mat("#262a30");
  b.room("sk", [0, 0, 7.0], 6, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0e"), { locked: true, interactive: false });
  b.register("seat", b.box("seat", [1.0, 0.6, 0.5], [-1.8, 0.8, 3.5], b.mat("#c04030")));
  b.register("stopbtn", b.box("stopbtn", [0.2, 0.2, 0.1], [2.9, 1.3, 5.5], b.mat("#d02020")));
  b.register("gogle", b.box("gogle", [0.3, 0.15, 0.1], [-2.4, 1.0, 9.5], b.mat("#303840")));
  b.register("shovel", b.box("shovel", [0.3, 1.2, 0.08], [2.5, 0.6, 11], b.mat("#807868")));
  b.sign("sk-s", ["山頂小屋", "本日の最終便　運行済"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2c3038", fg: "#e8f0ff" });
  b.lamp("sk", [0, 3.0, 4.2], "#d8e8ff", 0.09, 6, true);
  b.lamp("sk", [0, 3.0, 9.799999999999999], "#d8e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ski-hito", [1.7, 0, 11.4], { ...fig, cloth: "#0c1018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ski-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
