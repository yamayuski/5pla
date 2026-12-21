import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** タクシー営業所の洗車場（x=-2〜2, z=0〜10）。タクシー taxi、乗務日報 nippo2、忘れ物ボックス wasure、洗車機 senshaki、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505050");
  const wall = b.mat("#707070");
  const ceil = b.mat("#343434");
  b.room("tk", [0, 0, 5.0], 4, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101010"), { locked: true, interactive: false });
  b.register("taxi", b.box("taxi", [1.6, 1.4, 3.6], [0.8, 0.7, 5], b.mat("#d0a020")));
  b.register("nippo2", b.box("nippo2", [0.4, 0.04, 0.3], [-1.6, 1.0, 3], b.mat("#e8e0c8")));
  b.register("wasure", b.box("wasure", [0.6, 0.4, 0.5], [-1.6, 0.2, 7], b.mat("#806040")));
  b.register("senshaki", b.box("senshaki", [0.6, 2.6, 0.6], [-1.6, 1.3, 9], b.mat("#406080")));
  b.sign("tk-s", ["洗車場", "乗務員　待機"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d0a020", fg: "#201808" });
  b.lamp("tk", [0, 2.8, 3.0], "#e0d8b0", 0.09, 6, true);
  b.lamp("tk", [0, 2.8, 7.0], "#e0d8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku11", [-0.2, 0, 7.8], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku12", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
