import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ジョギングコース（x=-4〜4, z=0〜32 の細長い園路）。距離標 km-1〜3（sign）、ベンチ bench、給水機 fountain（register）、
 * 出口の車止めゲート exit-door。人影 runner は前方の暗がり、follower は背後の街灯の下。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a44");
  const wall = b.mat("#1e2a1e");
  const ceil = b.mat("#0a0e12");
  b.room("course", [0, 0, 16], 8, 32, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a6a6a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.sign("km-" + (i + 1), [(i + 1) + " km", "あと " + (3 - i) + " km"], [0.7, 0.5], [i % 2 === 0 ? -3.95 : 3.95, 1.4, 8 + i * 8], i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2, { bg: "#1a4a8a", fg: "#fff" });
  }
  b.box("bench", [1.6, 0.45, 0.5], [3.2, 0.23, 12], b.mat("#6a5a3a"));
  b.register("fountain", b.cylinder("fountain", 1.0, 0.25, [-3.2, 0.5, 20], b.mat("#8a8a8e")));
  b.lamp("course", [0, 3.8, 6], "#ffe0a0", 0.5, 9, true);
  b.lamp("course", [0, 3.8, 15], "#ffe0a0", 0.45, 9, true);
  b.lamp("course", [0, 3.8, 24], "#ffe0a0", 0.4, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("runner", [0, 0, 26], { ...fig, cloth: "#c82a2a" }, false).rotation.y = 0;
  b.figure("follower", [0, 0, 4], { ...fig, cloth: "#202028", height: 1.1 }, false).rotation.y = 0;
  return {};
};
