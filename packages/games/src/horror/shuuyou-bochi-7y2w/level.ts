import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 霊園の管理棟（x=-3〜3, z=0〜10）。区画図 kukakuzu、位置帳 ichichou、線香の箱 senkou、窓の外の墓石 bosekimado、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58584c");
  const wall = b.mat("#78786a");
  const ceil = b.mat("#383830");
  b.room("sb", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101010"), { locked: true, interactive: false });
  b.register("kukakuzu", b.box("kukakuzu", [1.6, 1.0, 0.05], [-2.9, 1.5, 4], b.mat("#e0d8c0")));
  b.register("ichichou", b.box("ichichou", [0.4, 0.04, 0.3], [0.5, 0.95, 3.5], b.mat("#e8e0c8")));
  b.register("senkou", b.box("senkou", [0.5, 0.3, 0.4], [2.4, 0.15, 4.5], b.mat("#a08040")));
  b.register("bosekimado", b.box("bosekimado", [2.4, 1.0, 0.1], [0, 1.6, 9.8], b.mat("#101820")));
  b.sign("sb-s", ["管理棟", "閉園　午後五時"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#808060", fg: "#ffffff" });
  b.lamp("sb", [0, 2.4, 3.0], "#c8d0b8", 0.09, 6, true);
  b.lamp("sb", [0, 2.4, 7.0], "#c8d0b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sansha", [1.6, 0, 8.4], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sansha2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
