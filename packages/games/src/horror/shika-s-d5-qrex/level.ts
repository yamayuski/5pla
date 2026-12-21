import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の石段と社殿前（x=-2〜2, z=0〜14）。石段の数字札 fuda, 狛犬 komainu, 賽銭箱 saisen, 絵馬掛け ema, 社務所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#485044");
  const wall = b.mat("#586054");
  const ceil = b.mat("#1c241c");
  b.room("sj", [0, 0, 7.0], 4, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("fuda", b.box("fuda", [0.4, 0.6, 0.1], [-1.8, 0.6, 3], b.mat("#d0c0a0")));
  b.register("komainu", b.box("komainu", [0.5, 1.0, 0.7], [1.6, 0.5, 6], b.mat("#909088")));
  b.register("saisen", b.box("saisen", [1.0, 0.6, 0.8], [-1.0, 0.3, 9], b.mat("#705030")));
  b.register("ema", b.box("ema", [1.6, 1.2, 0.1], [1.0, 1.5, 11], b.mat("#a08050")));
  b.sign("sj-s", ["神社の石段", "石段は　数えずに　登ること"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#283020", fg: "#f0e8b8" });
  b.lamp("sj", [0, 3.4, 4.2], "#e8e0b0", 0.09, 6, true);
  b.lamp("sj", [0, 3.4, 9.799999999999999], "#e8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sj-hito", [0.0, 0, 12.4], { ...fig, cloth: "#040503", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sj-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
