import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い団地の一階エントランスと階段室（x=-2〜2, z=0〜10）。集合ポスト yubin, 掲示板 keiji, 自転車 jitensha, 管理人室の窓 kanri, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9888");
  const wall = b.mat("#7a7868");
  const ceil = b.mat("#2a2a28");
  b.room("dc", [0, 0, 5.0], 4, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("yubin", b.box("yubin", [1.4, 1.0, 0.3], [-1.7, 1.3, 2.4], b.mat("#8a9090")));
  b.register("keiji", b.box("keiji", [0.9, 0.7, 0.1], [1.9, 1.5, 4.2], b.mat("#e0d8b0")));
  b.register("jitensha", b.box("jitensha", [1.4, 0.9, 0.4], [-1.5, 0.45, 6.2], b.mat("#4a5a70")));
  b.register("kanri", b.box("kanri", [0.9, 0.8, 0.1], [1.9, 1.5, 8.0], b.mat("#6a7a6a")));
  b.sign("dc-s", ["エントランス", "不審者に　ご注意ください　団地自治会"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a2a28", fg: "#e8e8c8" });
  b.lamp("dc", [0, 2.3, 3.0], "#e8e8c8", 0.09, 6, true);
  b.lamp("dc", [0, 2.3, 7.0], "#e8e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dc-hito", [0.0, 0, 8.6], { ...fig, cloth: "#050505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dc-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
