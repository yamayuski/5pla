import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンション敷地のゴミ集積所と通路（x=-2〜2, z=0〜10）。ネット amI, 収集箱 bako, 分別表 bunbetsu, 自転車 jitensha, 敷地の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#6a6a60");
  const ceil = b.mat("#0c0e0c");
  b.room("gm", [0, 0, 5.0], 4, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("ami", b.box("ami", [1.4, 1.0, 1.0], [-1.3, 0.5, 2.4], b.mat("#306a40")));
  b.register("bako", b.box("bako", [1.0, 1.1, 0.8], [1.4, 0.55, 4.4], b.mat("#4a5a6a")));
  b.register("bunbetsu", b.box("bunbetsu", [1.0, 0.7, 0.1], [-1.8, 1.4, 6.4], b.mat("#e0e0d0")));
  b.register("jitensha", b.box("jitensha", [0.2, 0.9, 1.6], [1.6, 0.45, 8.0], b.mat("#505050")));
  b.sign("gm-s", ["集積所", "収集日　翌朝八時まで　出さないで"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#0c0e0c", fg: "#e0f0c0" });
  b.lamp("gm", [0, 2.8, 3.0], "#e0f0c0", 0.09, 6, true);
  b.lamp("gm", [0, 2.8, 7.0], "#e0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gm-hito", [0.0, 0, 8.4], { ...fig, cloth: "#020402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gm-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
