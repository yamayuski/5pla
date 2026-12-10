import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鉄道博物館の体験室（x=-3.5〜3.5, z=0〜13）。シミュレータ simu、駅名標 ekimei、信号機 shingou、古い切符の展示 kippu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c3c40");
  const wall = b.mat("#8c9098");
  const ceil = b.mat("#5c6068");
  b.room("th", [0, 0, 6.5], 7, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#282a30"), { locked: true, interactive: false });
  b.register("simu", b.box("simu", [1.6, 1.2, 1.2], [-2.6, 0.7, 4.5], b.mat("#304050")));
  b.register("ekimei", b.box("ekimei", [1.2, 0.5, 0.05], [3.45, 2.0, 6], b.mat("#e8e8e0")));
  b.register("shingou", b.box("shingou", [0.4, 1.0, 0.3], [2.6, 1.9, 9], b.mat("#202020")));
  b.register("kippu", b.box("kippu", [1.4, 1.0, 0.5], [-2.8, 0.5, 9.5], b.mat("#a09878")));
  b.sign("th-s", ["体験運転", "本日終了"], [0.8, 0.4], [0, 2.6, 12.9], Math.PI, { bg: "#101828", fg: "#d0e8ff" });
  b.lamp("th", [0, 3.0, 4], "#e8f0ff", 0.22, 8, true);
  b.lamp("th", [0, 3.0, 10], "#e0e8f8", 0.2, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenshi", [2.0, 0, 7], { ...fig, cloth: "#202838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shashou", [0, 0, 12.2], { ...fig, cloth: "#303848", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
