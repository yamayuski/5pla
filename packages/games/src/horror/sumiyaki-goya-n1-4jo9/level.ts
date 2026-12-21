import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の炭焼き小屋（x=-3〜3, z=0〜10）。炭窯 kama, 薪 maki, 煙突 entotsu, 作業台 daiza, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403020");
  const wall = b.mat("#504030");
  const ceil = b.mat("#201810");
  b.room("sm", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("kama", b.box("kama", [2.0, 1.6, 1.4], [0, 0.8, 3.5], b.mat("#3a2a20")));
  b.register("maki", b.box("maki", [1.4, 0.8, 0.5], [-2.4, 0.4, 5.5], b.mat("#704828")));
  b.register("entotsu", b.box("entotsu", [0.5, 2.2, 0.5], [2.5, 1.1, 6.5], b.mat("#2a2420")));
  b.register("daiza", b.box("daiza", [1.2, 0.8, 0.7], [-2.4, 0.4, 8.2], b.mat("#604020")));
  b.sign("sm-s", ["炭焼き小屋", "窯の火を　絶やすな　（朝まで　見張ること）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#302010", fg: "#ffc080" });
  b.lamp("sm", [0, 2.4, 3.0], "#ff9040", 0.09, 6, true);
  b.lamp("sm", [0, 2.4, 7.0], "#ff9040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sm-hito", [0.0, 0, 8.7], { ...fig, cloth: "#0a0604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sm-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
