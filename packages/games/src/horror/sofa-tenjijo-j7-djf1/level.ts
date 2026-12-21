import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 家具店のモデルルーム（x=-3.5〜3.5, z=0〜14）。ソファ sofa, ダイニング dainingu, テレビ terebi, 観葉植物 kanyou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b0a0");
  const wall = b.mat("#d0c0b0");
  const ceil = b.mat("#605448");
  b.room("ss", [0, 0, 7.0], 7, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("sofa", b.box("sofa", [2.2, 0.8, 0.9], [0, 0.4, 3], b.mat("#807868")));
  b.register("dainingu", b.box("dainingu", [1.6, 0.8, 1.0], [-2.4, 0.4, 6.5], b.mat("#a08868")));
  b.register("terebi", b.box("terebi", [1.4, 0.8, 0.1], [2.5, 0.7, 8], b.mat("#101214")));
  b.register("kanyou", b.box("kanyou", [0.5, 1.6, 0.5], [-3.0, 0.8, 11], b.mat("#305028")));
  b.sign("ss-s", ["モデルルーム", "展示品　お座りください"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#605040", fg: "#fff0d8" });
  b.lamp("ss", [0, 3.0, 4.2], "#ffe8d0", 0.09, 6, true);
  b.lamp("ss", [0, 3.0, 9.799999999999999], "#ffe8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ss-hito", [0.0, 0, 12.4], { ...fig, cloth: "#080604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ss-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
