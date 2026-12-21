import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃業温泉の脱衣所（x=-3〜3, z=0〜10）。脱衣かご kago3、体重計 taijuu2、番台 bandai、暖簾 noren、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#686050");
  const wall = b.mat("#8c8068");
  const ceil = b.mat("#4c4234");
  b.room("on", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#18120a"), { locked: true, interactive: false });
  b.register("kago3", b.box("kago3", [3.0, 0.6, 0.5], [-0.5, 0.3, 4], b.mat("#c0a060")));
  b.register("taijuu2", b.box("taijuu2", [0.5, 0.1, 0.5], [2.4, 0.05, 3], b.mat("#d0d0d0")));
  b.register("bandai", b.box("bandai", [1.6, 1.2, 0.8], [-2.0, 0.6, 8], b.mat("#705830")));
  b.register("noren", b.box("noren", [1.8, 1.2, 0.05], [1.0, 1.6, 9.8], b.mat("#2040a0")));
  b.sign("on-s", ["脱衣所", "ゆ"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2060b0", fg: "#ffffff" });
  b.lamp("on", [0, 2.5999999999999996, 3.0], "#f0e8c0", 0.09, 6, true);
  b.lamp("on", [0, 2.5999999999999996, 7.0], "#f0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nyuuyokukyaku", [1.6, 0, 8.6], { ...fig, cloth: "#e0c8b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nyuuyokukyaku2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
