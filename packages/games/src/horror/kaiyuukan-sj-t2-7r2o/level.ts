import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 禅寺の板張りの回廊（x=-1.5〜1.5, z=0〜14）。灯明 toumyou, 障子 shouji, 木魚 mokugyo, 数珠 juzu, 本堂の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#6a5438");
  const ceil = b.mat("#4a3a28");
  b.room("ks", [0, 0, 7.0], 3, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("toumyou", b.box("toumyou", [0.3, 0.8, 0.3], [-1.2, 0.4, 3], b.mat("#c0a050")));
  b.register("shouji", b.box("shouji", [0.05, 1.8, 1.2], [-1.45, 0.9, 6], b.mat("#f0e8d0")));
  b.register("mokugyo", b.box("mokugyo", [0.4, 0.3, 0.4], [1.0, 0.15, 8.5], b.mat("#a05030")));
  b.register("juzu", b.box("juzu", [0.2, 0.2, 0.1], [1.3, 1.0, 11], b.mat("#202020")));
  b.sign("ks-s", ["回廊", "静かに　歩く　（鈴は　鳴らさぬこと）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#403020", fg: "#fff0d0" });
  b.lamp("ks", [0, 2.8, 4.2], "#ffc070", 0.09, 6, true);
  b.lamp("ks", [0, 2.8, 9.799999999999999], "#ffc070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 12.6], { ...fig, cloth: "#050504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
