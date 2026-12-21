import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 清掃工場のクレーン室（x=-3〜3, z=0〜9）。クレーン操作卓 crane、ごみピットの窓 pitmado、監視モニター monitor3、作業日報 nippo、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6058");
  const wall = b.mat("#7a8078");
  const ceil = b.mat("#3a403a");
  b.room("kg", [0, 0, 4.5], 6, 9, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#12140e"), { locked: true, interactive: false });
  b.register("crane", b.box("crane", [1.0, 1.0, 0.8], [-2.0, 0.5, 3], b.mat("#c0a020")));
  b.register("pitmado", b.box("pitmado", [3.0, 1.2, 0.1], [0, 1.6, 8.8], b.mat("#304028")));
  b.register("monitor3", b.box("monitor3", [0.6, 0.4, 0.1], [2.5, 1.4, 4], b.mat("#102010")));
  b.register("nippo", b.box("nippo", [0.4, 0.04, 0.3], [2.4, 0.95, 6], b.mat("#e0d8c0")));
  b.sign("kg-s", ["クレーン室", "ピット内　立入厳禁"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#d0a020", fg: "#201808" });
  b.lamp("kg", [0, 2.8, 2.6999999999999997], "#c8d8a0", 0.09, 6, true);
  b.lamp("kg", [0, 2.8, 6.3], "#c8d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyo9", [0.4, 0, 7.4], { ...fig, cloth: "#808070", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyo10", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
