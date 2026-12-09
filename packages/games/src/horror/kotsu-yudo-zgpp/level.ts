import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 工事区間の仮設道路（x=-4〜4, z=0〜24）。仮設信号 signal（register）、バリケード bar-0〜3、工事灯 lamp、
 * 出口 exit-door（入口の簡易ゲート）。人影 car-ghost は対向の道路、worker は掘削穴の傍。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a3e");
  const wall = b.mat("#5a5a62");
  const ceil = b.mat("#1a1a22");
  b.room("works", [0, 0, 12], 8, 24, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#c8a020"), { locked: true, interactive: false });
  b.box("lane-line", [0.15, 0.02, 22], [0, 0.01, 12], b.mat("#e8c820"));
  for (let i = 0; i < 4; i++) {
    b.box("bar-" + i, [1.4, 0.9, 0.2], [i % 2 === 0 ? -2.4 : 2.4, 0.45, 5 + i * 4.5], b.mat("#e86020"));
  }
  b.box("hole", [3, 0.05, 4], [-1.5, 0.03, 15], b.mat("#0a0a0e")).isPickable = false;
  b.register("signal", b.box("signal", [0.3, 1.0, 0.3], [2.0, 0.5, 3], b.mat("#2a2a2a")));
  b.sign("signal-face", ["進め　赤", "止まれ　青"], [0.3, 0.4], [2.0, 1.2, 2.8], Math.PI, { bg: "#c82020", fg: "#fff", glow: 0.8 });
  b.sign("warn", ["この先 工事中", "片側交互通行"], [1.4, 0.5], [3.95, 1.8, 8], -Math.PI / 2, { bg: "#e8c020", fg: "#111" });
  b.lamp("works", [-2, 3.0, 6], "#ffb060", 0.5, 9, true);
  b.lamp("works", [2, 3.0, 14], "#ffb060", 0.45, 9, true);
  b.lamp("works", [0, 3.0, 21], "#ffb060", 0.4, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("car-ghost", [0, 0, 19], { ...fig, cloth: "#101014", height: 1.2 }, false).rotation.y = Math.PI;
  b.figure("worker", [-2.5, 0, 15], { ...fig, cloth: "#e8c020" }, false).rotation.y = Math.PI / 2;
  return {};
};
