import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** カラオケボックスの一室（x=-2〜2, z=0〜9）。デンモク denmoku, モニター tv, マイク mic3, 履歴画面 rireki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#301838");
  const wall = b.mat("#58306a");
  const ceil = b.mat("#402050");
  b.room("kr", [0, 0, 4.5], 4, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#180c20"), { locked: true, interactive: false });
  b.register("denmoku", b.box("denmoku", [0.3, 0.05, 0.2], [-1.5, 0.75, 4], b.mat("#202020")));
  b.register("tv", b.box("tv", [1.4, 0.9, 0.1], [0, 1.5, 8.85], b.mat("#102030")));
  b.register("mic3", b.cylinder("mic3", 0.05, 0.4, [1.5, 0.75, 5], b.mat("#c0c0c0")));
  b.register("rireki", b.box("rireki", [0.5, 0.35, 0.05], [-1.95, 1.5, 6], b.mat("#a0c0e0")));
  b.sign("kr-s", ["延長　三十分", "忘れ物は　フロントへ"], [0.8, 0.4], [0, 2.0, 8.9], Math.PI, { bg: "#e02080", fg: "#ffffff" });
  b.lamp("kr", [0, 2.1, 3], "#f080e0", 0.1, 5, true);
  b.lamp("kr", [0, 2.1, 7], "#80a0f0", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("utaite", [1.4, 0, 7.5], { ...fig, cloth: "#201028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("onko", [0, 0, 8.2], { ...fig, cloth: "#0c0410", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
