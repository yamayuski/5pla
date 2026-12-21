import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** スーパーのバックヤード（x=-3〜3, z=0〜11）。調理台 chouri, 冷蔵庫 reizou, 値引きシール機 shiiru, 台車 daisha, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0b4b0");
  const wall = b.mat("#808480");
  const ceil = b.mat("#080a0a");
  b.room("sh", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000202"), { locked: true, interactive: false });
  b.register("chouri", b.box("chouri", [2.4, 0.9, 0.9], [-1.6, 0.45, 2.4], b.mat("#a0a8a8")));
  b.register("reizou", b.box("reizou", [1.0, 2.0, 0.8], [2.4, 1.0, 4.4], b.mat("#c8d0d0")));
  b.register("shiiru", b.box("shiiru", [0.4, 0.4, 0.3], [-2.4, 1.0, 6.6], b.mat("#d03030")));
  b.register("daisha", b.box("daisha", [1.2, 0.8, 0.8], [1.8, 0.4, 8.4], b.mat("#606870")));
  b.sign("sh-s", ["バックヤード", "廃棄　本日分　あり"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#080a0a", fg: "#e8f0f0" });
  b.lamp("sh", [0, 2.8, 3.3], "#e8f0f0", 0.09, 6, true);
  b.lamp("sh", [0, 2.8, 7.699999999999999], "#e8f0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 9.4], { ...fig, cloth: "#020202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
