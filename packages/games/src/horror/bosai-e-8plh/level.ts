import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い団地の敷地内にある給水塔の階段と屋上（x=-2〜2, z=0〜12）。階段 kaidan, 水位表示 suii, バルブ barubu, 点検扉 tenken, 地上の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808078");
  const wall = b.mat("#606058");
  const ceil = b.mat("#080806");
  b.room("bs", [0, 0, 6.0], 4, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("kaidan", b.box("kaidan", [1.6, 1.0, 2.4], [-1.0, 0.5, 3.0], b.mat("#706860")));
  b.register("suii", b.box("suii", [0.6, 1.0, 0.2], [1.6, 1.6, 5.4], b.mat("#608090")));
  b.register("barubu", b.box("barubu", [0.5, 0.5, 0.5], [-1.4, 0.9, 8.0], b.mat("#a03020")));
  b.register("tenken", b.box("tenken", [0.8, 1.8, 0.2], [1.2, 0.9, 10.6], b.mat("#605850")));
  b.sign("bs-s", ["給水塔", "立入禁止　管理　組合　以外　入るな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#080806", fg: "#d8e0c0" });
  b.lamp("bs", [0, 3.1999999999999997, 3.5999999999999996], "#d8e0c0", 0.09, 6, true);
  b.lamp("bs", [0, 3.1999999999999997, 8.399999999999999], "#d8e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bs-hito", [0.0, 0, 10.0], { ...fig, cloth: "#010100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bs-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
