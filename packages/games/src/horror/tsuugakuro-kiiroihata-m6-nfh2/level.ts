import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅地の通学路（x=-3〜3, z=0〜16）。黄色い旗 hata, 横断歩道 oudan, カーブミラー mirror, 掲示板 keiji, 道の先の家 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808078");
  const wall = b.mat("#909088");
  const ceil = b.mat("#505048");
  b.room("tg", [0, 0, 8.0], 6, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("hata", b.box("hata", [0.05, 1.4, 0.05], [-2.4, 0.7, 3], b.mat("#e8c020")));
  b.register("oudan", b.box("oudan", [3.0, 0.02, 2.0], [0, 0.02, 7], b.mat("#e8e8e8")));
  b.register("mirror", b.box("mirror", [0.6, 0.6, 0.1], [2.6, 2.0, 10], b.mat("#a0b0c0")));
  b.register("keiji", b.box("keiji", [1.0, 1.0, 0.1], [-2.5, 1.4, 13], b.mat("#506850")));
  b.sign("tg-s", ["通学路", "通学路　（登下校時　注意）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#505048", fg: "#f8f0c0" });
  b.lamp("tg", [0, 3.8, 4.8], "#ffd8a0", 0.09, 6, true);
  b.lamp("tg", [0, 3.8, 11.2], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tg-hito", [0.0, 0, 14.5], { ...fig, cloth: "#0c0a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tg-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
