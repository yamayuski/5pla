import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃車解体ヤードと事務所（x=-3〜3, z=0〜13）。廃車の山 haisha, クレーン crane, 部品棚 buhin, 事務所の窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a48");
  const wall = b.mat("#6a6a68");
  const ceil = b.mat("#2a2a28");
  b.room("hz", [0, 0, 6.5], 7, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080808"), { locked: true, interactive: false });
  b.register("haisha", b.box("haisha", [1.8, 1.6, 3.6], [-2.2, 0.8, 5], b.mat("#6a3a30")));
  b.register("crane", b.box("crane", [0.5, 3.0, 0.5], [2.8, 1.5, 4], b.mat("#c0a030")));
  b.register("buhin", b.box("buhin", [0.8, 1.4, 1.4], [2.6, 0.7, 8], b.mat("#5a5a5a")));
  b.register("mado", b.box("mado", [1.0, 0.8, 0.1], [-1.0, 1.4, 12.8], b.mat("#8aa0b0")));
  b.sign("hz-s", ["解体ヤード", "立入禁止　夜間警備中"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#b03020", fg: "#ffffff" });
  b.lamp("hz", [0, 3.4, 3.9], "#e0e8f0", 0.09, 6, true);
  b.lamp("hz", [0, 3.4, 9.1], "#e0e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenshu5", [1.6, 0, 10.4], { ...fig, cloth: "#2a2a30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenshu6", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
