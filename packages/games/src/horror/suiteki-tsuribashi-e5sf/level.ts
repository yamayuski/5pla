import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 谷の吊り橋の見張り小屋（x=-2〜2, z=0〜12）。点検簿 tenken4、渡り板 ita、ロープ rope3、懐中時計 tokei、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a48");
  const wall = b.mat("#6a7a68");
  const ceil = b.mat("#303c2e");
  b.room("st3", [0, 0, 6.0], 4, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#10160e"), { locked: true, interactive: false });
  b.register("tenken4", b.box("tenken4", [0.4, 0.04, 0.3], [-1.6, 1.0, 3], b.mat("#e0d8c0")));
  b.register("ita", b.box("ita", [1.0, 0.1, 2.0], [0, 0.05, 6], b.mat("#6a5030")));
  b.register("rope3", b.box("rope3", [0.08, 1.0, 3.0], [1.7, 0.8, 7], b.mat("#a09060")));
  b.register("tokei", b.box("tokei", [0.2, 0.2, 0.05], [-1.7, 1.3, 9], b.mat("#c0a040")));
  b.sign("st3-s", ["吊り橋", "通行は　一人ずつ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a08040", fg: "#201008" });
  b.lamp("st3", [0, 2.4, 3.5999999999999996], "#b0d8b0", 0.09, 6, true);
  b.lamp("st3", [0, 2.4, 8.399999999999999], "#b0d8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fujin", [0.2, 0, 10.2], { ...fig, cloth: "#d0d0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fujin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
