import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の給食室（x=-3〜3, z=0〜10）。大鍋 nabe, 配膳台 haizen, 食缶 shokkan, 献立表 kondate, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0c8");
  const wall = b.mat("#d8e0d8");
  const ceil = b.mat("#7a8078");
  b.room("kk", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030403"), { locked: true, interactive: false });
  b.register("nabe", b.box("nabe", [1.0, 0.8, 1.0], [-2.0, 0.4, 3], b.mat("#a0a8a0")));
  b.register("haizen", b.box("haizen", [2.0, 0.9, 0.8], [1.5, 0.45, 5], b.mat("#c8c8c0")));
  b.register("shokkan", b.box("shokkan", [0.5, 0.6, 0.5], [-2.5, 0.3, 7.5], b.mat("#b0b8b0")));
  b.register("kondate", b.box("kondate", [0.8, 0.6, 0.05], [2.9, 1.6, 8], b.mat("#f0f0e0")));
  b.sign("kk-s", ["給食室", "本日の食数　三十五　（増減なし）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#305040", fg: "#f0fff0" });
  b.lamp("kk", [0, 2.8, 3.0], "#f0fff0", 0.09, 6, true);
  b.lamp("kk", [0, 2.8, 7.0], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
