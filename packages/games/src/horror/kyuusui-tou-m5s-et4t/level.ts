import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の給水塔（x=-2.5〜2.5, z=0〜12）。階段 kaidan, 水位計 suii, 錆びた扉 sabi, バルブ valve, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e5a");
  const wall = b.mat("#6a6e6a");
  const ceil = b.mat("#2a2e2a");
  b.room("kt", [0, 0, 6.0], 5, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040504"), { locked: true, interactive: false });
  b.register("kaidan", b.box("kaidan", [1.6, 0.5, 2.0], [-1.6, 0.25, 3], b.mat("#606460")));
  b.register("suii", b.box("suii", [0.4, 1.0, 0.1], [2.4, 1.6, 5], b.mat("#a0a090")));
  b.register("sabi", b.box("sabi", [0.9, 1.8, 0.2], [-2.3, 0.9, 8], b.mat("#6a4a30")));
  b.register("valve", b.box("valve", [0.5, 0.5, 0.3], [2.0, 1.0, 9.5], b.mat("#a02020")));
  b.sign("kt-s", ["給水塔", "立入禁止　老朽化により　危険"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a403a", fg: "#d0e8d8" });
  b.lamp("kt", [0, 3.4, 3.5999999999999996], "#c8e0d0", 0.09, 6, true);
  b.lamp("kt", [0, 3.4, 8.399999999999999], "#c8e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 10.8], { ...fig, cloth: "#050605", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
