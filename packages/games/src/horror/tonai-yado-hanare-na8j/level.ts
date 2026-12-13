import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の離れ客室（x=-3〜3, z=0〜12）。座卓 zataku, 襖 fusuma, 行燈 andon, 宿帳 yadocho, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a44");
  const wall = b.mat("#7a6a54");
  const ceil = b.mat("#2a2218");
  b.room("th", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("zataku", b.box("zataku", [1.2, 0.4, 0.8], [-1.6, 0.2, 3.5], b.mat("#604830")));
  b.register("fusuma", b.box("fusuma", [1.8, 2.0, 0.05], [2.9, 1.0, 5.5], b.mat("#d8d0b8")));
  b.register("andon", b.box("andon", [0.3, 0.7, 0.3], [-2.4, 0.35, 7.5], b.mat("#e0c880")));
  b.register("yadocho", b.box("yadocho", [0.4, 0.05, 0.3], [-1.4, 0.45, 3.6], b.mat("#e8e0c8")));
  b.sign("th-s", ["離れ", "離れ　月見の間"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3c2c20", fg: "#f4e8d0" });
  b.lamp("th", [0, 2.5, 3.5999999999999996], "#f0d8a0", 0.09, 6, true);
  b.lamp("th", [0, 2.5, 8.399999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yado-hito", [1.6, 0, 9.4], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yado-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
