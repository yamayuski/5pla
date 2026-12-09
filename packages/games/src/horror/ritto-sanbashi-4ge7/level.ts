import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 桟橋と待合小屋（x=-4〜4, z=0〜22）。時刻表示 board（register）、待合ベンチ bench、係留杭 post-0〜3、
 * 水面 sea（isPickable=false）、桟橋の端 end、出口 exit-door（入口の簡易戸）。人影 climber は桟橋の縁、waiter は小屋の前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a44");
  const wall = b.mat("#1a2024");
  const ceil = b.mat("#06080e");
  b.room("pier", [0, 0, 11], 8, 22, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a5a5a"), { locked: true, interactive: false });
  b.register("board", b.box("board", [1.6, 0.8, 0.12], [-3.85, 1.9, 5], b.mat("#101014")));
  b.sign("board-text", ["最終便", "到着 22:40　定刻"], [1.5, 0.7], [-3.76, 1.9, 5], Math.PI / 2, { bg: "#101014", fg: "#ffc83c", glow: 0.9 });
  b.box("bench", [0.5, 0.45, 2.0], [-3.2, 0.23, 9], b.mat("#6a5a3a"));
  for (let i = 0; i < 4; i++) {
    b.box("post-" + i, [0.3, 0.8, 0.3], [i % 2 === 0 ? -3.5 : 3.5, 0.4, 7 + i * 4], b.mat("#3a2a1a"));
  }
  const sea = b.box("sea", [8, 0.05, 6], [0, -0.02, 19], b.mat("#0a1a28"));
  sea.isPickable = false;
  b.register("bell", b.cylinder("bell", 0.5, 0.3, [3.6, 1.2, 14], b.mat("#c8a020")));
  b.sign("rule", ["最終便　のりば", "運休の際は 連絡なし"], [1.4, 0.5], [3.95, 1.8, 5], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("pier", [0, 3.8, 6], "#ffe0a0", 0.4, 9, true);
  b.lamp("pier", [0, 3.8, 14], "#c0e0ff", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("climber", [0, 0, 19.6], { ...fig, skin: "#a8b0b0", cloth: "#10202a" }, false).rotation.y = Math.PI;
  b.figure("waiter", [2.6, 0, 11], { ...fig, cloth: "#4a4a40" }, false).rotation.y = -Math.PI / 2;
  return {};
};
