import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 斎場の控室（x=-3〜3, z=0〜12）。祭壇 saidan, 線香立て senko, 座布団 zabuton, 湯呑み yunomi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706a60");
  const wall = b.mat("#908a7c");
  const ceil = b.mat("#38342c");
  b.room("sg", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0a08"), { locked: true, interactive: false });
  b.register("saidan", b.box("saidan", [1.6, 1.2, 0.6], [-1.6, 0.6, 3], b.mat("#383030")));
  b.register("senko", b.box("senko", [0.3, 0.2, 0.3], [2.4, 0.9, 4.5], b.mat("#a09070")));
  b.register("zabuton", b.box("zabuton", [1.2, 0.1, 1.2], [-2.0, 0.05, 7.5], b.mat("#604860")));
  b.register("yunomi", b.box("yunomi", [0.2, 0.12, 0.2], [2.5, 0.95, 9], b.mat("#d0c8b0")));
  b.sign("sg-s", ["控室", "通夜　準備中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#404040", fg: "#f0f0f0" });
  b.lamp("sg", [0, 2.8, 3.5999999999999996], "#fff0d0", 0.09, 6, true);
  b.lamp("sg", [0, 2.8, 8.399999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kofuku-h", [1.6, 0, 9.8], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kofuku-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
