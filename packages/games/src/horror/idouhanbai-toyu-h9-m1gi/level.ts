import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪の住宅街の路地と玄関先（x=-3〜3, z=0〜14）。灯油ポリタンク poly, 販売車 sha, 玄関の灯り genkan, ポスト post, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8890a0");
  const wall = b.mat("#98a0b0");
  const ceil = b.mat("#c8d0d8");
  b.room("it", [0, 0, 7.0], 6, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040608"), { locked: true, interactive: false });
  b.register("poly", b.box("poly", [0.5, 0.5, 0.3], [-2.2, 0.25, 3], b.mat("#d03020")));
  b.register("sha", b.box("sha", [1.6, 1.8, 3.0], [2.2, 0.9, 7], b.mat("#e8e8e0")));
  b.register("genkan", b.box("genkan", [0.3, 0.3, 0.1], [-2.5, 2.0, 10], b.mat("#f0d080")));
  b.register("post", b.box("post", [0.3, 1.2, 0.3], [2.5, 0.6, 12], b.mat("#c02020")));
  b.sign("it-s", ["雪の路地", "灯油　販売中　（ご用の方は　お声がけ）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#606878", fg: "#e8f0ff" });
  b.lamp("it", [0, 3.4, 4.2], "#e8f0ff", 0.09, 6, true);
  b.lamp("it", [0, 3.4, 9.799999999999999], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("it-hito", [0.0, 0, 12.0], { ...fig, cloth: "#080a10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("it-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
