import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 森のキャビン（x=-3〜3, z=0〜12）。二段ベッド bed, 点呼表 tenko, 懐中電灯 flash, 子供たちの靴 kutsu2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4030");
  const wall = b.mat("#605440");
  const ceil = b.mat("#241c10");
  b.room("rg", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [2.4, 1.2, 1.0], [-1.8, 0.6, 3.5], b.mat("#807050")));
  b.register("tenko", b.box("tenko", [0.4, 0.05, 0.3], [2.5, 0.95, 5], b.mat("#d8d0b0")));
  b.register("flash", b.box("flash", [0.2, 0.2, 0.2], [-2.5, 0.95, 8], b.mat("#e0c040")));
  b.register("kutsu2", b.box("kutsu2", [1.2, 0.12, 0.4], [2.3, 0.06, 9.5], b.mat("#403830")));
  b.sign("rg-s", ["キャビン", "林間学校　消灯　二十一時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403828", fg: "#fff0d0" });
  b.lamp("rg", [0, 2.3, 3.5999999999999996], "#ffd890", 0.09, 6, true);
  b.lamp("rg", [0, 2.3, 8.399999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rin-kodomo", [-1.6, 0, 9.6], { ...fig, cloth: "#c0b8a8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rin-kodomo2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
