import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の図書室と廊下（x=-3〜3, z=0〜13）。本棚 hondana, 貸出カウンター counter, 読み聞かせの椅子 isu, 返却箱 henkyaku, 図書室の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09880");
  const wall = b.mat("#686048");
  const ceil = b.mat("#08080a");
  b.room("gk", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("hondana", b.box("hondana", [1.8, 2.0, 0.5], [-2.0, 1.0, 2.8], b.mat("#806040")));
  b.register("counter", b.box("counter", [1.8, 1.0, 0.8], [1.8, 0.5, 5.0], b.mat("#907050")));
  b.register("isu", b.box("isu", [0.6, 0.5, 0.6], [-1.8, 0.25, 8.2], b.mat("#c08040")));
  b.register("henkyaku", b.box("henkyaku", [0.8, 0.6, 0.6], [2.0, 0.3, 9.8], b.mat("#608050")));
  b.sign("gk-s", ["図書室", "返却　期限　は　今夜　まで　借りた　子　は　誰　か"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#08080a", fg: "#ffe8b8" });
  b.lamp("gk", [0, 2.8, 3.9], "#ffe8b8", 0.09, 6, true);
  b.lamp("gk", [0, 2.8, 9.1], "#ffe8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gk-hito", [0.0, 0, 11.4], { ...fig, cloth: "#010102", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
