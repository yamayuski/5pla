import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公園の噴水広場と管理倉庫（x=-3〜3, z=0〜13）。噴水池 pool, 排水口 haisui, デッキブラシ brush, ベンチ bench, 倉庫の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#788078");
  const wall = b.mat("#485048");
  const ceil = b.mat("#04080a");
  b.room("fs", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000203"), { locked: true, interactive: false });
  b.register("pool", b.box("pool", [2.0, 0.5, 2.0], [-1.6, 0.25, 3.6], b.mat("#506870")));
  b.register("haisui", b.box("haisui", [0.6, 0.1, 0.6], [1.8, 0.05, 5.4], b.mat("#202428")));
  b.register("brush", b.box("brush", [0.2, 1.4, 0.2], [-2.2, 0.7, 8.0], b.mat("#a08040")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [2.0, 0.25, 9.6], b.mat("#604830")));
  b.sign("fs-s", ["管理倉庫", "清掃　中　排水口　に　手　を　入れ　ない"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#04080a", fg: "#c0e0f0" });
  b.lamp("fs", [0, 2.8, 3.9], "#c0e0f0", 0.09, 6, true);
  b.lamp("fs", [0, 2.8, 9.1], "#c0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fs-hito", [0.0, 0, 11.4], { ...fig, cloth: "#000203", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fs-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
