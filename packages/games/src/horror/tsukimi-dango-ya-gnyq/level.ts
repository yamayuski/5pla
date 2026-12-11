import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山寺の宿坊の座敷（x=-3〜3, z=0〜10）。団子の三方 sanbou、縁側の障子 shouji、ススキの花瓶 susuki、仏壇 butsudan3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c5438");
  const wall = b.mat("#807850");
  const ceil = b.mat("#44401c");
  b.room("tz", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181408"), { locked: true, interactive: false });
  b.register("sanbou", b.box("sanbou", [0.8, 0.5, 0.8], [0, 0.25, 5], b.mat("#a08850")));
  b.register("shouji", b.box("shouji", [3.0, 2.0, 0.05], [0, 1.0, 9.8], b.mat("#e8e0c0")));
  b.register("susuki", b.box("susuki", [0.3, 1.0, 0.3], [-2.2, 0.5, 4], b.mat("#a09860")));
  b.register("butsudan3", b.box("butsudan3", [1.0, 1.6, 0.6], [2.4, 0.8, 7], b.mat("#302010")));
  b.sign("tz-s", ["座敷", "月見の宿　ご宿泊の方へ"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a08030", fg: "#201000" });
  b.lamp("tz", [0, 2.5, 3.0], "#f0e8b0", 0.09, 6, true);
  b.lamp("tz", [0, 2.5, 7.0], "#f0e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kitsune", [-1.8, 0, 8.4], { ...fig, cloth: "#d0c8a8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kitsune2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
