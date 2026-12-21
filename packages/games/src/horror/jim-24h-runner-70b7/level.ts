import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 二十四時間営業のジム（x=-3〜3, z=0〜12）。ランニングマシン treadmill, 鏡 mirror, ダンベル dumbbell, 受付 uketsuke, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e68");
  const wall = b.mat("#6a6e78");
  const ceil = b.mat("#22242c");
  b.room("jm", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06060a"), { locked: true, interactive: false });
  b.register("treadmill", b.box("treadmill", [0.8, 1.2, 1.6], [-1.8, 0.6, 3.5], b.mat("#303438")));
  b.register("mirror", b.box("mirror", [2.0, 1.6, 0.05], [0.0, 1.2, 0.15], b.mat("#b0c0d0")));
  b.register("dumbbell", b.box("dumbbell", [0.6, 0.2, 0.2], [2.4, 0.1, 6], b.mat("#404040")));
  b.register("uketsuke", b.box("uketsuke", [1.4, 1.0, 0.5], [-2.2, 0.5, 9], b.mat("#505860")));
  b.sign("jm-s", ["ジム", "二十四時間営業　無人利用中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c303c", fg: "#f0f4ff" });
  b.lamp("jm", [0, 2.8, 3.5999999999999996], "#e0e8ff", 0.09, 6, true);
  b.lamp("jm", [0, 2.8, 8.399999999999999], "#e0e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gym-hito", [1.6, 0, 9.6], { ...fig, cloth: "#10121a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gym-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
