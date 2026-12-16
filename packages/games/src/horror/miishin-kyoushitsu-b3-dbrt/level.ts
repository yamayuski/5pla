import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の裁縫教室（x=-3〜3, z=0〜10）。ミシン mishin, 型紙 katagami, 布の山 nuno, 人台 jindai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706870");
  const wall = b.mat("#807880");
  const ceil = b.mat("#3a343a");
  b.room("ms", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("mishin", b.box("mishin", [0.8, 0.5, 0.6], [-1.6, 0.8, 3], b.mat("#303030")));
  b.register("katagami", b.box("katagami", [1.4, 0.05, 1.0], [1.6, 0.9, 4], b.mat("#d0c8a8")));
  b.register("nuno", b.box("nuno", [1.4, 0.8, 0.8], [-2.4, 0.4, 7], b.mat("#a04060")));
  b.register("jindai", b.box("jindai", [0.5, 1.6, 0.4], [2.4, 0.8, 8.5], b.mat("#c8b8a0")));
  b.sign("ms-s", ["裁縫教室", "針の　扱いに　注意　（夜間の　使用　禁止）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#504048", fg: "#fff0f4" });
  b.lamp("ms", [0, 2.4, 3.0], "#ffe8f0", 0.09, 6, true);
  b.lamp("ms", [0, 2.4, 7.0], "#ffe8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ms-hito", [0.0, 0, 8.6], { ...fig, cloth: "#08060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ms-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
