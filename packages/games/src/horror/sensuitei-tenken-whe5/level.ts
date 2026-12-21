import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 潜水調査艇の船内（x=-2〜2, z=0〜9）。耐圧計 gauge、バルブ valve、のぞき窓 porthole、点検簿 logbook、出口ハッチ exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#788088");
  const ceil = b.mat("#586068");
  b.room("sub", [0, 0, 4.5], 4, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a3a40"), { locked: true, interactive: false });
  b.register("gauge", b.box("gauge", [0.5, 0.5, 0.1], [-1.9, 1.5, 3], b.mat("#e8e8e0")));
  b.register("valve", b.cylinder("valve", 0.2, 0.3, [1.8, 1.2, 5], b.mat("#a03020")));
  b.register("porthole", b.cylinder("porthole", 0.4, 0.15, [0, 1.5, 8.9], b.mat("#103040")));
  b.register("logbook", b.box("logbook", [0.4, 0.05, 0.3], [-1.6, 0.9, 6.5], b.mat("#d8d0b8")));
  b.sign("depth", ["水深", "３４００ｍ"], [0.9, 0.4], [-1.98, 2.0, 5], Math.PI / 2, { bg: "#101810", fg: "#40ff60", glow: 0.7 });
  b.lamp("sub", [0, 2.2, 3], "#ff8040", 0.2, 6, true);
  b.lamp("sub", [0, 2.2, 7], "#ff9050", 0.18, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("diver", [0, 0, 8.2], { ...fig, cloth: "#102030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hull", [1.5, 0, 7.5], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
