import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 回転寿司店のレーン前（x=-3〜3, z=0〜12）。レーン rein, 醤油差し shouyu, 注文タブレット tabure, 冷蔵ケース case, 通用口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a898");
  const wall = b.mat("#c0b8a8");
  const ceil = b.mat("#484038");
  b.room("kz", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("rein", b.box("rein", [1.0, 0.5, 6.0], [-1.0, 0.25, 6], b.mat("#d0d0d0")));
  b.register("shouyu", b.box("shouyu", [0.3, 0.3, 0.3], [1.6, 0.9, 4], b.mat("#301810")));
  b.register("tabure", b.box("tabure", [0.5, 0.4, 0.1], [-2.4, 1.0, 3], b.mat("#202830")));
  b.register("case", b.box("case", [1.6, 1.0, 0.8], [2.3, 0.5, 9], b.mat("#a8c8d8")));
  b.sign("kz-s", ["レーン前", "ご注文は　タブレットから"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#603020", fg: "#fff0d0" });
  b.lamp("kz", [0, 2.8, 3.5999999999999996], "#fff4d8", 0.09, 6, true);
  b.lamp("kz", [0, 2.8, 8.399999999999999], "#fff4d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kz-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kz-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
