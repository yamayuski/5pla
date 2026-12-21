import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ホテル廊下（x=-2〜2, z=0〜14）。製氷機 seihyou, 自販機 jihanki, 非常階段の扉 kaidan, 清掃カート cart, 自室のドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706858");
  const wall = b.mat("#807868");
  const ceil = b.mat("#383028");
  b.room("sy", [0, 0, 7.0], 4, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("seihyou", b.box("seihyou", [0.7, 1.4, 0.6], [-1.6, 0.7, 3.0], b.mat("#a0a8b0")));
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.6], [1.6, 0.9, 5.0], b.mat("#2060a0")));
  b.register("kaidan", b.box("kaidan", [0.4, 2.0, 0.1], [-1.9, 1.0, 8.0], b.mat("#406040")));
  b.register("cart", b.box("cart", [0.6, 1.0, 0.5], [1.5, 0.5, 10.5], b.mat("#808080")));
  b.sign("sy-s", ["ホテル", "７０７　号室　このフロア　（本日　満室）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#504020", fg: "#fff0c0" });
  b.lamp("sy", [0, 2.4, 4.2], "#ffe0b0", 0.09, 6, true);
  b.lamp("sy", [0, 2.4, 9.799999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sy-hito", [0.0, 0, 12.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sy-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
