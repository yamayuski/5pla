import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山間の製茶工場（x=-3〜3, z=0〜13）。揉み機 momiki, 茶葉の籠 kago, 蒸し釜 mushi, 検品台 kenpin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a38");
  const wall = b.mat("#5a6a44");
  const ceil = b.mat("#1a2410");
  b.room("sc", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040602"), { locked: true, interactive: false });
  b.register("momiki", b.box("momiki", [1.4, 1.2, 0.8], [-1.8, 0.6, 3.5], b.mat("#708058")));
  b.register("kago", b.box("kago", [0.7, 0.5, 0.7], [2.3, 0.25, 5.5], b.mat("#a89048")));
  b.register("mushi", b.box("mushi", [1.0, 1.4, 1.0], [-2.0, 0.7, 9], b.mat("#808880")));
  b.register("kenpin", b.box("kenpin", [1.2, 0.9, 0.6], [2.2, 0.45, 10.8], b.mat("#c8c0a0")));
  b.sign("sc-s", ["事務所", "本日の荒茶　八十キロ"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2c3820", fg: "#f0ffc8" });
  b.lamp("sc", [0, 3.4, 3.9], "#d8f0a8", 0.09, 6, true);
  b.lamp("sc", [0, 3.4, 9.1], "#d8f0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seicha-hito", [-1.8, 0, 10.4], { ...fig, cloth: "#0c140a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seicha-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
