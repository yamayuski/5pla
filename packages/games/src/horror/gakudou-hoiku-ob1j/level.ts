import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学童保育の教室（x=-3.5〜3.5, z=0〜12）。工作の棚 kosaku、時計 tokei2、連絡帳 renraku、おもちゃ箱 omocha、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b890");
  const wall = b.mat("#e8dcc0");
  const ceil = b.mat("#f0e8d8");
  b.room("gh", [0, 0, 6.0], 7, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#a08860"), { locked: true, interactive: false });
  b.register("kosaku", b.box("kosaku", [0.5, 1.4, 2.4], [-3.2, 0.7, 4.5], b.mat("#d8b888")));
  b.register("tokei2", b.cylinder("tokei2", 0.3, 0.05, [3.4, 2.0, 5], b.mat("#e8e8e0")));
  b.register("renraku", b.box("renraku", [0.5, 0.05, 0.4], [1.0, 0.8, 7], b.mat("#e8c8c8")));
  b.register("omocha", b.box("omocha", [1.2, 0.6, 0.8], [-2.5, 0.3, 9.5], b.mat("#e0a040")));
  b.sign("gh-s", ["きょうの　おやくそく", "ひとりで　かえらない"], [0.9, 0.5], [0, 2.1, 11.9], Math.PI, { bg: "#f0e0a0", fg: "#a03020" });
  b.lamp("gh", [0, 2.5, 4], "#fff0d8", 0.2, 7, true);
  b.lamp("gh", [0, 2.5, 9], "#ffe8d0", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo3", [2.4, 0, 8.5], { ...fig, cloth: "#c8a070", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ohaha", [0, 0, 11.0], { ...fig, cloth: "#483838", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
