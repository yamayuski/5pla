import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い漬物蔵（x=-3〜3, z=0〜11）。大樽の列 taru、重石 omoshi、帳面 choumen、井戸 ido、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c3c28");
  const wall = b.mat("#6c5a40");
  const ceil = b.mat("#38281c");
  b.room("tg", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#140c04"), { locked: true, interactive: false });
  b.register("taru", b.box("taru", [1.4, 1.4, 1.4], [-2.0, 0.7, 4], b.mat("#7a5a30")));
  b.register("omoshi", b.box("omoshi", [0.6, 0.5, 0.6], [1.8, 0.25, 5], b.mat("#808078")));
  b.register("choumen", b.box("choumen", [0.5, 0.04, 0.4], [2.2, 0.95, 3], b.mat("#e0d4b0")));
  b.register("ido", b.box("ido", [1.0, 0.5, 1.0], [-2.0, 0.25, 8], b.mat("#505048")));
  b.sign("tg-s", ["漬物蔵", "塩加減　要注意"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a08040", fg: "#201000" });
  b.lamp("tg", [0, 3.0, 3.3], "#d8b070", 0.09, 6, true);
  b.lamp("tg", [0, 3.0, 7.699999999999999], "#d8b070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("obaa", [1.8, 0, 9.0], { ...fig, cloth: "#e0e0d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("obaa2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
