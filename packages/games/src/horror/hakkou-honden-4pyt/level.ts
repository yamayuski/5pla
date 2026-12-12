import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 処理場の制御室（x=-3〜3, z=0〜12）。攪拌機盤 kakuhan, ガス検知器 gas, 槽の窓 mado5, 作業日誌 nisshi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586050");
  const wall = b.mat("#788070");
  const ceil = b.mat("#2c3228");
  b.room("hh", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a06"), { locked: true, interactive: false });
  b.register("kakuhan", b.box("kakuhan", [0.8, 1.4, 0.4], [-2.5, 0.7, 3], b.mat("#505850")));
  b.register("gas", b.box("gas", [0.3, 0.5, 0.2], [2.7, 1.3, 4.5], b.mat("#d0a020")));
  b.register("mado5", b.box("mado5", [1.2, 0.9, 0.1], [-2.8, 1.6, 8], b.mat("#204030")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.05, 0.3], [2.5, 0.95, 9.5], b.mat("#d8d0b0")));
  b.sign("hh-s", ["制御室", "第七槽　稼働中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#384030", fg: "#d8f0c0" });
  b.lamp("hh", [0, 2.8, 3.5999999999999996], "#c8e0a0", 0.09, 6, true);
  b.lamp("hh", [0, 2.8, 8.399999999999999], "#c8e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kakuhan-kage", [1.7, 0, 9.3], { ...fig, cloth: "#202818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kakuhan-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
