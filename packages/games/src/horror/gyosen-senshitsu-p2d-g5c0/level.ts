import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁船の船室（x=-2〜2, z=0〜9）。寝台 shindai, 無線機 musen, 救命胴衣 vest, 小窓 komado, ハッチ exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a60");
  const wall = b.mat("#5a6a70");
  const ceil = b.mat("#1a2428");
  b.room("gk2", [0, 0, 4.5], 4, 9, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030506"), { locked: true, interactive: false });
  b.register("shindai", b.box("shindai", [1.0, 0.5, 2.0], [-1.3, 0.25, 2.5], b.mat("#506068")));
  b.register("musen", b.box("musen", [0.5, 0.4, 0.3], [1.5, 1.2, 4.5], b.mat("#202428")));
  b.register("vest", b.box("vest", [0.5, 0.7, 0.2], [-1.7, 1.3, 6], b.mat("#e08020")));
  b.register("komado", b.box("komado", [0.6, 0.6, 0.1], [1.9, 1.4, 7.5], b.mat("#103040")));
  b.sign("gk2-s", ["船室", "凪でも　夜の　単独上陸は　禁止"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#203840", fg: "#c0f0f0" });
  b.lamp("gk2", [0, 2.0, 2.6999999999999997], "#c0e8f0", 0.09, 6, true);
  b.lamp("gk2", [0, 2.0, 6.3], "#c0e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gk2-hito", [0.0, 0, 7.8], { ...fig, cloth: "#040608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gk2-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
