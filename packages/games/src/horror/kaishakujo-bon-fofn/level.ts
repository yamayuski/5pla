import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃業した映画館のロビー（x=-3〜3, z=0〜10）。手描き看板 kanban、ポスター棚 poster、売店カウンター baiten、映写室の扉 eishashitsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#582830");
  const wall = b.mat("#7c4048");
  const ceil = b.mat("#3c1820");
  b.room("ka2", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#140408"), { locked: true, interactive: false });
  b.register("kanban", b.box("kanban", [2.4, 1.8, 0.1], [0, 1.2, 9.8], b.mat("#c0a060")));
  b.register("poster", b.box("poster", [1.4, 1.8, 0.1], [-2.8, 1.2, 5], b.mat("#d8c890")));
  b.register("baiten", b.box("baiten", [1.6, 1.0, 0.7], [2.0, 0.5, 4], b.mat("#705040")));
  b.register("eishashitsu", b.box("eishashitsu", [0.9, 2.0, 0.1], [2.4, 1.0, 7.5], b.mat("#402020")));
  b.sign("ka2-s", ["ロビー", "本日　閉館"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c02030", fg: "#ffffff" });
  b.lamp("ka2", [0, 2.8, 3.0], "#f0b0a0", 0.09, 6, true);
  b.lamp("ka2", [0, 2.8, 7.0], "#f0b0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gaku", [-1.8, 0, 8.6], { ...fig, cloth: "#201010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gaku2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
