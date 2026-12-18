import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中学校の家庭科室（x=-3〜3, z=0〜11）。ミシン mishin, 型紙 katagami, マネキン manekin, 裁ち台 tachi, 廊下の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7468");
  const wall = b.mat("#625a50");
  const ceil = b.mat("#2a2620");
  b.room("ms", [0, 0, 5.5], 6, 11, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("mishin", b.box("mishin", [0.7, 0.5, 0.4], [-1.8, 0.85, 3], b.mat("#4a4a50")));
  b.register("katagami", b.box("katagami", [0.9, 0.05, 0.7], [2.0, 0.9, 5], b.mat("#d8d0b0")));
  b.register("manekin", b.box("manekin", [0.4, 1.5, 0.4], [-2.2, 0.75, 7], b.mat("#b8a890")));
  b.register("tachi", b.box("tachi", [1.6, 0.9, 0.9], [1.4, 0.45, 9], b.mat("#8a6a40")));
  b.sign("ms-s", ["家庭科室", "針は　数えて　持ち出す"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a2620", fg: "#f0e8d0" });
  b.lamp("ms", [0, 2.8, 3.3], "#f0e8d0", 0.09, 6, true);
  b.lamp("ms", [0, 2.8, 7.699999999999999], "#f0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ms-hito", [0.0, 0, 9.6], { ...fig, cloth: "#060505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ms-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
