import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 自転車の整備場（x=-3〜3, z=0〜10）。預かり票 azukarihyo、スタンド列 stand、空気入れ pump4、工具棚 kougu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707060");
  const wall = b.mat("#908e7c");
  const ceil = b.mat("#585848");
  b.room("sk4", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201e18"), { locked: true, interactive: false });
  b.register("azukarihyo", b.box("azukarihyo", [0.5, 0.04, 0.4], [0.6, 0.9, 3], b.mat("#e8e0c8")));
  b.register("stand", b.box("stand", [3.0, 0.9, 0.5], [-1.0, 0.45, 5.5], b.mat("#404848")));
  b.register("pump4", b.cylinder("pump4", 0.06, 0.7, [2.4, 0.35, 4], b.mat("#c02020")));
  b.register("kougu", b.box("kougu", [1.6, 1.4, 0.3], [-2.2, 1.1, 9.8], b.mat("#505850")));
  b.sign("sk4-s", ["修理　三日お待ちください", "預かり期限　一ヶ月"], [0.9, 0.5], [0, 2.3, 9.9], Math.PI, { bg: "#e0c020", fg: "#101010" });
  b.lamp("sk4", [0, 2.5, 3], "#e8e4d0", 0.1, 6, true);
  b.lamp("sk4", [0, 2.5, 7], "#e0dcc8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jitensha-hito", [2.3, 0, 8.4], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jitensha-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
