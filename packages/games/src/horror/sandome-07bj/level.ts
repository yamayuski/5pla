import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の神社の参道（x=-3〜3, z=0〜12）。鳥居 torii, 手水舎 chouzu, 灯籠 tourou, 鈴 suzu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7060");
  const wall = b.mat("#40463a");
  const ceil = b.mat("#06080a");
  b.room("sd", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("torii", b.box("torii", [0.6, 3.0, 0.6], [-2.4, 1.5, 2.4], b.mat("#a02820")));
  b.register("chouzu", b.box("chouzu", [1.2, 0.9, 0.8], [2.6, 0.45, 4.6], b.mat("#808878")));
  b.register("tourou", b.box("tourou", [0.6, 1.6, 0.6], [-2.6, 0.8, 7.0], b.mat("#9a9a90")));
  b.register("suzu", b.box("suzu", [0.4, 0.4, 0.4], [2.6, 2.2, 9.6], b.mat("#d0a030")));
  b.sign("sd-s", ["参道", "参拝の際　三度　鈴を　鳴らし　目を閉じよ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#06080a", fg: "#ffd8a0" });
  b.lamp("sd", [0, 3.4, 3.5999999999999996], "#ffd8a0", 0.09, 6, true);
  b.lamp("sd", [0, 3.4, 8.399999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sd-kitsune", [0.0, 0, 10.5], { ...fig, cloth: "#030303", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sd-kitsune2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
