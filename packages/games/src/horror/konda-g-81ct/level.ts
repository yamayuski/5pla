import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 一人暮らしのキッチンと居間（x=-2〜2, z=0〜10）。冷蔵庫の献立 kondate, 鍋 nabe, 食卓 shokutaku, 窓 mado, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#6a5a44");
  const ceil = b.mat("#2a2418");
  b.room("kd", [0, 0, 5.0], 4, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("kondate", b.box("kondate", [0.4, 0.5, 0.05], [-1.9, 1.3, 3.0], b.mat("#f0f0e0")));
  b.register("nabe", b.box("nabe", [0.5, 0.3, 0.5], [1.2, 0.9, 4.6], b.mat("#505050")));
  b.register("shokutaku", b.box("shokutaku", [1.2, 0.7, 0.8], [0.0, 0.35, 6.5], b.mat("#7a5a30")));
  b.register("mado", b.box("mado", [1.0, 1.0, 0.1], [0.0, 1.5, 9.9], b.mat("#101420")));
  b.sign("kd-s", ["台所", "今夜は　あなた　を　いただきます"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a2418", fg: "#fff0c0" });
  b.lamp("kd", [0, 2.1999999999999997, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("kd", [0, 2.1999999999999997, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kd-hito", [0.0, 0, 8.4], { ...fig, cloth: "#060402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kd-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
