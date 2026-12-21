import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 釣り堀の管理小屋（x=-2.5〜2.5, z=0〜10）。釣果記録 chouka、魚籠 biku、水面の窓 mado15、ランタン lantern、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a3a");
  const wall = b.mat("#6a6a54");
  const ceil = b.mat("#3a3a2a");
  b.room("tt", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#161408"), { locked: true, interactive: false });
  b.register("chouka", b.box("chouka", [0.5, 0.04, 0.4], [0.5, 0.9, 3.5], b.mat("#e0d8b8")));
  b.register("biku", b.cylinder("biku", 0.25, 0.5, [-2.0, 0.25, 5], b.mat("#785828")));
  b.register("mado15", b.box("mado15", [2.0, 1.0, 0.05], [0, 1.5, 9.85], b.mat("#203038")));
  b.register("lantern", b.cylinder("lantern", 0.12, 0.3, [1.9, 1.1, 6], b.mat("#c8a050")));
  b.sign("tt-s", ["釣り堀　閉店", "釣った魚は　お持ち帰りください"], [0.9, 0.5], [0, 2.1, 9.9], Math.PI, { bg: "#20507a", fg: "#ffffff" });
  b.lamp("tt", [0, 2.3, 3], "#d8c890", 0.1, 5, true);
  b.lamp("tt", [0, 2.3, 7], "#d0c088", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuribito", [1.8, 0, 8.4], { ...fig, cloth: "#303428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsuribito2", [0, 0, 9.2], { ...fig, cloth: "#0c1014", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
