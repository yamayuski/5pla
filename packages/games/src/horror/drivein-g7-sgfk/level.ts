import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉店したドライブインの店内（x=-3〜3, z=0〜12）。ジュークボックス juke, カウンター counter, 食品サンプル sample, 公衆電話 denwa。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706048");
  const wall = b.mat("#605038");
  const ceil = b.mat("#2c2418");
  b.room("di", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("juke", b.box("juke", [0.8, 1.5, 0.5], [-2.5, 0.75, 3], b.mat("#a04030")));
  b.register("counter", b.box("counter", [3.0, 1.0, 0.6], [0, 0.5, 6], b.mat("#604830")));
  b.register("sample", b.box("sample", [0.4, 0.3, 0.4], [1.0, 1.15, 6], b.mat("#e0b060")));
  b.register("denwa", b.box("denwa", [0.3, 0.5, 0.3], [2.6, 1.2, 9], b.mat("#406040")));
  b.sign("di-s", ["ドライブイン", "本日　貸切　（営業中）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#302010", fg: "#f0c880" });
  b.lamp("di", [0, 2.8, 3.5999999999999996], "#e8c080", 0.09, 6, true);
  b.lamp("di", [0, 2.8, 8.399999999999999], "#e8c080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("di-hito", [0.0, 0, 10.4], { ...fig, cloth: "#080500", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("di-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
