import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山裾の製材所（x=-3〜3, z=0〜14）。丸鋸 maruno, 原木 genboku, 製材品 seizai, おが屑の山 ogakuzu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a4c");
  const ceil = b.mat("#2a2010");
  b.room("sz", [0, 0, 7.0], 6, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("maruno", b.box("maruno", [1.0, 1.0, 0.3], [-1.8, 0.8, 3.5], b.mat("#8a8a90")));
  b.register("genboku", b.box("genboku", [0.6, 0.6, 2.4], [2.4, 0.3, 6], b.mat("#705028")));
  b.register("seizai", b.box("seizai", [1.0, 0.5, 0.5], [-2.0, 0.25, 9], b.mat("#c8a068")));
  b.register("ogakuzu", b.box("ogakuzu", [1.2, 0.5, 1.0], [2.0, 0.25, 11], b.mat("#d8b878")));
  b.sign("sz-s", ["事務所", "本日の挽き　三十本"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#40301c", fg: "#fff0c8" });
  b.lamp("sz", [0, 3.8, 4.2], "#ffd890", 0.09, 6, true);
  b.lamp("sz", [0, 3.8, 9.799999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seizai-hito", [-1.8, 0, 11.4], { ...fig, cloth: "#18100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seizai-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
