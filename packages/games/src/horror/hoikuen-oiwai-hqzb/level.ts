import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病室（x=-2.5〜2.5, z=0〜10）。千羽鶴 tsuru、ベッド bed8、面会票 menkai、点滴スタンド tenteki2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0c8");
  const wall = b.mat("#e0e8e0");
  const ceil = b.mat("#b8c0b8");
  b.room("hn2", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#505850"), { locked: true, interactive: false });
  b.register("tsuru", b.cylinder("tsuru", 0.3, 1.4, [2.0, 1.4, 8], b.mat("#e8c8d0")));
  b.register("bed8", b.box("bed8", [1.0, 0.5, 2.0], [-1.4, 0.25, 5], b.mat("#e0e4e0")));
  b.register("menkai", b.box("menkai", [0.4, 0.04, 0.3], [0.8, 0.9, 3], b.mat("#f0ecd8")));
  b.register("tenteki2", b.cylinder("tenteki2", 0.04, 1.8, [-2.2, 0.9, 7.5], b.mat("#c0c0c0")));
  b.sign("hn2-s", ["306号室", "面会　十五分まで"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#e0f0e8", fg: "#206040" });
  b.lamp("hn2", [0, 2.4, 3], "#f0f4ec", 0.1, 5, true);
  b.lamp("hn2", [0, 2.4, 7], "#e8f0e8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja", [-1.4, 0, 6.2], { ...fig, cloth: "#d8d8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja2", [0, 0, 9.2], { ...fig, cloth: "#d0d0c8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
