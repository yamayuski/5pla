import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 古い木造アパートの寝室＋廊下（x=-3〜3, z=0〜10）。天井の感知器 det-1〜4（赤いLED）。
 * 扉 exit-door（廊下側 z=0）、押入れ oshiire。人影 shade（押入れの前）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#b8b0a0");
  const ceil = b.mat("#d0ccc0");
  b.room("room", [0, 0, 5], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#7a6a54"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.4, 0.2, 2.0], [-1.6, 0.1, 6.5], b.mat("#c8c0d8")));
  b.box("oshiire", [2.4, 2.1, 0.8], [1.6, 1.05, 9.5], b.mat("#8a7a60"));
  for (let i = 0; i < 4; i++) {
    b.sign("det-" + (i + 1), ["●", ""], [0.3, 0.3], [-1.8 + i * 1.2, 2.45, 3 + (i % 2) * 3.5], 0, { bg: "#2a2a2a", fg: "#ff2020", glow: 1.0 });
  }
  b.sign("count", ["火災報知器 4個", "点検済"], [1.0, 0.4], [-2.95, 1.7, 3], -Math.PI / 2, { bg: "#f4f0e0", fg: "#222" });
  b.sign("count5", ["火災報知器 7個", "点検済"], [1.0, 0.4], [-2.95, 1.7, 3], -Math.PI / 2, { bg: "#f4f0e0", fg: "#222" });
  b.lamp("rm", [0, 2.3, 5], "#ffe8c0", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shade", [1.6, 0, 8.6], { ...fig, cloth: "#1c1c20", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
