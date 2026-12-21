import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の集合郵便受けホール（x=-2.5〜2.5, z=0〜10）。郵便受け posuto, 掲示板 keiji, 自転車置き場の柵 saku, 公衆電話 denwa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#7a7a70");
  const ceil = b.mat("#3a3a34");
  b.room("dy", [0, 0, 5.0], 5, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("posuto", b.box("posuto", [2.0, 1.2, 0.3], [-1.9, 1.4, 3], b.mat("#808888")));
  b.register("keiji", b.box("keiji", [0.9, 0.6, 0.05], [2.4, 1.5, 5], b.mat("#c8c0a0")));
  b.register("saku", b.box("saku", [1.4, 0.8, 0.1], [-2.2, 0.4, 7], b.mat("#506050")));
  b.register("denwa", b.box("denwa", [0.4, 1.2, 0.4], [2.2, 0.6, 8.5], b.mat("#308030")));
  b.sign("dy-s", ["集合郵便受け", "チラシの投函は　固くお断り　（本日の　配達は　終了）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#404838", fg: "#f0f8d0" });
  b.lamp("dy", [0, 2.1999999999999997, 3.0], "#e0e8c0", 0.09, 6, true);
  b.lamp("dy", [0, 2.1999999999999997, 7.0], "#e0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dy-hito", [0.0, 0, 8.6], { ...fig, cloth: "#080a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dy-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
