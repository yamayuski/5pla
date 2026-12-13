import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 稲刈り後の田んぼ道と見張り小屋（x=-3〜3, z=0〜12）。鳴子の綱 naruko, 見張り台 yagura, 干した稲束 ine, 提灯 chochin2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706848");
  const wall = b.mat("#807858");
  const ceil = b.mat("#2c2818");
  b.room("nt", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a10"), { locked: true, interactive: false });
  b.register("naruko", b.box("naruko", [2.4, 0.05, 0.05], [-1.2, 1.6, 3], b.mat("#a08850")));
  b.register("yagura", b.box("yagura", [1.0, 1.4, 1.0], [2.4, 0.7, 5], b.mat("#705838")));
  b.register("ine", b.box("ine", [0.8, 1.4, 0.8], [-2.4, 0.7, 7.5], b.mat("#c0a860")));
  b.register("chochin2", b.box("chochin2", [0.4, 0.5, 0.4], [2.6, 1.6, 9.5], b.mat("#d04030")));
  b.sign("nt-s", ["見張り小屋", "鳴子　二十本　異常なし"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#504828", fg: "#fff0c0" });
  b.lamp("nt", [0, 2.4, 3.5999999999999996], "#f0d890", 0.09, 6, true);
  b.lamp("nt", [0, 2.4, 8.399999999999999], "#f0d890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("naruko-hito", [1.6, 0, 9.8], { ...fig, cloth: "#202418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("naruko-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
