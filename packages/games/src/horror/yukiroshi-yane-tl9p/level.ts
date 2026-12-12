import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 豪雪地帯の民家の土間と階段下（x=-3〜3, z=0〜12）。囲炉裏 irori, 雪かき道具 yukikaki, 梯子階段 kaidan, 柱時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5448");
  const wall = b.mat("#6e6858");
  const ceil = b.mat("#2e2a22");
  b.room("yy", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a0c"), { locked: true, interactive: false });
  b.register("irori", b.box("irori", [1.0, 0.3, 1.0], [-1.8, 0.15, 3.5], b.mat("#3a2c20")));
  b.register("yukikaki", b.box("yukikaki", [0.3, 1.6, 0.3], [2.6, 0.8, 4.5], b.mat("#806040")));
  b.register("kaidan", b.box("kaidan", [0.8, 1.6, 1.6], [-2.4, 0.8, 8], b.mat("#604830")));
  b.register("tokei", b.box("tokei", [0.4, 1.2, 0.3], [2.7, 0.6, 9.5], b.mat("#4a3020")));
  b.sign("yy-s", ["民家", "積雪　二メートル　二十センチ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#504838", fg: "#fff0d8" });
  b.lamp("yy", [0, 2.5999999999999996, 3.5999999999999996], "#ffd8a0", 0.09, 6, true);
  b.lamp("yy", [0, 2.5999999999999996, 8.399999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuki-hito", [1.6, 0, 9.4], { ...fig, cloth: "#d8e0e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuki-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
