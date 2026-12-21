import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 林道（x=-4〜4, z=0〜26）。ゲート gate（register）、南京錠 lock-a/b（register）、案内看板 board（sign）、
 * 道路脇の切り株 stump-0〜3、出口 exit-door。人影 driver は奥の車の傍、watcher は木立。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4034");
  const wall = b.mat("#1a2418");
  const ceil = b.mat("#080c10");
  b.room("rindo", [0, 0, 13], 8, 26, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a5a5a"), { locked: true, interactive: false });
  b.register("gate", b.box("gate", [4, 1.2, 0.1], [0, 0.6, 10], b.mat("#c8c8c8")));
  b.register("lock-a", b.box("lock-a", [0.15, 0.2, 0.1], [-1.0, 1.0, 9.9], b.mat("#c8a020")));
  b.register("lock-b", b.box("lock-b", [0.15, 0.2, 0.1], [1.0, 1.0, 9.9], b.mat("#c8a020")));
  for (let i = 0; i < 4; i++) {
    b.box("stump-" + i, [0.6, 0.5, 0.6], [i % 2 === 0 ? -3.2 : 3.2, 0.25, 4 + i * 3], b.mat("#5a4a30"));
  }
  b.sign("board", ["この先 林道", "夜間通行止め"], [1.4, 0.5], [-3.95, 1.8, 5], Math.PI / 2, { bg: "#e8c020", fg: "#111" });
  b.box("car", [1.6, 1.2, 3.0], [0, 0.6, 20], b.mat("#2a2a30"));
  b.sign("tail", ["●　●"], [1.2, 0.2], [0, 0.9, 18.45], Math.PI, { bg: "#c01010", fg: "#c01010", glow: 1.0 });
  b.lamp("rindo", [0, 4.2, 5], "#ffb060", 0.4, 9, true);
  b.lamp("rindo", [0, 4.2, 14], "#ff4040", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("driver", [1.4, 0, 20], { ...fig, cloth: "#1a1a1a" }, false).rotation.y = Math.PI;
  b.figure("watcher", [-3.4, 0, 14], { ...fig, cloth: "#14181a", height: 1.15 }, false).rotation.y = Math.PI / 2;
  return {};
};
