import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 離島診療所の待合室（x=-3〜3, z=0〜10）。カルテ棚 karute、診察券機 shinsatsuken、診察室の扉 shinsatsushitsu、体重計 taijuu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6c786c");
  const wall = b.mat("#909c90");
  const ceil = b.mat("#545e54");
  b.room("is", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c221c"), { locked: true, interactive: false });
  b.register("karute", b.box("karute", [2.0, 1.8, 0.4], [-2.0, 0.9, 3], b.mat("#8c9488")));
  b.register("shinsatsuken", b.box("shinsatsuken", [0.5, 1.0, 0.4], [2.5, 0.5, 4], b.mat("#506070")));
  b.register("shinsatsushitsu", b.box("shinsatsushitsu", [0.9, 2.0, 0.1], [0, 1.0, 9.8], b.mat("#a0a898")));
  b.register("taijuu", b.box("taijuu", [0.5, 0.1, 0.5], [2.2, 0.05, 7], b.mat("#d0d0d0")));
  b.sign("is-s", ["待合室", "診察時間　九時〜十二時"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#40a060", fg: "#ffffff" });
  b.lamp("is", [0, 2.4, 3.0], "#e0f0e0", 0.09, 6, true);
  b.lamp("is", [0, 2.4, 7.0], "#e0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja", [-1.8, 0, 8.6], { ...fig, cloth: "#c0c0b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
