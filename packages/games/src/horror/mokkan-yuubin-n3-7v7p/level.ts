import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郵便局の区分室（x=-6〜6, z=0〜18）。区分機 kubun, 郵便かご kago2, 宛先不明棚 fumei, 消印機 keshi, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a70");
  const wall = b.mat("#9a9a80");
  const ceil = b.mat("#3a3a28");
  b.room("yb", [0, 0, 9.0], 12, 18, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("kubun", b.box("kubun", [4.0, 1.4, 1.0], [0, 0.7, 6], b.mat("#607080")));
  b.register("kago2", b.box("kago2", [1.0, 0.8, 0.8], [-4, 0.4, 4], b.mat("#c0a050")));
  b.register("fumei", b.box("fumei", [0.4, 2.0, 2.0], [5.5, 1.0, 10], b.mat("#8a6a40")));
  b.register("keshi", b.box("keshi", [0.6, 0.8, 0.5], [-3, 0.4, 12], b.mat("#706860")));
  b.sign("yb-s", ["区分室", "宛先不明郵便　本日　三百通　（返送不可）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#802020", fg: "#fff8e8" });
  b.lamp("yb", [0, 3.8, 5.3999999999999995], "#f8f0c0", 0.09, 6, true);
  b.lamp("yb", [0, 3.8, 12.6], "#f8f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yb-hito", [0.0, 0, 16.4], { ...fig, cloth: "#07070a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yb-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
