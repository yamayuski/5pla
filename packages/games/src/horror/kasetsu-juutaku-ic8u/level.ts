import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 仮設住宅の一室（x=-3〜3, z=0〜12）。壁 kabe, ちゃぶ台 chabudai, 石油ストーブ stove3, 入居者名簿 meibo3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585850");
  const wall = b.mat("#706c60");
  const ceil = b.mat("#2c2a24");
  b.room("kj", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08080a"), { locked: true, interactive: false });
  b.register("kabe", b.box("kabe", [1.0, 1.6, 0.1], [-2.6, 0.8, 3], b.mat("#807868")));
  b.register("chabudai", b.box("chabudai", [1.2, 0.4, 1.0], [1.6, 0.2, 5], b.mat("#604830")));
  b.register("stove3", b.box("stove3", [0.5, 0.8, 0.5], [-2.4, 0.4, 8], b.mat("#505050")));
  b.register("meibo3", b.box("meibo3", [0.4, 0.05, 0.3], [2.5, 0.95, 9.5], b.mat("#d8d0b8")));
  b.sign("kj-s", ["仮設住宅", "入居者　一世帯"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#505048", fg: "#fff8e0" });
  b.lamp("kj", [0, 2.3, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("kj", [0, 2.3, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tonari-hito", [-1.5, 0, 9.6], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tonari-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
