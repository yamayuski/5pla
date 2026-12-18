import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街のゴミ集積所と路地（x=-2〜2, z=0〜13）。ネットの山 yama, 回収カレンダー calendar, 自転車 jitensha, 街灯 gaitou。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4038");
  const wall = b.mat("#2c3030");
  const ceil = b.mat("#2a2c28");
  b.room("gm", [0, 0, 6.5], 4, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("yama", b.box("yama", [1.2, 0.9, 1.2], [-1.2, 0.45, 3], b.mat("#202420")));
  b.register("calendar", b.box("calendar", [0.1, 0.6, 0.5], [1.95, 1.4, 5], b.mat("#d0d0c0")));
  b.register("jitensha", b.box("jitensha", [0.2, 0.9, 1.1], [1.5, 0.45, 8], b.mat("#506070")));
  b.register("gaitou", b.box("gaitou", [0.15, 3.0, 0.15], [-1.7, 1.5, 10], b.mat("#707070")));
  b.sign("gm-s", ["集積所", "収集日　燃えるゴミ　水曜日　（人は不可）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#202820", fg: "#c8e0c0" });
  b.lamp("gm", [0, 3.4, 3.9], "#a0c0a0", 0.09, 6, true);
  b.lamp("gm", [0, 3.4, 9.1], "#a0c0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gm-hito", [0.0, 0, 11.5], { ...fig, cloth: "#050605", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gm-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
