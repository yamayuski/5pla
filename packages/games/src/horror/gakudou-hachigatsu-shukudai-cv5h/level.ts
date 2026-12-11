import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学童保育室（x=-3〜3, z=0〜10）。宿題のノート note、ランドセルの棚 randoseru、黒板 kokuban、時計 tokeiG、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0a070");
  const wall = b.mat("#e0c090");
  const ceil = b.mat("#806040");
  b.room("gd", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2a1c0c"), { locked: true, interactive: false });
  b.register("note", b.box("note", [0.4, 0.05, 0.3], [-1.8, 0.75, 3], b.mat("#f0e8d0")));
  b.register("randoseru", b.box("randoseru", [1.6, 0.8, 0.4], [-2.4, 0.4, 7], b.mat("#a03030")));
  b.register("kokuban", b.box("kokuban", [2.4, 1.0, 0.05], [0.5, 1.5, 9.8], b.mat("#2a4a38")));
  b.register("tokeiG", b.box("tokeiG", [0.3, 0.3, 0.1], [2.9, 2.0, 5], b.mat("#e0e0d0")));
  b.sign("gd-s", ["学童", "宿題が終わったら　お迎え"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d08040", fg: "#ffffff" });
  b.lamp("gd", [0, 2.4, 3.0], "#ffe0a8", 0.09, 6, true);
  b.lamp("gd", [0, 2.4, 7.0], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomoG", [1.6, 0, 7.6], { ...fig, cloth: "#806040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomoG2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
