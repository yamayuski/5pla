import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駐在所の事務室（x=-2.5〜2.5, z=0〜10）。巡回簿 junkai, 電話 denwa, 地図 chizu, 自転車 jitensha, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a58");
  const wall = b.mat("#7a7a68");
  const ceil = b.mat("#2a2a20");
  b.room("sg", [0, 0, 5.0], 5, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("junkai", b.box("junkai", [1.0, 0.8, 0.6], [-2.0, 0.4, 3], b.mat("#605030")));
  b.register("denwa", b.box("denwa", [0.4, 0.3, 0.4], [2.2, 0.8, 4.5], b.mat("#202020")));
  b.register("chizu", b.box("chizu", [1.2, 0.9, 0.1], [-2.4, 1.6, 7], b.mat("#d0c090")));
  b.register("jitensha", b.box("jitensha", [0.4, 1.0, 1.6], [2.0, 0.5, 8.5], b.mat("#304050")));
  b.sign("sg-s", ["事務室", "巡回は　午前零時と　二時"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#404030", fg: "#fff8d0" });
  b.lamp("sg", [0, 2.5, 3.0], "#f0e8c0", 0.09, 6, true);
  b.lamp("sg", [0, 2.5, 7.0], "#f0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 8.6], { ...fig, cloth: "#060604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
