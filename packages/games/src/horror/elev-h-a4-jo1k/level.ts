import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ビルのエレベーターホールと機械室（x=-2〜2, z=0〜12）。階数表示 hyouji, 籠の扉 kago, 点検盤 tenken, 作業灯 sagyou, 非常階段扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707478");
  const wall = b.mat("#808488");
  const ceil = b.mat("#303438");
  b.room("ev", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("hyouji", b.box("hyouji", [0.6, 0.3, 0.1], [0.0, 2.5, 2], b.mat("#201010")));
  b.register("kago", b.box("kago", [1.4, 2.2, 0.2], [0.0, 1.1, 3.5], b.mat("#a0a4a8")));
  b.register("tenken", b.box("tenken", [0.5, 1.0, 0.3], [-1.8, 0.6, 7], b.mat("#606468")));
  b.register("sagyou", b.box("sagyou", [0.3, 0.5, 0.3], [1.7, 0.25, 9], b.mat("#d0a020")));
  b.sign("ev-s", ["EVホール", "点検中　乗らないでください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#601010", fg: "#f8f0e0" });
  b.lamp("ev", [0, 2.5999999999999996, 3.5999999999999996], "#e8ecf0", 0.09, 6, true);
  b.lamp("ev", [0, 2.5999999999999996, 8.399999999999999], "#e8ecf0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ev-hito", [0.0, 0, 10.4], { ...fig, cloth: "#040405", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ev-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
