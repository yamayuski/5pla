import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 築五十年の戸建ての居間と廊下（x=-1.8〜1.8, z=0〜11）。壁紙 kabe, 戸棚 todana, 柱 hashira, 脚立 kyatatsu, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a088");
  const wall = b.mat("#8a7a60");
  const ceil = b.mat("#6a5c48");
  b.room("nk", [0, 0, 5.5], 3.6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3.6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("kabe", b.box("kabe", [0.05, 1.8, 1.0], [-1.75, 1.0, 3], b.mat("#c8b898")));
  b.register("todana", b.box("todana", [0.9, 1.8, 0.4], [1.3, 0.9, 5], b.mat("#604830")));
  b.register("hashira", b.box("hashira", [0.2, 2.4, 0.2], [-1.2, 1.2, 7.5], b.mat("#5a4028")));
  b.register("kyatatsu", b.box("kyatatsu", [0.5, 1.2, 0.5], [1.2, 0.6, 9], b.mat("#c0c0c0")));
  b.sign("nk-s", ["居間", "リフォーム前　現況確認用　立入注意"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#807040", fg: "#fffbe0" });
  b.lamp("nk", [0, 2.3, 3.3], "#ffe8c0", 0.09, 6, true);
  b.lamp("nk", [0, 2.3, 7.699999999999999], "#ffe8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nk-hito", [0.0, 0, 9.6], { ...fig, cloth: "#1a1410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
