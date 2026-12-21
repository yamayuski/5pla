import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 変電所の屋内開閉所（x=-4〜4, z=0〜13）。変圧器 transformer、ブレーカー breaker、制御盤 panel、巡視簿 clipboard、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404240");
  const wall = b.mat("#606660");
  const ceil = b.mat("#303230");
  b.room("sub", [0, 0, 6.5], 8, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#605020"), { locked: true, interactive: false });
  b.register("transformer", b.box("transformer", [2.0, 2.0, 1.6], [-2.5, 1.0, 4], b.mat("#586058")));
  b.register("breaker", b.box("breaker", [0.6, 1.8, 0.6], [3.2, 0.9, 6], b.mat("#a8a8a0")));
  b.register("panel", b.box("panel", [1.4, 1.2, 0.2], [0, 1.2, 9], b.mat("#384048")));
  b.register("clipboard", b.box("clipboard", [0.3, 0.05, 0.4], [-3.4, 1.0, 11], b.mat("#d8d0b0")));
  b.sign("hv", ["高圧", "接近禁止"], [0.9, 0.4], [3.95, 2.2, 10], -Math.PI / 2, { bg: "#c8a010", fg: "#101010" });
  b.lamp("sub", [0, 3.5, 4], "#f0f0c0", 0.25, 9, true);
  b.lamp("sub", [0, 3.5, 10], "#e0e0b0", 0.2, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fence", [-3.5, 0, 9], { ...fig, cloth: "#404030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shock", [0, 0, 12.2], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
