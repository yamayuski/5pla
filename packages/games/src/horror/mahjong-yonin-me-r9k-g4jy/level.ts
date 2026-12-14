import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 深夜の麻雀荘（x=-3〜3, z=0〜10）。雀卓 takku, 点棒 tenbou, 灰皿 haizara, 壁の時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#385840");
  const wall = b.mat("#4a6a50");
  const ceil = b.mat("#1a1410");
  b.room("mj", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("takku", b.box("takku", [1.6, 0.75, 1.6], [0, 0.38, 4.5], b.mat("#205838")));
  b.register("tenbou", b.box("tenbou", [0.3, 0.05, 0.2], [0.9, 0.8, 4], b.mat("#e8e8e0")));
  b.register("haizara", b.box("haizara", [0.25, 0.08, 0.25], [-2.4, 0.8, 3], b.mat("#c0c0c0")));
  b.register("tokei", b.box("tokei", [0.4, 0.4, 0.05], [2.9, 1.8, 6.5], b.mat("#e0d8c0")));
  b.sign("mj-s", ["雀荘", "卓　四名様　貸切"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a3a2c", fg: "#fff0c0" });
  b.lamp("mj", [0, 2.5, 3.0], "#ffe0a0", 0.09, 6, true);
  b.lamp("mj", [0, 2.5, 7.0], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mj-hito", [-1.5, 0, 7.0], { ...fig, cloth: "#14100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mj-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
