import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鉄塔の訓練場（x=-3〜3, z=0〜16）。鉄塔の脚 ashi, 安全帯 anzen, 点検札 satsu, 詰所 tsume, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#485058");
  const wall = b.mat("#606a72");
  const ceil = b.mat("#242a30");
  b.room("tk", [0, 0, 8.0], 6, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("ashi", b.box("ashi", [0.5, 4.0, 0.5], [-2.4, 2.0, 4], b.mat("#505860")));
  b.register("anzen", b.box("anzen", [0.4, 0.5, 0.2], [2.6, 0.8, 5], b.mat("#d08020")));
  b.register("satsu", b.box("satsu", [0.4, 0.3, 0.05], [-2.8, 1.5, 9], b.mat("#e0e0d0")));
  b.register("tsume", b.box("tsume", [1.4, 1.8, 1.4], [2.2, 0.9, 12], b.mat("#707870")));
  b.sign("tk-s", ["訓練場", "登塔　本日　三名"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#283038", fg: "#e8f4ff" });
  b.lamp("tk", [0, 4.8, 4.8], "#d0e8f8", 0.09, 6, true);
  b.lamp("tk", [0, 4.8, 11.2], "#d0e8f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tower-hito", [1.6, 0, 13.5], { ...fig, cloth: "#101418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tower-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
