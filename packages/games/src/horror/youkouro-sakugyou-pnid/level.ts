import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製鉄所の制御室（x=-3〜3, z=0〜10）。温度計 ondo3、記録簿 kiroku3、監視窓 mado11、非常ベル hijou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4034");
  const wall = b.mat("#7a5c4c");
  const ceil = b.mat("#40281c");
  b.room("yk", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c0c04"), { locked: true, interactive: false });
  b.register("ondo3", b.box("ondo3", [0.3, 1.4, 0.3], [-2.5, 0.9, 3], b.mat("#d0b0a0")));
  b.register("kiroku3", b.box("kiroku3", [0.5, 0.04, 0.4], [0.6, 0.95, 3.5], b.mat("#e8e0c8")));
  b.register("mado11", b.box("mado11", [2.4, 1.0, 0.1], [0, 1.6, 9.8], b.mat("#e06020")));
  b.register("hijou", b.box("hijou", [0.3, 0.3, 0.2], [2.8, 1.4, 6], b.mat("#d02020")));
  b.sign("yk-s", ["制御室", "高炉　出銑時刻　0:00"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c04010", fg: "#fff0c0" });
  b.lamp("yk", [0, 2.5999999999999996, 3.0], "#f08040", 0.09, 6, true);
  b.lamp("yk", [0, 2.5999999999999996, 7.0], "#f08040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin5", [1.8, 0, 8.4], { ...fig, cloth: "#c05020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyoin6", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
