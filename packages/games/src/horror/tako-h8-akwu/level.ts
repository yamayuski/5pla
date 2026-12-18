import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川敷の草地（x=-4〜4, z=0〜15）。糸巻き ito, 凧の骨 hone, 土手のベンチ bench, 風向旗 hata。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506048");
  const wall = b.mat("#a0a8a8");
  const ceil = b.mat("#3c4430");
  b.room("tkk", [0, 0, 7.5], 8, 15, 5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a14"), { locked: true, interactive: false });
  b.register("ito", b.box("ito", [0.4, 0.5, 0.4], [-2.5, 0.25, 3], b.mat("#d0b860")));
  b.register("hone", b.box("hone", [1.2, 0.1, 1.2], [2.5, 0.05, 5.5], b.mat("#c8b080")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.4], [-3, 0.25, 8], b.mat("#705838")));
  b.register("hata", b.box("hata", [0.1, 3.0, 0.1], [3, 1.5, 11], b.mat("#e04040")));
  b.sign("tkk-s", ["河川敷", "夕暮れに　凧を　揚げるな　上から　見られる"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#303828", fg: "#f0e8c0" });
  b.lamp("tkk", [0, 4.8, 4.5], "#e0c890", 0.09, 6, true);
  b.lamp("tkk", [0, 4.8, 10.5], "#e0c890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tkk-hito", [0.0, 0, 13.2], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tkk-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
