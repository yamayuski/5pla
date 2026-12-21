import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 峠の自販機前（x=-3〜3, z=0〜13）。自販機 jihanki, ベンチ bench, ゴミ箱 gomi, 路肩の標識 hyoushiki, 車への道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303a30");
  const wall = b.mat("#3a4438");
  const ceil = b.mat("#101810");
  b.room("jd", [0, 0, 6.5], 6, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("jihanki", b.box("jihanki", [1.0, 1.8, 0.8], [-1.5, 0.9, 3.5], b.mat("#2060c0")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [2.0, 0.25, 6], b.mat("#907040")));
  b.register("gomi", b.box("gomi", [0.5, 0.8, 0.5], [-2.2, 0.4, 8.5], b.mat("#404040")));
  b.register("hyoushiki", b.box("hyoushiki", [0.1, 2.0, 0.1], [2.4, 1.0, 11], b.mat("#c0c0c0")));
  b.sign("jd-s", ["峠", "この先　急カーブ　（夜間　対向車に注意）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#c0a010", fg: "#101000" });
  b.lamp("jd", [0, 3.8, 3.9], "#c8f0ff", 0.09, 6, true);
  b.lamp("jd", [0, 3.8, 9.1], "#c8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jd-hito", [0.0, 0, 11.6], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jd-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
