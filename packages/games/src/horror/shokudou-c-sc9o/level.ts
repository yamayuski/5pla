import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工場の社員食堂（x=-3〜3, z=0〜11）。食券機 kenbaiki, 配膳口 haizen, 長机 nagazukue, 時計 tokei, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8a0");
  const wall = b.mat("#6a706a");
  const ceil = b.mat("#080a0a");
  b.room("sk", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000202"), { locked: true, interactive: false });
  b.register("kenbaiki", b.box("kenbaiki", [0.8, 1.5, 0.5], [-2.2, 0.75, 2.2], b.mat("#a04020")));
  b.register("haizen", b.box("haizen", [2.4, 1.0, 0.6], [1.0, 0.5, 4.4], b.mat("#808890")));
  b.register("nagazukue", b.box("nagazukue", [3.0, 0.7, 0.8], [-0.6, 0.35, 6.6], b.mat("#8a7a5a")));
  b.register("tokei", b.box("tokei", [0.6, 0.6, 0.1], [2.4, 2.2, 8.6], b.mat("#e8e8e0")));
  b.sign("sk-s", ["食堂", "本日の定食　あなた"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#080a0a", fg: "#e0f0e0" });
  b.lamp("sk", [0, 2.8, 3.3], "#e0f0e0", 0.09, 6, true);
  b.lamp("sk", [0, 2.8, 7.699999999999999], "#e0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 9.4], { ...fig, cloth: "#020202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
