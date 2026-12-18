import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** サービスエリアの屋外駐車場とバス（x=-3〜3, z=0〜13）。バス bus, 自販機 jihanki, ベンチ bench, 時刻掲示 jikoku, トイレ棟の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404850");
  const wall = b.mat("#505860");
  const ceil = b.mat("#181c20");
  b.room("mt", [0, 0, 6.5], 6, 13, 4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010103"), { locked: true, interactive: false });
  b.register("bus", b.box("bus", [1.8, 2.6, 5.0], [-2.0, 1.3, 6], b.mat("#305080")));
  b.register("jihanki", b.box("jihanki", [0.6, 1.8, 0.5], [2.5, 0.9, 3], b.mat("#c0c0c0")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [2.0, 0.25, 8], b.mat("#605040")));
  b.register("jikoku", b.box("jikoku", [0.8, 0.5, 0.1], [0.0, 1.8, 12.5], b.mat("#206040")));
  b.sign("mt-s", ["サービスエリア", "休憩は　十五分　発車時刻厳守"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#183020", fg: "#e0f8e8" });
  b.lamp("mt", [0, 3.8, 3.9], "#e0f0e0", 0.09, 6, true);
  b.lamp("mt", [0, 3.8, 9.1], "#e0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mt-hito", [0.0, 0, 11.4], { ...fig, cloth: "#040504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mt-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
