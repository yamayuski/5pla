import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農道沿いの無人販売所の小屋（x=-3〜3, z=0〜11）。料金箱 ryoukin, 野菜棚 yasai, 値札 nefuda, 傘立て kasa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a4a");
  const wall = b.mat("#6a7a56");
  const ceil = b.mat("#222a1c");
  b.room("my", [0, 0, 5.5], 6, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060804"), { locked: true, interactive: false });
  b.register("ryoukin", b.box("ryoukin", [0.4, 0.4, 0.3], [-2.4, 0.9, 3], b.mat("#808890")));
  b.register("yasai", b.box("yasai", [1.4, 0.8, 0.5], [1.8, 0.4, 5], b.mat("#a08858")));
  b.register("nefuda", b.box("nefuda", [0.4, 0.3, 0.03], [-2.9, 1.5, 7.5], b.mat("#f0f0d8")));
  b.register("kasa", b.box("kasa", [0.3, 0.7, 0.3], [2.5, 0.35, 9.2], b.mat("#404850")));
  b.sign("my-s", ["無人販売所", "野菜　各百円　お金は箱へ"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304028", fg: "#f8ffe0" });
  b.lamp("my", [0, 2.1999999999999997, 3.3], "#f0f8c0", 0.09, 6, true);
  b.lamp("my", [0, 2.1999999999999997, 7.699999999999999], "#f0f8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("musen-hito", [-1.6, 0, 8.8], { ...fig, cloth: "#0c140a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("musen-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
