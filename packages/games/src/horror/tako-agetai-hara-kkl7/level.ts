import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川敷の管理小屋（x=-3〜3, z=0〜11）。糸巻き itomaki, 凧 tako, 風向計 kazaguruma, 掲示 keiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6258");
  const wall = b.mat("#7a7266");
  const ceil = b.mat("#2a2620");
  b.room("tk", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("itomaki", b.box("itomaki", [0.5, 0.5, 0.4], [-2.3, 0.8, 3], b.mat("#c0a060")));
  b.register("tako", b.box("tako", [0.9, 0.9, 0.05], [2.9, 1.4, 5], b.mat("#d03030")));
  b.register("kazaguruma", b.box("kazaguruma", [0.3, 0.5, 0.3], [-2.5, 1.4, 7.5], b.mat("#4080c0")));
  b.register("keiji", b.box("keiji", [0.5, 0.4, 0.04], [2.9, 1.5, 9], b.mat("#e0d8c0")));
  b.sign("tk-s", ["管理小屋", "凧揚げ　日没まで"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#4a4238", fg: "#fff0d0" });
  b.lamp("tk", [0, 2.4, 3.3], "#f0d8a8", 0.09, 6, true);
  b.lamp("tk", [0, 2.4, 7.699999999999999], "#f0d8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tako-hito", [-1.6, 0, 8.8], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tako-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
