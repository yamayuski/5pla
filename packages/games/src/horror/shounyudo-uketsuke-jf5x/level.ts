import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鍾乳洞の受付小屋（x=-2.5〜2.5, z=0〜10）。入洞カウンター counter2、チケット箱 ticketbox、洞内マイク dounai、洞口の鉄扉 tetsutobira、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505850");
  const wall = b.mat("#687068");
  const ceil = b.mat("#404840");
  b.room("sj", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181c18"), { locked: true, interactive: false });
  b.register("counter2", b.box("counter2", [0.5, 0.4, 0.3], [-2.2, 1.0, 4], b.mat("#a0a098")));
  b.register("ticketbox", b.box("ticketbox", [0.6, 0.4, 0.4], [1.8, 0.9, 3.5], b.mat("#785030")));
  b.register("dounai", b.box("dounai", [0.3, 0.25, 0.2], [2.3, 1.2, 6.5], b.mat("#303030")));
  b.register("tetsutobira", b.box("tetsutobira", [1.8, 2.1, 0.1], [0, 1.05, 9.8], b.mat("#383838")));
  b.sign("sj-s", ["鍾乳洞　入洞口", "所要　四十分"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#204858", fg: "#d0f0f0" });
  b.lamp("sj", [0, 2.3, 3], "#d0e0d0", 0.1, 5, true);
  b.lamp("sj", [0, 2.3, 7], "#c8d8c8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanko", [1.6, 0, 8.4], { ...fig, cloth: "#302c28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanko2", [0, 0, 9.4], { ...fig, cloth: "#0c0c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
