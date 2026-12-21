import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 手掘りの隧道（x=-2〜2, z=0〜14）。壁の掘り跡 horiato, 古い標識 hyoshiki, 落石 rakuseki, 作業灯 sagyoto, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a44");
  const wall = b.mat("#5a5a54");
  const ceil = b.mat("#2a2a26");
  b.room("zd", [0, 0, 7.0], 4, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020203"), { locked: true, interactive: false });
  b.register("horiato", b.box("horiato", [0.4, 1.0, 0.1], [-1.9, 1.2, 3], b.mat("#383830")));
  b.register("hyoshiki", b.box("hyoshiki", [0.6, 0.5, 0.05], [1.9, 1.5, 5.5], b.mat("#a0a090")));
  b.register("rakuseki", b.box("rakuseki", [1.0, 0.6, 0.8], [-1.2, 0.3, 8], b.mat("#505048")));
  b.register("sagyoto", b.box("sagyoto", [0.3, 0.3, 0.3], [1.7, 0.15, 10], b.mat("#c0a040")));
  b.sign("zd-s", ["隧道", "通行止め　（昭和三十一年　崩落事故）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2c2c28", fg: "#e0e8f0" });
  b.lamp("zd", [0, 2.5999999999999996, 4.2], "#b0c8d0", 0.09, 6, true);
  b.lamp("zd", [0, 2.5999999999999996, 9.799999999999999], "#b0c8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zd-hito", [0.0, 0, 11.4], { ...fig, cloth: "#060608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zd-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
