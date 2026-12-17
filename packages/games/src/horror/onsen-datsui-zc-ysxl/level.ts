import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 共同浴場の脱衣所（x=-3〜3, z=0〜9）。脱衣籠 kago2, 体重計 taijuu, 扇風機 senpuuki, 鏡 kagami, 出入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a88a60");
  const wall = b.mat("#b89a70");
  const ceil = b.mat("#4a3a20");
  b.room("ot", [0, 0, 4.5], 6, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("kago2", b.box("kago2", [2.0, 0.4, 0.5], [-1.8, 0.4, 2.5], b.mat("#c0a060")));
  b.register("taijuu", b.box("taijuu", [0.5, 0.1, 0.5], [2.0, 0.05, 4.0], b.mat("#e0e0e0")));
  b.register("senpuuki", b.box("senpuuki", [0.4, 1.4, 0.4], [-2.4, 0.7, 5.5], b.mat("#a0a0a0")));
  b.register("kagami", b.box("kagami", [1.4, 1.0, 0.05], [0.0, 1.5, 8.8], b.mat("#c0d0e0")));
  b.sign("ot-s", ["脱衣所", "衣類は　脱衣籠へ　（貴重品は　お預けください）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#503820", fg: "#fff0d0" });
  b.lamp("ot", [0, 2.5999999999999996, 2.6999999999999997], "#ffe8c0", 0.09, 6, true);
  b.lamp("ot", [0, 2.5999999999999996, 6.3], "#ffe8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ot-hito", [0.0, 0, 7.2], { ...fig, cloth: "#06040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ot-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
