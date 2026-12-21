import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 柔道場（x=-6〜6, z=0〜14）。畳敷き tatami、道場の神棚 kamidana（register）、稽古着の掛け kake（register）、
 * 雑巾バケツ bucket（register）、出口 exit-door。人影 judoka は畳の中央、senior は壁際。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a860");
  const wall = b.mat("#d0c8b0");
  const ceil = b.mat("#e0d8c0");
  b.room("dojo", [0, 0, 7], 12, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a3a"), { locked: true, interactive: false });
  b.register("kamidana", b.box("kamidana", [1.4, 0.5, 0.4], [0, 2.4, 13.8], b.mat("#6a4a2a")));
  b.register("kake", b.box("kake", [2.0, 1.4, 0.2], [-5.9, 1.2, 8], b.mat("#e8e0d0")));
  b.register("bucket", b.cylinder("bucket", 0.4, 0.3, [-1.5, 0.2, 2.5], b.mat("#2a6a9a")));
  b.sign("rule", ["道場訓", "礼に始まり 礼に終わる"], [1.6, 0.6], [0, 3.0, 13.94], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("tag", ["稽古　　木・土"], [1.0, 0.3], [5.95, 1.8, 6], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("dojo", [-3, 3.8, 4], "#fff4d8", 0.4, 10, true);
  b.lamp("dojo", [3, 3.8, 10], "#fff4d8", 0.4, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("judoka", [0, 0, 8], { ...fig, cloth: "#f0f0f0" }, false).rotation.y = Math.PI;
  b.figure("senior", [5.2, 0, 11], { ...fig, cloth: "#1a1a1a", height: 1.15 }, false).rotation.y = -Math.PI / 2;
  return {};
};
