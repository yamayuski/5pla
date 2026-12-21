import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 警察署の留置場の廊下（x=-2〜2, z=0〜14）。巡回表 junkai、房の扉 bou、鍵箱 kagibako、モニター monitor、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3c3c");
  const wall = b.mat("#68706c");
  const ceil = b.mat("#484c4c");
  b.room("ry", [0, 0, 7.0], 4, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#282c2c"), { locked: true, interactive: false });
  b.register("junkai", b.box("junkai", [0.6, 0.45, 0.05], [-1.95, 1.4, 3], b.mat("#e0e0d0")));
  b.register("bou", b.box("bou", [0.1, 2.0, 1.0], [1.95, 1.0, 6], b.mat("#404848")));
  b.register("kagibako", b.box("kagibako", [0.6, 0.8, 0.3], [-1.85, 1.3, 9], b.mat("#586060")));
  b.register("monitor", b.box("monitor", [0.8, 0.5, 0.2], [0, 1.9, 13.8], b.mat("#101414")));
  b.sign("ry-s", ["留置施設", "巡回　三十分ごと"], [0.8, 0.4], [-1.95, 2.3, 7], -Math.PI / 2, { bg: "#101414", fg: "#d8e8d8" });
  b.lamp("ry", [0, 2.6, 4], "#e0f0e8", 0.2, 7, true);
  b.lamp("ry", [0, 2.6, 10], "#d8e8e0", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shuukan", [1.4, 0, 9], { ...fig, cloth: "#303438", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("keisatsu", [0, 0, 13.0], { ...fig, cloth: "#202830", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
