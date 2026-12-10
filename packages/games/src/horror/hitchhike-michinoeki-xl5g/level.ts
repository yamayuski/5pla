import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 道の駅のトイレ（x=-3〜3, z=0〜12）。個室の扉 kosshitsu、洗面台 senmen、ハンドドライヤー dryer、清掃ロッカー locker2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586058");
  const wall = b.mat("#a8b0a8");
  const ceil = b.mat("#c8d0c8");
  b.room("mh", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303830"), { locked: true, interactive: false });
  b.register("kosshitsu", b.box("kosshitsu", [1.0, 2.0, 0.06], [-2.4, 1.0, 5], b.mat("#8a9088")));
  b.register("senmen", b.box("senmen", [1.8, 0.9, 0.5], [2.5, 0.45, 5], b.mat("#d8e0e0")));
  b.register("dryer", b.box("dryer", [0.3, 0.4, 0.2], [2.95, 1.3, 8], b.mat("#d0d0d0")));
  b.register("locker2", b.box("locker2", [0.8, 1.8, 0.5], [0, 0.9, 11.7], b.mat("#7a8480")));
  b.sign("mh-s", ["道の駅", "二十四時間トイレ"], [0.8, 0.4], [-2.95, 2.3, 9], Math.PI / 2, { bg: "#106030", fg: "#ffffff" });
  b.lamp("mh", [0, 2.5, 4], "#f0f8f0", 0.22, 7, true);
  b.lamp("mh", [0, 2.5, 9], "#e8f0e8", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenshu2", [2.0, 0, 8.5], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kosshitsu2", [0, 0, 10.8], { ...fig, cloth: "#181818", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
