import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 相撲部屋の稽古場（x=-3.5〜3.5, z=0〜12）。土俵 dohyo, 塩の籠 shio, 鏡板 kagami, 稽古廻しの棚 mawashi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#3a2e1c");
  b.room("sb", [0, 0, 6.0], 7, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("dohyo", b.box("dohyo", [2.4, 0.3, 2.4], [0, 0.15, 5], b.mat("#a08850")));
  b.register("shio", b.box("shio", [0.4, 0.3, 0.4], [-2.6, 0.15, 3], b.mat("#f0f0f0")));
  b.register("kagami", b.box("kagami", [1.4, 1.6, 0.1], [-2.5, 1.4, 8.5], b.mat("#706040")));
  b.register("mawashi", b.box("mawashi", [1.4, 1.2, 0.4], [2.6, 0.6, 9], b.mat("#504028")));
  b.sign("sb-s", ["稽古場", "朝稽古　午前五時　（見学の方は　静かに）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#483820", fg: "#fff4d0" });
  b.lamp("sb", [0, 3.1999999999999997, 3.5999999999999996], "#fff0c0", 0.09, 6, true);
  b.lamp("sb", [0, 3.1999999999999997, 8.399999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sb-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
