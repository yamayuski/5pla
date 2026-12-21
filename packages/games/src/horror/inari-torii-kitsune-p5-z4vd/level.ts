import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 稲荷山の鳥居トンネル（x=-3〜3, z=0〜18の細長い参道）。小さな祠 hokora, 狐の像 kitsune, 絵馬 ema, 灯籠 touro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a3a2a");
  const wall = b.mat("#7a4a38");
  const ceil = b.mat("#2a1a14");
  b.room("it", [0, 0, 9.0], 6, 18, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040303"), { locked: true, interactive: false });
  b.register("hokora", b.box("hokora", [0.8, 0.8, 0.6], [2.2, 0.4, 4], b.mat("#5a3a28")));
  b.register("kitsune", b.box("kitsune", [0.5, 0.8, 0.4], [-2.3, 0.4, 7], b.mat("#d8d0c0")));
  b.register("ema", b.box("ema", [0.5, 0.4, 0.05], [2.4, 1.4, 10], b.mat("#c8a060")));
  b.register("touro", b.box("touro", [0.4, 1.2, 0.4], [-2.3, 0.6, 13], b.mat("#808078")));
  b.sign("it-s", ["参道", "奥の院まで　あと　三百段"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#4a2418", fg: "#ffd8a0" });
  b.lamp("it", [0, 3.4, 5.3999999999999995], "#ffc080", 0.09, 6, true);
  b.lamp("it", [0, 3.4, 12.6], "#ffc080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("it-hito", [0.0, 0, 15.0], { ...fig, cloth: "#100a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("it-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
