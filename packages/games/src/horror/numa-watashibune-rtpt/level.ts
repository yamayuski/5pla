import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 沼の渡し小屋（x=-3〜3, z=0〜12）。船着きの鐘 kane、時刻表 jikoku、桟橋の窓 sanbashi、櫂 kai、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c34");
  const wall = b.mat("#5c6458");
  const ceil = b.mat("#444c40");
  b.room("nm", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#20241c"), { locked: true, interactive: false });
  b.register("kane", b.cylinder("kane", 0.25, 0.4, [-2.5, 1.6, 4], b.mat("#a89050")));
  b.register("jikoku", b.box("jikoku", [0.7, 0.5, 0.05], [2.95, 1.5, 5], b.mat("#e0d8c0")));
  b.register("sanbashi", b.box("sanbashi", [0.05, 1.2, 2.0], [-2.95, 1.5, 8], b.mat("#304048")));
  b.register("kai", b.box("kai", [0.12, 0.12, 2.0], [2.5, 1.0, 9], b.mat("#6a5030")));
  b.sign("nm-s", ["最終便", "午後五時"], [0.8, 0.4], [0, 2.1, 11.9], Math.PI, { bg: "#101810", fg: "#d0e0c0" });
  b.lamp("nm", [0, 2.4, 4], "#d8e8d0", 0.12, 6, true);
  b.lamp("nm", [0, 2.4, 9], "#d0e0c8", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sendou", [2.0, 0, 7], { ...fig, cloth: "#282c28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("numahito", [0, 0, 11.0], { ...fig, cloth: "#304038", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
