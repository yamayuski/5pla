import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 遊戯室（x=-3.5〜3.5, z=0〜11）。積み木 tsumiki, 滑り台 suberidai, ピアノ piano, 出席表 shusseki, 玄関の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b098");
  const wall = b.mat("#d0c0a8");
  const ceil = b.mat("#706048");
  b.room("ty", [0, 0, 5.5], 7, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("tsumiki", b.box("tsumiki", [1.0, 1.2, 1.0], [-2.5, 0.6, 3.0], b.mat("#d04040")));
  b.register("suberidai", b.box("suberidai", [1.0, 1.2, 2.0], [2.8, 0.6, 4.5], b.mat("#4080c0")));
  b.register("piano", b.box("piano", [1.4, 1.2, 0.6], [-2.7, 0.6, 7.0], b.mat("#201810")));
  b.register("shusseki", b.box("shusseki", [1.0, 0.7, 0.05], [3.4, 1.6, 8.5], b.mat("#e0e0c0")));
  b.sign("ty-s", ["遊戯室", "おへやの　やくそく　みんな　なかよく"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#e08040", fg: "#ffffff" });
  b.lamp("ty", [0, 2.8, 3.3], "#fff0c8", 0.09, 6, true);
  b.lamp("ty", [0, 2.8, 7.699999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ty-hito", [0.0, 0, 9.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ty-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
