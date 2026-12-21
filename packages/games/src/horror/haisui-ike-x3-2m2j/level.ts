import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 配水池の地下巡視通路（x=-2〜2, z=0〜13）。バルブ室 valve, 流量計 meter, 階段の踊り場 landing, 排水ピット pit, 地上への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586060");
  const wall = b.mat("#687070");
  const ceil = b.mat("#283030");
  b.room("hi", [0, 0, 6.5], 4, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("valve", b.box("valve", [0.8, 1.0, 0.8], [-1.3, 0.5, 3], b.mat("#385060")));
  b.register("meter", b.box("meter", [0.3, 0.9, 0.3], [1.7, 1.3, 5], b.mat("#c0c8c0")));
  b.register("landing", b.box("landing", [1.4, 0.2, 1.4], [-1.2, 0.1, 8], b.mat("#485050")));
  b.register("pit", b.box("pit", [1.2, 0.05, 1.2], [1.2, 0.03, 10], b.mat("#101820")));
  b.sign("hi-s", ["配水池", "巡視は　必ず　二名で"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#203038", fg: "#b8e0e8" });
  b.lamp("hi", [0, 2.8, 3.9], "#a8d0d8", 0.09, 6, true);
  b.lamp("hi", [0, 2.8, 9.1], "#a8d0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hi-hito", [0.0, 0, 11.6], { ...fig, cloth: "#080a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hi-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
