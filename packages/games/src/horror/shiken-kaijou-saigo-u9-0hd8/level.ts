import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学の大教室（x=-4〜4, z=0〜14）。答案用紙 toan, 教壇 kyoudan, 時計 tokei, 窓 mado, 後方の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8b8a8");
  const wall = b.mat("#c8c8b8");
  const ceil = b.mat("#7a7868");
  b.room("sk", [0, 0, 7.0], 8, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060605"), { locked: true, interactive: false });
  b.register("toan", b.box("toan", [0.4, 0.02, 0.3], [0.6, 0.76, 2.5], b.mat("#f0f0e8")));
  b.register("kyoudan", b.box("kyoudan", [2.2, 1.0, 0.8], [0, 0.5, 12.2], b.mat("#6a5a48")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.05], [0, 3.0, 13.8], b.mat("#d8d8d0")));
  b.register("mado", b.box("mado", [1.6, 1.4, 0.05], [3.9, 2.0, 7], b.mat("#18202c")));
  b.sign("sk-s", ["大教室", "試験終了まで　あと　5分"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#585850", fg: "#f8f8e8" });
  b.lamp("sk", [0, 3.1999999999999997, 4.2], "#fff8e8", 0.09, 6, true);
  b.lamp("sk", [0, 3.1999999999999997, 9.799999999999999], "#fff8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [-3.0, 0, 12.5], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
