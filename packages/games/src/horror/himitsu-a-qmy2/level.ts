import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空き地に残る板張りの秘密基地（x=-2〜2, z=0〜10）。合言葉の板 ita, 缶の宝箱 kan, 古い毛布 mofu, 覗き穴 ana, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6048");
  const wall = b.mat("#544a34");
  const ceil = b.mat("#2a2418");
  b.room("hm", [0, 0, 5.0], 4, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("ita", b.box("ita", [0.9, 0.5, 0.1], [-1.2, 1.3, 2.6], b.mat("#7a6a48")));
  b.register("kan", b.box("kan", [0.4, 0.3, 0.4], [1.3, 0.15, 4.5], b.mat("#a06030")));
  b.register("mofu", b.box("mofu", [1.0, 0.3, 0.8], [-1.2, 0.15, 6.5], b.mat("#6a4a4a")));
  b.register("ana", b.box("ana", [0.3, 0.3, 0.1], [1.0, 1.4, 8.8], b.mat("#101010")));
  b.sign("hm-s", ["基地", "合言葉を　言え　大人は入るな"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#4a3a28", fg: "#e8d8a0" });
  b.lamp("hm", [0, 2.1999999999999997, 3.0], "#e8d8a0", 0.09, 6, true);
  b.lamp("hm", [0, 2.1999999999999997, 7.0], "#e8d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hm-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hm-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
