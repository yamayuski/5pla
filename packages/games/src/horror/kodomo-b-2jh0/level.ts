import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 百貨店屋上の遊園地跡（x=-3〜3, z=0〜12）。回転木馬 mokuba, ベンチ bench, 券売所 ken, 乗り物コイン機 coin, 階段室 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a74");
  const wall = b.mat("#4a4a54");
  const ceil = b.mat("#10101c");
  b.room("ky", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000008"), { locked: true, interactive: false });
  b.register("mokuba", b.box("mokuba", [1.8, 1.2, 1.8], [-1.6, 0.6, 3.2], b.mat("#d89ab0")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [2.2, 0.25, 5.0], b.mat("#6a5a4a")));
  b.register("ken", b.box("ken", [0.9, 1.4, 0.7], [-2.2, 0.7, 7.4], b.mat("#b84a4a")));
  b.register("coin", b.box("coin", [0.6, 1.0, 0.5], [2.2, 0.5, 9.2], b.mat("#8a8a9a")));
  b.sign("ky-s", ["屋上", "営業時間　十七時まで　遊具は　お子様連れで"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#10101c", fg: "#ffd0a0" });
  b.lamp("ky", [0, 3.8, 3.5999999999999996], "#ffd0a0", 0.09, 6, true);
  b.lamp("ky", [0, 3.8, 8.399999999999999], "#ffd0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [0.0, 0, 10.6], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
