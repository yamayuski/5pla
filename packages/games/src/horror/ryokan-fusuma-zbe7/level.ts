import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の客室（x=-3〜3, z=0〜10）。布団 futon、座卓 zataku、襖 fusuma2、床の間の掛軸 kakejiku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8860");
  const wall = b.mat("#bca878");
  const ceil = b.mat("#6a5c3c");
  b.room("rf", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#241c10"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.0, 0.3, 2.0], [-1.8, 0.15, 6], b.mat("#e8e0d0")));
  b.register("zataku", b.box("zataku", [1.2, 0.4, 0.8], [1.5, 0.2, 3.5], b.mat("#604020")));
  b.register("fusuma2", b.box("fusuma2", [2.0, 2.0, 0.1], [2.0, 1.0, 9.6], b.mat("#d8d0b0")));
  b.register("kakejiku", b.box("kakejiku", [0.5, 1.2, 0.05], [-2.9, 1.5, 4], b.mat("#e0d8c0")));
  b.sign("rf-s", ["客室", "松の間"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#604020", fg: "#f0e8d0" });
  b.lamp("rf", [0, 2.4, 3.0], "#f0e0a8", 0.09, 6, true);
  b.lamp("rf", [0, 2.4, 7.0], "#f0e0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nakai", [1.0, 0, 8.2], { ...fig, cloth: "#a08060", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nakai2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
