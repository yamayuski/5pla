import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * バスターミナル（x=-6〜6, z=0〜16）。乗り場の標識 bay-1〜3（register、ポール）、電光掲示 board、
 * 待合ベンチ bench、出口の自動ドア exit-door。人影 queue は乗り場の列、driver は奥の回送バス前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a78");
  const wall = b.mat("#c8ccd0");
  const ceil = b.mat("#d8dce0");
  b.room("term", [0, 0, 8], 12, 16, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.6, [0, 1.2, 2.1], wall);
  b.door("exit-door", [-0.6, 0, 0], 1.2, 2.1, 0, b.mat("#5a6a7a"), { locked: true, interactive: false });
  for (let i = 0; i < 3; i++) {
    const x = -4 + i * 4;
    b.register("bay-" + (i + 1), b.cylinder("bay-" + (i + 1), 2.4, 0.15, [x, 1.2, 8], b.mat("#4a5a8a")));
    b.sign("dest-" + (i + 1), [(i + 1) + "番のりば", ["○○駅前", "△△方面", ""][i] ?? ""], [0.8, 0.4], [x, 2.2, 7.85], Math.PI, { bg: "#101010", fg: "#ffc83c", glow: 0.8 });
  }
  b.box("bench", [3, 0.45, 0.6], [4, 0.23, 3.5], b.mat("#6a5a4a"));
  b.sign("board", ["最終便　発車済み", "次の便　未定"], [1.6, 0.6], [0, 2.8, 15.9], Math.PI, { bg: "#101010", fg: "#ff9a3c", glow: 0.9 });
  b.sign("rule", ["夜間の待合は二十四時まで"], [1.2, 0.3], [-5.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("term", [-3, 3.4, 5], "#f0f4ff", 0.5, 11, true);
  b.lamp("term", [3, 3.4, 11], "#f0f4ff", 0.5, 11, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("queue", [-4, 0, 5.8], { ...fig, cloth: "#404048" }, false).rotation.y = 0;
  b.figure("driver", [4, 0, 14], { ...fig, cloth: "#1a2a4a", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
