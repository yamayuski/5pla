import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪室の貯蔵庫（x=-2〜2, z=0〜10）。俵の山 tawara, 温度計 ondo, 雪の壁 yuki, 台帳 daicho, 重い扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0dce0");
  const wall = b.mat("#b0c0c8");
  const ceil = b.mat("#4a5860");
  b.room("sm", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020406"), { locked: true, interactive: false });
  b.register("tawara", b.box("tawara", [1.4, 1.2, 1.0], [-1.2, 0.6, 3.0], b.mat("#b8a070")));
  b.register("ondo", b.box("ondo", [0.2, 0.5, 0.1], [1.9, 1.4, 4.6], b.mat("#d0d0d0")));
  b.register("yuki", b.box("yuki", [1.2, 1.8, 0.6], [1.3, 0.9, 6.6], b.mat("#f0f8ff")));
  b.register("daicho", b.box("daicho", [0.5, 0.1, 0.4], [-1.8, 0.9, 8.2], b.mat("#d8d0b0")));
  b.sign("sm-s", ["雪室", "扉は　必ず　閉めること　庫内　零度"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#4a5860", fg: "#d8f0ff" });
  b.lamp("sm", [0, 2.4, 3.0], "#d8f0ff", 0.09, 6, true);
  b.lamp("sm", [0, 2.4, 7.0], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sm-hito", [0.0, 0, 8.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sm-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
