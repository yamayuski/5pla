import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 洋館の地下ワインセラー（x=-2.5〜2.5, z=0〜14）。ワイン棚 tana, 樽 taru, 検品台 kenpin, 抜栓具 nuki, 階段室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706050");
  const wall = b.mat("#403020");
  const ceil = b.mat("#080404");
  b.room("sy", [0, 0, 7.0], 5, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010000"), { locked: true, interactive: false });
  b.register("tana", b.box("tana", [1.6, 1.8, 0.6], [-1.8, 0.9, 3.0], b.mat("#503020")));
  b.register("taru", b.box("taru", [1.0, 1.0, 1.0], [1.8, 0.5, 5.6], b.mat("#704020")));
  b.register("kenpin", b.box("kenpin", [1.4, 0.8, 0.8], [-1.6, 0.4, 8.4], b.mat("#604030")));
  b.register("nuki", b.box("nuki", [0.3, 0.3, 0.3], [1.8, 0.9, 10.2], b.mat("#a0a0a0")));
  b.sign("sy-s", ["地下セラー", "棚卸し　中　一　本　不足　栓　を　抜く　な"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#080404", fg: "#ff9060" });
  b.lamp("sy", [0, 2.5999999999999996, 4.2], "#ff9060", 0.09, 6, true);
  b.lamp("sy", [0, 2.5999999999999996, 9.799999999999999], "#ff9060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sy-hito", [0.0, 0, 12.4], { ...fig, cloth: "#010000", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sy-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
