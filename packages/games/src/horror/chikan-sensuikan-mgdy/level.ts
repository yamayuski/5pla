import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 下水管理室（x=-3〜3, z=0〜11）。モニター mon2, 操縦桿 sojuu, 地図 chizu, 排気口 haiki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#485048");
  const wall = b.mat("#687068");
  const ceil = b.mat("#242824");
  b.room("cs", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a08"), { locked: true, interactive: false });
  b.register("mon2", b.box("mon2", [1.2, 0.8, 0.1], [-2.8, 1.5, 3], b.mat("#101818")));
  b.register("sojuu", b.box("sojuu", [0.4, 0.3, 0.4], [2.5, 0.95, 4], b.mat("#404040")));
  b.register("chizu", b.box("chizu", [1.0, 0.7, 0.1], [-2.8, 1.5, 7], b.mat("#d0d8b0")));
  b.register("haiki", b.box("haiki", [0.5, 0.5, 0.2], [2.8, 2.0, 8], b.mat("#505858")));
  b.sign("cs-s", ["管理室", "点検ロボ　稼働中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#40804a", fg: "#f0fff0" });
  b.lamp("cs", [0, 2.5, 3.3], "#a8e8b0", 0.09, 6, true);
  b.lamp("cs", [0, 2.5, 7.699999999999999], "#a8e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haikan-h", [1.6, 0, 8.6], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haikan-h2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
