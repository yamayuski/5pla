import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 個室の耳かきサロン（x=-3〜3, z=0〜9）。膝枕の台 makura, 耳かき mimikaki, ライト raito, 綿棒の瓶 menbou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b8a0");
  const wall = b.mat("#d8c8b0");
  const ceil = b.mat("#a09078");
  b.room("mm", [0, 0, 4.5], 6, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080605"), { locked: true, interactive: false });
  b.register("makura", b.box("makura", [1.2, 0.4, 0.7], [-1.5, 0.2, 3], b.mat("#e8d8c0")));
  b.register("mimikaki", b.box("mimikaki", [0.02, 0.02, 0.2], [2.3, 0.9, 3], b.mat("#c0a060")));
  b.register("raito", b.box("raito", [0.2, 0.2, 0.2], [-2.3, 1.2, 5], b.mat("#f8f0d8")));
  b.register("menbou", b.box("menbou", [0.15, 0.25, 0.15], [2.3, 0.9, 6.5], b.mat("#d8e8f0")));
  b.sign("mm-s", ["耳かきサロン", "お耳の　ご相談　承ります"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#a89478", fg: "#fff0d8" });
  b.lamp("mm", [0, 2.3, 2.6999999999999997], "#ffe8c8", 0.09, 6, true);
  b.lamp("mm", [0, 2.3, 6.3], "#ffe8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mm-hito", [1.8, 0, 7.2], { ...fig, cloth: "#18120c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mm-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
