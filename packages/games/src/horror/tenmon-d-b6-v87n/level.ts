import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 丘の観測広場（x=-3〜3, z=0〜13）。望遠鏡 boen, 星図台 seizu, 折りたたみ椅子 isu, 赤色灯 akai, 管理棟の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303848");
  const wall = b.mat("#404858");
  const ceil = b.mat("#10141c");
  b.room("td", [0, 0, 6.5], 6, 13, 4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000103"), { locked: true, interactive: false });
  b.register("boen", b.box("boen", [0.3, 1.4, 0.3], [-1.8, 0.7, 3], b.mat("#c0c0c0")));
  b.register("seizu", b.box("seizu", [0.8, 0.9, 0.5], [2.2, 0.45, 5], b.mat("#404860")));
  b.register("isu", b.box("isu", [0.5, 0.4, 0.5], [-2.2, 0.2, 8], b.mat("#706050")));
  b.register("akai", b.box("akai", [0.2, 0.2, 0.2], [2.0, 0.4, 10.5], b.mat("#c02020")));
  b.sign("td-s", ["観測広場", "白色光は　使用禁止"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#101820", fg: "#f0c0b0" });
  b.lamp("td", [0, 3.8, 3.9], "#c04030", 0.09, 6, true);
  b.lamp("td", [0, 3.8, 9.1], "#c04030", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("td-hito", [0.0, 0, 11.4], { ...fig, cloth: "#030407", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("td-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
