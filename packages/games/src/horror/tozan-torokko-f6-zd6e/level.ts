import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃鉱山の坑道（x=-2.5〜2.5, z=0〜18の細い坑道）。トロッコ torokko, ツルハシ tsuruhashi, 安全灯 andon, 掘削跡 hori, 出口の坑口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a463e");
  const wall = b.mat("#5a564e");
  const ceil = b.mat("#2a2620");
  b.room("tk", [0, 0, 9.0], 5, 18, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("torokko", b.box("torokko", [1.0, 0.7, 1.4], [0, 0.45, 4], b.mat("#6a5a48")));
  b.register("tsuruhashi", b.box("tsuruhashi", [0.1, 1.0, 0.1], [-2.2, 0.5, 7], b.mat("#6a6a6a")));
  b.register("andon", b.box("andon", [0.2, 0.3, 0.2], [2.2, 1.6, 10], b.mat("#c8a040")));
  b.register("hori", b.box("hori", [1.2, 1.4, 0.4], [-2.0, 0.7, 13], b.mat("#2a2822")));
  b.sign("tk-s", ["坑道", "立入注意　（崩落の危険）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#3a362e", fg: "#e0d8b8" });
  b.lamp("tk", [0, 2.8, 5.3999999999999995], "#e0d8b8", 0.09, 6, true);
  b.lamp("tk", [0, 2.8, 12.6], "#e0d8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 16.2], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
