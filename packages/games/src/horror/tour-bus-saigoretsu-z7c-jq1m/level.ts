import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜行バスの車内（x=-1.5〜1.5, z=0〜12）。座席 zaseki, カーテン curtain, 荷物棚 nimotsu, 運転席の鏡 mirror, 降車口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3050");
  const wall = b.mat("#3a4060");
  const ceil = b.mat("#10142a");
  b.room("tb", [0, 0, 6.0], 3, 12, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030308"), { locked: true, interactive: false });
  b.register("zaseki", b.box("zaseki", [2.4, 0.9, 0.6], [0, 0.45, 3], b.mat("#303870")));
  b.register("curtain", b.box("curtain", [0.1, 1.6, 1.0], [-1.4, 1.2, 5.5], b.mat("#401020")));
  b.register("nimotsu", b.box("nimotsu", [2.4, 0.3, 0.4], [0, 1.9, 8], b.mat("#404050")));
  b.register("mirror", b.box("mirror", [0.5, 0.3, 0.05], [0, 1.8, 0.5], b.mat("#a0a8b8")));
  b.sign("tb-s", ["車内", "次の停車　終点　（降車は　お一人様まで）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#202850", fg: "#b0c0ff" });
  b.lamp("tb", [0, 2.0, 3.5999999999999996], "#8090ff", 0.09, 6, true);
  b.lamp("tb", [0, 2.0, 8.399999999999999], "#8090ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tb-hito", [0.0, 0, 10.8], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
