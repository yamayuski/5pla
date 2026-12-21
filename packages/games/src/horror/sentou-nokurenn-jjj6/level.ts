import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃業した銭湯の脱衣所（x=-3〜3, z=0〜10）。体重計 taijuu2、脱衣かご kago、マッサージ椅子 massage、番台 bandai、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#807868");
  const wall = b.mat("#a09880");
  const ceil = b.mat("#686050");
  b.room("sn", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2820"), { locked: true, interactive: false });
  b.register("taijuu2", b.box("taijuu2", [0.5, 0.15, 0.5], [-2.2, 0.08, 4], b.mat("#c8c0b0")));
  b.register("kago", b.box("kago", [2.0, 0.4, 0.5], [1.8, 0.2, 5], b.mat("#8a7048")));
  b.register("massage", b.box("massage", [0.8, 1.1, 0.8], [-2.3, 0.55, 7], b.mat("#503020")));
  b.register("bandai", b.box("bandai", [1.8, 1.0, 0.7], [1.5, 0.5, 9.2], b.mat("#604830")));
  b.sign("sn-s", ["長い間　ありがとうございました", "閉店のお知らせ"], [0.9, 0.5], [0, 2.4, 9.9], Math.PI, { bg: "#e8e0c8", fg: "#402818" });
  b.lamp("sn", [0, 2.8, 3], "#e8d8b0", 0.1, 6, true);
  b.lamp("sn", [0, 2.8, 7], "#e0d0a8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nyuuyokusha", [-0.4, 0, 8.6], { ...fig, cloth: "#a09080", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nyuuyokusha2", [0, 0, 9.4], { ...fig, cloth: "#d8d0c8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
