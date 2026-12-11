import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 銀行の夜間金庫室（x=-2〜2, z=0〜9）。夜間金庫 yakan、預入袋 fukuro3、ATM atm2、大型金庫扉 kinkodoa、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605850");
  const wall = b.mat("#807868");
  const ceil = b.mat("#403830");
  b.room("kn", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14100c"), { locked: true, interactive: false });
  b.register("yakan", b.box("yakan", [0.8, 1.2, 0.5], [-1.5, 0.6, 3], b.mat("#505860")));
  b.register("fukuro3", b.box("fukuro3", [0.5, 0.1, 0.4], [0.5, 0.95, 3.5], b.mat("#c0b890")));
  b.register("atm2", b.box("atm2", [0.8, 1.6, 0.6], [1.6, 0.8, 5.5], b.mat("#404850")));
  b.register("kinkodoa", b.box("kinkodoa", [1.6, 2.0, 0.3], [0, 1.0, 8.7], b.mat("#606068")));
  b.sign("kn-s", ["夜間金庫", "預入は　翌営業日"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#406080", fg: "#ffffff" });
  b.lamp("kn", [0, 2.4, 2.6999999999999997], "#d8d0b0", 0.09, 6, true);
  b.lamp("kn", [0, 2.4, 6.3], "#d8d0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gyoin", [0.0, 0, 7.2], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gyoin2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
