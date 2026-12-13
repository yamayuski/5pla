import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夕暮れの通学路沿いの見守り詰所（x=-3〜3, z=0〜12）。黄色い旗 hata, ベスト vest, 児童名簿 meibo, 防犯ブザー buzzer, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5848");
  const wall = b.mat("#7a6854");
  const ceil = b.mat("#2a2018");
  b.room("gg", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("hata", b.box("hata", [0.1, 1.2, 0.5], [-2.5, 0.6, 3], b.mat("#e0c020")));
  b.register("vest", b.box("vest", [0.5, 0.7, 0.1], [2.5, 1.4, 5], b.mat("#e0a020")));
  b.register("meibo", b.box("meibo", [0.4, 0.04, 0.3], [-2.5, 0.9, 8], b.mat("#e8e0d0")));
  b.register("buzzer", b.box("buzzer", [0.15, 0.2, 0.1], [2.5, 0.9, 9.5], b.mat("#c04040")));
  b.sign("gg-s", ["見守り詰所", "下校　十六時　全員　帰宅確認"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403020", fg: "#fff0d0" });
  b.lamp("gg", [0, 2.4, 3.5999999999999996], "#ffc890", 0.09, 6, true);
  b.lamp("gg", [0, 2.4, 8.399999999999999], "#ffc890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gakudou-hito", [-1.8, 0, 9.6], { ...fig, cloth: "#180c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gakudou-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
