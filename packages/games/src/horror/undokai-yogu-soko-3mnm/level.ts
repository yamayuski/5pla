import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 体育倉庫（x=-3〜3, z=0〜9）。玉入れの籠 kago, 綱引きの綱 tsuna, 跳び箱 tobibako, 白線の粉 funmatsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585848");
  const wall = b.mat("#686858");
  const ceil = b.mat("#34342a");
  b.room("ud", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030402"), { locked: true, interactive: false });
  b.register("kago", b.box("kago", [0.8, 0.8, 0.8], [-2.0, 0.4, 3], b.mat("#d06040")));
  b.register("tsuna", b.box("tsuna", [0.2, 0.2, 3.0], [1.6, 0.1, 4.5], b.mat("#b09060")));
  b.register("tobibako", b.box("tobibako", [1.0, 0.8, 0.6], [-1.8, 0.4, 6.5], b.mat("#806040")));
  b.register("funmatsu", b.box("funmatsu", [0.4, 0.5, 0.3], [2.2, 0.25, 7.5], b.mat("#e8e8e8")));
  b.sign("ud-s", ["倉庫", "運動会　準備中　（用具は　数を　確認）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#303820", fg: "#f0ffd8" });
  b.lamp("ud", [0, 2.4, 2.6999999999999997], "#e0e8c0", 0.09, 6, true);
  b.lamp("ud", [0, 2.4, 6.3], "#e0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ud-hito", [0.0, 0, 7.4], { ...fig, cloth: "#060804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ud-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
