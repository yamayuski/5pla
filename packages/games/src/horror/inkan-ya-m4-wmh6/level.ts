import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 印章店の工房（x=-2〜2, z=0〜10）。彫刻台 horidai, 印材の棚 inzai, 朱肉 shuniku, 見本帳 mihon, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#907c60");
  const wall = b.mat("#a08c70");
  const ceil = b.mat("#403020");
  b.room("in", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("horidai", b.box("horidai", [1.2, 0.9, 0.7], [-1.2, 0.45, 3], b.mat("#604020")));
  b.register("inzai", b.box("inzai", [0.4, 1.6, 1.4], [1.7, 0.8, 5], b.mat("#705838")));
  b.register("shuniku", b.box("shuniku", [0.4, 0.15, 0.4], [-1.5, 0.9, 7], b.mat("#c02020")));
  b.register("mihon", b.box("mihon", [0.9, 0.1, 0.6], [1.5, 0.9, 8.2], b.mat("#e0d8c0")));
  b.sign("in-s", ["工房", "印影は　持ち主の　魂"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#503820", fg: "#fff0c8" });
  b.lamp("in", [0, 2.4, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("in", [0, 2.4, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("in-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("in-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
