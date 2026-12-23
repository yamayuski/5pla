import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の神社の石段と境内（x=-2.5〜2.5, z=0〜15）。灯籠 tourou, 狛犬 komainu, 賽銭箱 saisen, 絵馬掛け ema, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6e68");
  const wall = b.mat("#3a3e38");
  const ceil = b.mat("#060806");
  b.room("kd", [0, 0, 7.5], 5, 15, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("tourou", b.box("tourou", [0.5, 1.4, 0.5], [-1.8, 0.7, 3.0], b.mat("#7a7a70")));
  b.register("komainu", b.box("komainu", [0.7, 0.8, 0.5], [1.8, 0.4, 6.0], b.mat("#8a8a80")));
  b.register("saisen", b.box("saisen", [1.2, 0.8, 0.8], [-1.4, 0.4, 9.5], b.mat("#5a3a20")));
  b.register("ema", b.box("ema", [1.4, 1.0, 0.1], [1.9, 1.4, 12.0], b.mat("#a08050")));
  b.sign("kd-s", ["石段", "三十段目から　先は　数えてはいけません"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#060806", fg: "#f0d8a0" });
  b.lamp("kd", [0, 4.8, 4.5], "#f0d8a0", 0.09, 6, true);
  b.lamp("kd", [0, 4.8, 10.5], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kd-hito", [0.0, 0, 13.0], { ...fig, cloth: "#030403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kd-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
