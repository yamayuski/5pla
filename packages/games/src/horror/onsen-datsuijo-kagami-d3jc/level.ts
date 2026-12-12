import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貸切風呂の脱衣所（x=-3〜3, z=0〜11）。鏡 kagami4, 脱衣籠 kago2, 体重計 taiju2, 湯口 yuguchi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80684a");
  const wall = b.mat("#a08860");
  const ceil = b.mat("#3c2c1c");
  b.room("on", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100a06"), { locked: true, interactive: false });
  b.register("kagami4", b.box("kagami4", [1.0, 1.4, 0.05], [-2.9, 1.4, 3], b.mat("#a8c0c8")));
  b.register("kago2", b.box("kago2", [0.6, 0.3, 0.5], [2.5, 0.15, 4], b.mat("#a07848")));
  b.register("taiju2", b.box("taiju2", [0.5, 0.08, 0.5], [-2.4, 0.04, 7], b.mat("#d0c8b0")));
  b.register("yuguchi", b.box("yuguchi", [0.6, 0.8, 0.6], [2.4, 0.4, 8.5], b.mat("#706048")));
  b.sign("on-s", ["貸切風呂", "本日　貸切終了"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a06030", fg: "#fff0d8" });
  b.lamp("on", [0, 2.5999999999999996, 3.3], "#ffe0b0", 0.09, 6, true);
  b.lamp("on", [0, 2.5999999999999996, 7.699999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kage-onna", [-1.6, 0, 9.2], { ...fig, cloth: "#201818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kage-onna2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
