import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 体育倉庫（x=-3〜3, z=0〜10）。ボール籠 cage（奥）、跳び箱 vault、マット mat、
 * ボール ball-1〜3（床を転がる想定の球体）、出口の引き戸 slide-door、人影 coach は跳び箱の陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a40");
  const wall = b.mat("#b4b0a0");
  const ceil = b.mat("#8a8678");
  b.room("store", [0, 0, 5], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("slide-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#7a8a7a"), { locked: true, interactive: false });
  b.register("cage", b.box("cage", [1.4, 1.1, 1.0], [0, 0.55, 9.2], b.mat("#6a6a70")));
  b.register("vault", b.box("vault", [1.2, 1.0, 0.8], [-2.0, 0.5, 6], b.mat("#8a5a30")));
  b.box("mat", [2.0, 0.2, 1.2], [1.8, 0.1, 4], b.mat("#2a4a8a"), { collide: false });
  for (let i = 0; i < 3; i++) {
    b.register("ball-" + (i + 1), b.cylinder("ball-" + (i + 1), 0.3, 0.3, [-0.6 + i * 0.6, 0.15, 8.2], b.mat("#d86a2a"), { collide: false, diameterTop: 0.2, tess: 10 }));
  }
  b.sign("count", ["ボール　九個", "数えて戻すこと"], [1.0, 0.4], [-2.95, 1.5, 3], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("roster", ["部活動記録", "最後の一人　帰宅せず"], [1.0, 0.4], [2.95, 1.5, 7], -Math.PI / 2, { bg: "#e8e4d0", fg: "#222" });
  b.lamp("store", [0, 2.4, 3], "#f4f8e0", 0.5, 8, true);
  b.lamp("store", [0, 2.4, 7], "#f4f8e0", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("coach", [-2.0, 0, 6.8], { ...fig, cloth: "#2a3a5a", height: 1.15 }, false).rotation.y = Math.PI / 2;
  return {};
};
