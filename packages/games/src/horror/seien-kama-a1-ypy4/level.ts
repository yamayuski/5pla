import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製塩所の煮詰め棟（x=-3〜3, z=0〜12）。煮詰め釜 kama, 塩の山 shio, 薪棚 maki, 濃縮タンク tank, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8678");
  const wall = b.mat("#9a9688");
  const ceil = b.mat("#3a3630");
  b.room("sk", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("kama", b.box("kama", [1.8, 0.8, 1.8], [-1.8, 0.4, 3], b.mat("#505860")));
  b.register("shio", b.box("shio", [1.2, 0.9, 1.2], [2.0, 0.45, 5], b.mat("#e8e8e0")));
  b.register("maki", b.box("maki", [0.8, 1.4, 0.5], [-2.5, 0.7, 7.5], b.mat("#6a4a28")));
  b.register("tank", b.box("tank", [0.9, 1.8, 0.9], [2.1, 0.9, 9.5], b.mat("#7090a0")));
  b.sign("sk-s", ["煮詰め棟", "火を　絶やすな　人数を　数えよ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#504030", fg: "#ffe8c0" });
  b.lamp("sk", [0, 3.0, 3.5999999999999996], "#ffd8a0", 0.09, 6, true);
  b.lamp("sk", [0, 3.0, 8.399999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
