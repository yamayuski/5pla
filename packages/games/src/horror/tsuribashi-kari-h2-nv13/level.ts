import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 補修中の吊り橋（x=-1.5〜1.5, z=0〜16）。工具箱 kogu, 資材の束 shizai, ワイヤー wire, 作業灯 touu, 対岸の小屋の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#7a6a58");
  const ceil = b.mat("#3a3428");
  b.room("tk", [0, 0, 8.0], 3, 16, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020302"), { locked: true, interactive: false });
  b.register("kogu", b.box("kogu", [0.6, 0.4, 0.4], [-1.0, 0.2, 3.5], b.mat("#c04020")));
  b.register("shizai", b.box("shizai", [0.8, 0.5, 1.0], [1.0, 0.25, 6.5], b.mat("#907040")));
  b.register("wire", b.box("wire", [0.1, 2.0, 0.1], [-1.4, 1.0, 10], b.mat("#808080")));
  b.register("touu", b.box("touu", [0.4, 1.2, 0.4], [1.0, 0.6, 13], b.mat("#e0c040")));
  b.sign("tk-s", ["吊り橋", "補修工事中　夜間通行止め　（作業員のみ）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#c0a020", fg: "#201800" });
  b.lamp("tk", [0, 3.4, 4.8], "#ffd8a0", 0.09, 6, true);
  b.lamp("tk", [0, 3.4, 11.2], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 14.6], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
