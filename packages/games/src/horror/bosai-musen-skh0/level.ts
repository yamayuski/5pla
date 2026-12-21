import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 町役場の放送室（x=-4〜4, z=0〜10）。放送卓 desk（register）、マイク mic（register）、原稿 script-board（register）、
 * 窓の外のスピーカー塔 tower、出口 exit-door。人影 reader は卓の向こうのガラスの内側、caller は入口側の暗がり。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a78");
  const wall = b.mat("#cfd2c8");
  const ceil = b.mat("#e0e2da");
  b.room("hoso", [0, 0, 5.0], 8, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a4a"), { locked: true, interactive: false });
  b.register("desk", b.box("desk", [2.4, 0.8, 0.9], [0, 0.4, 8], b.mat("#6a6a68")));
  b.register("mic", b.cylinder("mic", 0.07, 0.3, [0, 0.95, 8], b.mat("#202022")));
  b.register("script-board", b.box("script-board", [0.7, 0.9, 0.05], [-3.9, 1.3, 6], b.mat("#e8e4d0")));
  b.sign("schedule", ["定時放送", "17:00　夕焼け小焼け"], [1.2, 0.5], [3.95, 1.7, 5], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.box("glass-frame", [8, 2.2, 0.1], [0, 1.4, 9.2], b.mat("#3a3a3a"));
  b.register("tower", b.cylinder("tower", 0.25, 5, [-6, 2.5, 5], b.mat("#8a8a8a")));
  b.lamp("hoso", [0, 2.5, 3], "#f0f4e8", 0.3, 8, true);
  b.lamp("hoso", [0, 2.5, 8], "#e8f0e0", 0.25, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("reader", [0, 0, 9.7], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("caller", [-2.5, 0, 2.2], { ...fig, cloth: "#101010", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
