import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農家の納屋（x=-3.5〜3.5, z=0〜12）。脱穀機 dakkoku, 道具掛け dougu, 俵 tawara, 梯子 hashigo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#483c28");
  const wall = b.mat("#6c5c40");
  const ceil = b.mat("#503f2a");
  b.room("nn", [0, 0, 6.0], 7, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#241c10"), { locked: true, interactive: false });
  b.register("dakkoku", b.box("dakkoku", [1.2, 1.2, 1.6], [-2.6, 0.6, 5], b.mat("#5a4838")));
  b.register("dougu", b.box("dougu", [2.0, 1.4, 0.1], [2.0, 1.5, 3.2], b.mat("#6a5430")));
  b.register("tawara", b.cylinder("tawara", 0.5, 0.8, [2.8, 0.4, 7], b.mat("#c8b068")));
  b.register("hashigo", b.box("hashigo", [0.5, 2.8, 0.1], [0, 1.4, 11.9], b.mat("#8a6a40")));
  b.sign("nn-s", ["収穫祭　前日", "道具は　元の場所へ"], [0.9, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#e0d0a0", fg: "#483018" });
  b.lamp("nn", [0, 2.8, 4], "#f0d898", 0.14, 7, true);
  b.lamp("nn", [0, 2.8, 9], "#e8d090", 0.1, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hyakusho", [2.4, 0, 9], { ...fig, cloth: "#2c2418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kamaotoko", [0, 0, 10.8], { ...fig, cloth: "#100c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
