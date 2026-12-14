import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 場外馬券売り場のフロア（x=-4〜4, z=0〜13）。モニター monita, 発売窓口 madoguchi, 予想紙の棚 yosou, マークカード台 card, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8470");
  const wall = b.mat("#9a9480");
  const ceil = b.mat("#403c30");
  b.room("jb", [0, 0, 6.5], 8, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050503"), { locked: true, interactive: false });
  b.register("monita", b.box("monita", [2.0, 1.0, 0.1], [-3.9, 2.0, 3.5], b.mat("#101820")));
  b.register("madoguchi", b.box("madoguchi", [1.4, 1.0, 0.5], [3.4, 0.5, 5], b.mat("#605040")));
  b.register("yosou", b.box("yosou", [0.8, 1.6, 0.3], [-3.5, 0.8, 8], b.mat("#a09070")));
  b.register("card", b.box("card", [1.2, 0.9, 0.5], [0.2, 0.45, 10], b.mat("#707060")));
  b.sign("jb-s", ["馬券売り場", "本日の発売は　終了しました"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#503820", fg: "#ffe8b0" });
  b.lamp("jb", [0, 3.0, 3.9], "#ffe8a0", 0.09, 6, true);
  b.lamp("jb", [0, 3.0, 9.1], "#ffe8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jb-hito", [0.0, 0, 11.5], { ...fig, cloth: "#0c0a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jb-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
