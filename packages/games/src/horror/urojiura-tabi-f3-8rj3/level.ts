import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅先の裏路地（x=-2.5〜2.5, z=0〜18）。看板 kanban2, 屋台 yatai, 自転車 jitensha, 非常階段 kaidan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4038");
  const wall = b.mat("#5a5048");
  const ceil = b.mat("#201c18");
  b.room("ds", [0, 0, 9.0], 5, 18, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("kanban2", b.box("kanban2", [1.4, 0.6, 0.08], [-2.3, 2.0, 3], b.mat("#a04030")));
  b.register("yatai", b.box("yatai", [1.6, 1.4, 1.0], [1.5, 0.7, 6], b.mat("#806040")));
  b.register("jitensha", b.box("jitensha", [1.6, 0.9, 0.1], [-1.8, 0.45, 10], b.mat("#505860")));
  b.register("kaidan", b.box("kaidan", [0.8, 3.0, 0.8], [2.2, 1.5, 13], b.mat("#605850")));
  b.sign("ds-s", ["路地", "↓　戻れ　↓"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#401818", fg: "#ffa080" });
  b.lamp("ds", [0, 4.3, 5.3999999999999995], "#ff9060", 0.09, 6, true);
  b.lamp("ds", [0, 4.3, 12.6], "#ff9060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ds-hito", [0.0, 0, 16.0], { ...fig, cloth: "#060404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ds-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
