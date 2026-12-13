import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 依頼先の古い一戸建ての玄関と廊下（x=-3〜3, z=0〜12）。玄関扉 genkan, 鍵束 kagi, 靴箱 getabako, 表札 hyousatsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5048");
  const wall = b.mat("#6a6058");
  const ceil = b.mat("#221c18");
  b.room("kj", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060404"), { locked: true, interactive: false });
  b.register("genkan", b.box("genkan", [1.0, 2.0, 0.1], [-1.8, 1.0, 3], b.mat("#604030")));
  b.register("kagi", b.box("kagi", [0.3, 0.1, 0.2], [2.5, 0.9, 4.8], b.mat("#c0b060")));
  b.register("getabako", b.box("getabako", [1.0, 1.2, 0.4], [-2.4, 0.6, 8], b.mat("#705840")));
  b.register("hyousatsu", b.box("hyousatsu", [0.3, 0.15, 0.03], [2.9, 1.6, 9.5], b.mat("#d8c8a0")));
  b.sign("kj-s", ["玄関", "午前二時　開錠　承ります"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#382c20", fg: "#fff0d8" });
  b.lamp("kj", [0, 2.3, 3.5999999999999996], "#e8d0b0", 0.09, 6, true);
  b.lamp("kj", [0, 2.3, 8.399999999999999], "#e8d0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kagi-hito", [1.6, 0, 9.4], { ...fig, cloth: "#140c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kagi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
