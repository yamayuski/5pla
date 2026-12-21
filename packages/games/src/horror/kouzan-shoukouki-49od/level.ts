import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鉱山の昇降機小屋（x=-3〜3, z=0〜12）。ケージ cage2, 巻上機 makiage, 安全灯 lamp2, 入坑札 nyukou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#503c30");
  const wall = b.mat("#6a5242");
  const ceil = b.mat("#241810");
  b.room("kz", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("cage2", b.box("cage2", [1.4, 2.0, 1.4], [-1.8, 1.0, 3.5], b.mat("#606060")));
  b.register("makiage", b.box("makiage", [1.2, 1.0, 1.0], [2.3, 0.5, 5], b.mat("#504840")));
  b.register("lamp2", b.box("lamp2", [0.3, 0.3, 0.3], [-2.5, 1.2, 8], b.mat("#d0a030")));
  b.register("nyukou", b.box("nyukou", [0.8, 0.7, 0.1], [2.9, 1.6, 9], b.mat("#c8b890")));
  b.sign("kz-s", ["昇降機", "入坑　禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a06020", fg: "#fff0d0" });
  b.lamp("kz", [0, 3.1999999999999997, 3.5999999999999996], "#ffc070", 0.09, 6, true);
  b.lamp("kz", [0, 3.1999999999999997, 8.399999999999999], "#ffc070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kofu-k", [1.6, 0, 9.8], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kofu-k2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
