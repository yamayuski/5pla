import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 造船所のドック脇の足場（x=-3.5〜3.5, z=0〜15）。船体 sentai, 足場 ashiba, 溶接機 yosetsu, 制御盤 seigyo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4048");
  const wall = b.mat("#2a3038");
  const ceil = b.mat("#202428");
  b.room("zs", [0, 0, 7.5], 7, 15, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020304"), { locked: true, interactive: false });
  b.register("sentai", b.box("sentai", [1.2, 3.0, 3.0], [-3.0, 1.5, 5], b.mat("#304058")));
  b.register("ashiba", b.box("ashiba", [1.0, 0.2, 1.0], [1.5, 1.0, 8], b.mat("#706040")));
  b.register("yosetsu", b.box("yosetsu", [0.6, 0.8, 0.6], [2.8, 0.4, 3], b.mat("#a08020")));
  b.register("seigyo", b.box("seigyo", [0.8, 1.2, 0.3], [-2.8, 0.6, 11], b.mat("#506060")));
  b.sign("zs-s", ["ドック", "注水中　立入禁止"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#405060", fg: "#e0f0ff" });
  b.lamp("zs", [0, 4.3, 4.5], "#b0d0ff", 0.09, 6, true);
  b.lamp("zs", [0, 4.3, 10.5], "#b0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zs-hito", [0.0, 0, 13.5], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zs-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
