import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** アパートの洗面所（x=-2〜2, z=0〜7）。三面鏡 mirror3, 洗濯機 sentaku, 歯ブラシ haburashi, 体重計 taiju, 浴室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0b8b8");
  const wall = b.mat("#c0c8c8");
  const ceil = b.mat("#808888");
  b.room("sm2", [0, 0, 3.5], 4, 7, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("mirror3", b.box("mirror3", [1.4, 1.2, 0.1], [0, 1.5, 6.9], b.mat("#c0d0d8")));
  b.register("sentaku", b.box("sentaku", [0.6, 0.9, 0.6], [-1.5, 0.45, 2], b.mat("#e0e0e0")));
  b.register("haburashi", b.box("haburashi", [0.1, 0.2, 0.1], [1.0, 1.0, 6.4], b.mat("#4080c0")));
  b.register("taiju", b.box("taiju", [0.5, 0.08, 0.5], [1.3, 0.04, 3], b.mat("#d8d8d8")));
  b.sign("sm2-s", ["洗面所", "三面鏡　（曇り　あり）"], [0.9, 0.45], [0, 2.3, 6.9], Math.PI, { bg: "#788080", fg: "#f0ffff" });
  b.lamp("sm2", [0, 2.1999999999999997, 2.1], "#f0ffff", 0.09, 6, true);
  b.lamp("sm2", [0, 2.1999999999999997, 4.8999999999999995], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sm2-hito", [0.0, 0, 5.6], { ...fig, cloth: "#0a0c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sm2-hito2", [0, 0, 6.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
