import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工場の社員食堂と厨房（x=-3〜3, z=0〜13）。配膳台 haizen, 食缶 shokkan, 食券機 kenbaiki, 盆返却口 bon, 食堂の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a098");
  const wall = b.mat("#686860");
  const ceil = b.mat("#08080a");
  b.room("sd", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("haizen", b.box("haizen", [2.0, 1.0, 0.8], [-1.8, 0.5, 3.0], b.mat("#a0a0a0")));
  b.register("shokkan", b.box("shokkan", [0.7, 0.5, 0.7], [1.8, 0.25, 5.2], b.mat("#c0c0c0")));
  b.register("kenbaiki", b.box("kenbaiki", [0.8, 1.6, 0.6], [-2.4, 0.8, 8.0], b.mat("#406080")));
  b.register("bon", b.box("bon", [1.0, 0.8, 0.8], [2.0, 0.4, 9.8], b.mat("#808078")));
  b.sign("sd-s", ["食堂", "本日　の　定食　は　あなた　の　分　も　あります"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#08080a", fg: "#fff0d0" });
  b.lamp("sd", [0, 2.8, 3.9], "#fff0d0", 0.09, 6, true);
  b.lamp("sd", [0, 2.8, 9.1], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sd-hito", [0.0, 0, 11.4], { ...fig, cloth: "#010102", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sd-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
