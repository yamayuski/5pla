import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧街道の道端（x=-3〜3, z=0〜14）。道祖神 dosojin, 石碑 sekihi, 古い提灯 chouchin, 地蔵 jizo2, 出口 exit-door（街道の関所門）。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4034");
  const wall = b.mat("#505846");
  const ceil = b.mat("#1c2018");
  b.room("kd", [0, 0, 7.0], 6, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("dosojin", b.box("dosojin", [0.6, 0.9, 0.5], [-2.4, 0.45, 3.5], b.mat("#807a70")));
  b.register("sekihi", b.box("sekihi", [0.5, 1.6, 0.3], [2.5, 0.8, 5.5], b.mat("#706a60")));
  b.register("chouchin", b.box("chouchin", [0.4, 0.5, 0.4], [-2.5, 1.4, 8.5], b.mat("#d05030")));
  b.register("jizo2", b.box("jizo2", [0.5, 0.9, 0.5], [2.4, 0.45, 10], b.mat("#807a70")));
  b.sign("kd-s", ["街道", "関所まで　あと二里"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#506040", fg: "#f0f8e0" });
  b.lamp("kd", [0, 3.4, 4.2], "#b8d8a0", 0.09, 6, true);
  b.lamp("kd", [0, 3.4, 9.799999999999999], "#b8d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tabibito", [-1.6, 0, 11], { ...fig, cloth: "#484030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tabibito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
