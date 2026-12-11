import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 堀端の見張り番小屋（x=-2.5〜2.5, z=0〜10）。通行帳 tsuukou、提灯 chouchin2、窓から見る橋 hashi、水桶 oke、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403c34");
  const wall = b.mat("#5a5446");
  const ceil = b.mat("#2c2820");
  b.room("kp", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100c08"), { locked: true, interactive: false });
  b.register("tsuukou", b.box("tsuukou", [0.5, 0.04, 0.4], [0.6, 0.85, 3.5], b.mat("#d8c898")));
  b.register("chouchin2", b.cylinder("chouchin2", 0.18, 0.35, [-2.0, 1.4, 5], b.mat("#d06020")));
  b.register("hashi", b.box("hashi", [2.0, 1.0, 0.05], [0, 1.5, 9.85], b.mat("#182028")));
  b.register("oke", b.cylinder("oke", 0.25, 0.4, [2.0, 0.2, 6], b.mat("#785830")));
  b.sign("kp-s", ["橋番所", "日暮れ後　通行手形"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#d8c8a0", fg: "#302010" });
  b.lamp("kp", [0, 2.3, 3], "#e0a860", 0.1, 5, true);
  b.lamp("kp", [0, 2.3, 7], "#d8a058", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuukounin", [1.7, 0, 8.4], { ...fig, cloth: "#2c2820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kappa2", [0, 0, 9.2], { ...fig, cloth: "#0c1410", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
