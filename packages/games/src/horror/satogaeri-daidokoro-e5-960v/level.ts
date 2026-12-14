import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田舎の古い台所と土間（x=-3〜3, z=0〜10）。まな板 manaita, 流し nagashi, 漬物樽 tarubata, 勝手口の戸 exit-door, 神棚 kamidana。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9078");
  const wall = b.mat("#aa9f88");
  const ceil = b.mat("#5a5040");
  b.room("sg", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("manaita", b.box("manaita", [0.8, 0.1, 0.4], [-1.5, 0.9, 3], b.mat("#c8a878")));
  b.register("nagashi", b.box("nagashi", [1.2, 0.9, 0.6], [2.2, 0.45, 4.5], b.mat("#a0a098")));
  b.register("tarubata", b.box("tarubata", [0.7, 0.8, 0.7], [-2.2, 0.4, 7], b.mat("#6a4a30")));
  b.register("kamidana", b.box("kamidana", [0.8, 0.3, 0.3], [2.5, 2.1, 8], b.mat("#c8b078")));
  b.sign("sg-s", ["台所", "お正月まで　あと　三日"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#605038", fg: "#f8e8c0" });
  b.lamp("sg", [0, 2.4, 3.0], "#f0e0b0", 0.09, 6, true);
  b.lamp("sg", [0, 2.4, 7.0], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 8.2], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
