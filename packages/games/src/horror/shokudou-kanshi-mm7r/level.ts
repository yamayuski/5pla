import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 社員食堂（x=-3〜3, z=0〜11）。食券機 kenbaiki、返却口 henkyaku、メニュー看板 menu2、配膳カウンター counter3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09880");
  const wall = b.mat("#c0b8a0");
  const ceil = b.mat("#887e68");
  b.room("sd2", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#38342c"), { locked: true, interactive: false });
  b.register("kenbaiki", b.box("kenbaiki", [0.6, 1.5, 0.5], [-2.6, 0.75, 4], b.mat("#c8c0b0")));
  b.register("henkyaku", b.box("henkyaku", [1.2, 0.9, 0.7], [2.4, 0.45, 5], b.mat("#909898")));
  b.register("menu2", b.box("menu2", [1.4, 0.9, 0.05], [0, 2.0, 10.85], b.mat("#304038")));
  b.register("counter3", b.box("counter3", [3.0, 1.0, 0.7], [0, 0.5, 9], b.mat("#b0a890")));
  b.sign("sd2-s", ["社員食堂", "本日の定食　あなた"], [0.9, 0.5], [0, 2.4, 10.9], Math.PI, { bg: "#f0e8d0", fg: "#503820" });
  b.lamp("sd2", [0, 2.6, 4], "#f0e8d0", 0.1, 6, true);
  b.lamp("sd2", [0, 2.6, 8], "#e8e0c8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shain", [-2.0, 0, 8.4], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shain2", [0, 0, 10.0], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
