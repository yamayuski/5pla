import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 火の見の望楼（x=-2〜2, z=0〜8）。双眼鏡 sougan、無線 musen6、気象日誌 kishou、手回しサイレン siren3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a38");
  const wall = b.mat("#7a6850");
  const ceil = b.mat("#483a2a");
  b.room("sk", [0, 0, 4.0], 4, 8, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1610"), { locked: true, interactive: false });
  b.register("sougan", b.cylinder("sougan", 0.1, 0.35, [0, 1.2, 6], b.mat("#202020")));
  b.register("musen6", b.box("musen6", [0.4, 0.3, 0.2], [-1.8, 1.1, 4], b.mat("#304038")));
  b.register("kishou", b.box("kishou", [0.5, 0.05, 0.4], [1.5, 0.9, 3], b.mat("#e8e0c0")));
  b.register("siren3", b.box("siren3", [0.4, 0.4, 0.4], [1.7, 0.9, 5.5], b.mat("#a02020")));
  b.sign("sk-s", ["火の用心", "第三監視所"], [0.8, 0.4], [0, 2.1, 7.9], Math.PI, { bg: "#a02020", fg: "#ffe8d0" });
  b.lamp("sk", [0, 2.3, 3], "#e0b878", 0.1, 5, true);
  b.lamp("sk", [0, 2.3, 6], "#d8b070", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tourou", [1.4, 0, 6.6], { ...fig, cloth: "#302418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sanzoku", [0, 0, 7.2], { ...fig, cloth: "#100c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
