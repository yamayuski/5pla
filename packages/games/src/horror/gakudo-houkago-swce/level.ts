import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学童保育室（x=-3〜3, z=0〜11）。名簿 meibo, 連絡帳 renraku, 時計 tokei, おもちゃ箱 omocha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0b898");
  const wall = b.mat("#e8d4b8");
  const ceil = b.mat("#907858");
  b.room("gh", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1408"), { locked: true, interactive: false });
  b.register("meibo", b.box("meibo", [0.4, 0.05, 0.3], [-2.5, 0.95, 3], b.mat("#e0e0d0")));
  b.register("renraku", b.box("renraku", [0.3, 0.05, 0.2], [2.4, 0.9, 4.5], b.mat("#a0c0e0")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.1], [-2.8, 2.2, 8], b.mat("#f0f0e0")));
  b.register("omocha", b.box("omocha", [0.9, 0.5, 0.7], [2.3, 0.25, 8.5], b.mat("#c08040")));
  b.sign("gh-s", ["保育室", "お迎え　午後六時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c08840", fg: "#fff4d8" });
  b.lamp("gh", [0, 2.5999999999999996, 3.3], "#ffe0a0", 0.09, 6, true);
  b.lamp("gh", [0, 2.5999999999999996, 7.699999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gakudo-kodomo", [1.7, 0, 8.8], { ...fig, cloth: "#605040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gakudo-kodomo2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
