import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜のアーケード商店街（x=-3〜3, z=0〜16）。拍子木 hyoushigi、シャッター shutterA、街灯 gaitou、掲示板 keijiA、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a44");
  const wall = b.mat("#54545e");
  const ceil = b.mat("#202028");
  b.room("st", [0, 0, 8.0], 6, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08080c"), { locked: true, interactive: false });
  b.register("hyoushigi", b.box("hyoushigi", [0.2, 0.1, 0.1], [-2.4, 1.0, 3], b.mat("#a08040")));
  b.register("shutterA", b.box("shutterA", [2.0, 2.4, 0.1], [2.0, 1.2, 6], b.mat("#808890")));
  b.register("gaitou", b.box("gaitou", [0.2, 3.0, 0.2], [-2.6, 1.5, 9], b.mat("#303038")));
  b.register("keijiA", b.box("keijiA", [0.9, 0.6, 0.05], [2.9, 1.6, 12], b.mat("#d0c8a0")));
  b.sign("st-s", ["商店街", "夜回り　実施中"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#606070", fg: "#ffffff" });
  b.lamp("st", [0, 3.8, 4.8], "#ffd098", 0.09, 6, true);
  b.lamp("st", [0, 3.8, 11.2], "#ffd098", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaimono", [1.0, 0, 13.4], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaimono2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
