import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 花火大会後の河原（x=-4〜4, z=0〜18）。ゴミ袋 gomi, 筒 tsutsu, 屋台のテント yatai, ブルーシート sheet, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#504a38");
  const wall = b.mat("#202838");
  const ceil = b.mat("#080a14");
  b.room("hn", [0, 0, 9.0], 8, 18, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02020a"), { locked: true, interactive: false });
  b.register("gomi", b.box("gomi", [1.0, 0.8, 0.8], [-2.4, 0.4, 3], b.mat("#303038")));
  b.register("tsutsu", b.box("tsutsu", [0.3, 0.8, 0.3], [0.5, 0.4, 7], b.mat("#c04020")));
  b.register("yatai", b.box("yatai", [2.0, 2.0, 1.6], [3.0, 1.0, 9], b.mat("#c0c0c8")));
  b.register("sheet", b.box("sheet", [2.0, 0.05, 2.0], [-2.5, 0.03, 12], b.mat("#3060c0")));
  b.sign("hn-s", ["河原", "花火大会　終了　（お帰りは　右）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#202838", fg: "#ffd0a0" });
  b.lamp("hn", [0, 5.8, 5.3999999999999995], "#ff8040", 0.09, 6, true);
  b.lamp("hn", [0, 5.8, 12.6], "#ff8040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hn-hito", [0.0, 0, 15.0], { ...fig, cloth: "#0c0a10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hn-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
