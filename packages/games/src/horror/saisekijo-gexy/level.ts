import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 採石場の作業スペース（x=-6〜6, z=0〜18、屋外・岩壁囲い）。管理小屋 hut（register）、ダンプ dump、
 * 発破スイッチ switch（register）、カウント表示 timer、出口 gate。人影 worker-1/2、looming は岩壁の上。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const ground = b.mat("#7a766e");
  const wall = b.mat("#5a564e");
  b.room("quarry", [0, 0, 9], 12, 18, 3.6, { floor: ground, wall, ceiling: b.mat("#080a12") }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.6, [0, 1.2, 2.1], wall);
  b.door("gate", [-0.6, 0, 0], 1.2, 2.1, 0, b.mat("#7a7a30"), { locked: true, interactive: false });
  b.register("hut", b.box("hut", [3, 2.4, 2.4], [-3.5, 1.2, 6], b.mat("#8a8a7a")));
  b.box("dump", [2.4, 1.6, 4], [3.5, 0.8, 8], b.mat("#c8a020"));
  b.register("switch", b.box("switch", [0.4, 0.8, 0.3], [0, 0.4, 3], b.mat("#d82a2a")));
  b.sign("timer", ["発破まで　30", "全員退避"], [1.4, 0.5], [0, 2.4, 17.9], Math.PI, { bg: "#101010", fg: "#ff3a2a", glow: 0.9 });
  b.sign("rule", ["発破作業中　立入禁止", "サイレンが鳴ったら退避"], [1.4, 0.5], [-5.95, 1.8, 10], Math.PI / 2, { bg: "#d03030", fg: "#fff" });
  b.lamp("quarry", [-2, 3.4, 5], "#e8f0ff", 0.4, 12, true);
  b.lamp("quarry", [2, 3.4, 12], "#e8f0ff", 0.4, 12, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("worker-1", [-3.5, 0, 8.0], { ...fig, cloth: "#c8c8c0" }, false).rotation.y = Math.PI;
  b.figure("worker-2", [3.5, 0, 12], { ...fig, cloth: "#c88a30" }, false).rotation.y = Math.PI;
  b.figure("looming", [0, 0, 16.5], { ...fig, cloth: "#101010", height: 1.5 }, false).rotation.y = Math.PI;
  return {};
};
