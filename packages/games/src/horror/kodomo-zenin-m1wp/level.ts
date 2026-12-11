import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 子ども食堂（x=-3〜3, z=0〜10）。カウンター counter、席札 sekifuda、鍋 nabe、長テーブル nagatable、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c080");
  const wall = b.mat("#f0e0a0");
  const ceil = b.mat("#b09850");
  b.room("kz", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a3018"), { locked: true, interactive: false });
  b.register("counter", b.box("counter", [2.4, 1.0, 0.6], [-1.6, 0.5, 3], b.mat("#a08040")));
  b.register("sekifuda", b.box("sekifuda", [0.3, 0.05, 0.2], [0.5, 1.05, 3], b.mat("#f0e8d0")));
  b.register("nabe", b.box("nabe", [0.7, 0.5, 0.7], [-2.2, 1.2, 3.5], b.mat("#505050")));
  b.register("nagatable", b.box("nagatable", [1.0, 0.8, 4.0], [1.8, 0.4, 6.5], b.mat("#806030")));
  b.sign("kz-s", ["子ども食堂", "予約　百名様"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#e08020", fg: "#ffffff" });
  b.lamp("kz", [0, 2.4, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("kz", [0, 2.4, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo5", [0.6, 0, 8.8], { ...fig, cloth: "#e0d090", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo6", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
