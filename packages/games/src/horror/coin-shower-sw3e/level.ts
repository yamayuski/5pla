import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * トラックステーションのシャワー室（x=-3〜3, z=0〜10）。個室 stall-1〜3（奥壁、扉 stall-door）、
 * コイン投入機 coin（register）、脱衣ベンチ bench、出口 exit-door。人影 silhouette は三番の曇りガラス、
 * driver は個室の前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9498");
  const wall = b.mat("#c8d0d0");
  const ceil = b.mat("#dce4e4");
  b.room("shower", [0, 0, 5], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#5a6a7a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.register("stall-" + (i + 1), b.box("stall-" + (i + 1), [1.4, 2.2, 0.1], [-1.8 + i * 1.8, 1.1, 8.8], b.mat("#aab8c0")));
    b.sign("tag-" + (i + 1), [(i + 1) + "番", i === 2 ? "使用中" : "空き"], [0.4, 0.3], [-1.8 + i * 1.8, 1.9, 8.7], Math.PI, { bg: i === 2 ? "#d02020" : "#20a040", fg: "#fff", glow: 0.5 });
  }
  b.register("coin", b.box("coin", [0.5, 0.7, 0.3], [-2.9, 1.2, 4], b.mat("#6a707a"), { collide: false }));
  b.box("bench", [2.0, 0.45, 0.5], [1.6, 0.23, 3], b.mat("#6a5a4a"));
  b.sign("price", ["コインシャワー　30分　四百円", "忘れ物にご注意"], [1.4, 0.5], [0, 2.0, 9.95], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("shower", [0, 2.4, 3], "#f0f8ff", 0.5, 8, true);
  b.lamp("shower", [0, 2.4, 7], "#f0f8ff", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("silhouette", [1.8, 0, 9.3], { ...fig, cloth: "#202830" }, false).rotation.y = Math.PI;
  b.figure("driver", [0, 0, 6.5], { ...fig, cloth: "#3a4a3a", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
