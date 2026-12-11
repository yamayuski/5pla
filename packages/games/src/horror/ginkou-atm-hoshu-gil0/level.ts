import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** コンビニATMのバックヤード（x=-2〜2, z=0〜9）。ATM裏扉 atm-ura、現金カセット cassette、取引明細 meisai、防犯モニター monitor3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6c7078");
  const wall = b.mat("#8c9098");
  const ceil = b.mat("#505460");
  b.room("at", [0, 0, 4.5], 4, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181a20"), { locked: true, interactive: false });
  b.register("atm-ura", b.box("atm-ura", [1.4, 1.8, 0.5], [-1.2, 0.9, 4], b.mat("#506078")));
  b.register("cassette", b.box("cassette", [0.5, 0.3, 0.4], [1.6, 0.95, 3], b.mat("#c0c8d0")));
  b.register("meisai", b.box("meisai", [0.3, 0.04, 0.4], [1.6, 0.95, 5], b.mat("#f0f0e8")));
  b.register("monitor3", b.box("monitor3", [0.8, 0.5, 0.1], [0, 1.8, 8.8], b.mat("#101820")));
  b.sign("at-s", ["バックヤード", "現金補充　二名体制"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#2080c0", fg: "#ffffff" });
  b.lamp("at", [0, 2.3, 2.6999999999999997], "#d0e8f0", 0.09, 6, true);
  b.lamp("at", [0, 2.3, 6.3], "#d0e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku13", [1.2, 0, 7.6], { ...fig, cloth: "#383840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku14", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
