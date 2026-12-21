import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 用水路の水門小屋と堤（x=-2〜2, z=0〜12）。水門ハンドル handle, 水位計 suii, 雨合羽 kappa, 管理小屋の戸 koya, 農道の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5448");
  const wall = b.mat("#303a30");
  const ceil = b.mat("#06100a");
  b.room("kg2", [0, 0, 6.0], 4, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("handle", b.box("handle", [0.6, 0.6, 0.3], [-1.4, 1.0, 2.6], b.mat("#505858")));
  b.register("suii", b.box("suii", [0.2, 1.4, 0.1], [1.9, 1.0, 4.6], b.mat("#d0d0c0")));
  b.register("kappa", b.box("kappa", [0.4, 0.9, 0.3], [-1.7, 1.2, 6.4], b.mat("#c8a020")));
  b.register("koya", b.box("koya", [0.1, 2.0, 0.9], [1.9, 1.0, 8.4], b.mat("#6a5a40")));
  b.sign("kg2-s", ["水門", "水位警戒　夜間は　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#06100a", fg: "#b8e0c0" });
  b.lamp("kg2", [0, 3.1999999999999997, 3.5999999999999996], "#b8e0c0", 0.09, 6, true);
  b.lamp("kg2", [0, 3.1999999999999997, 8.399999999999999], "#b8e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kg2-hito", [0.0, 0, 10.6], { ...fig, cloth: "#020402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kg2-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
