import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中学校の職員室（x=-3.5〜3.5, z=0〜12）。当直日誌 nisshi, 鍵の棚 kagi, 教員の机 tsukue, コピー機 kopi, 廊下の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b8a0");
  const wall = b.mat("#d0c8b0");
  const ceil = b.mat("#807860");
  b.room("sk", [0, 0, 6.0], 7, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("nisshi", b.box("nisshi", [0.5, 0.1, 0.4], [-2.0, 0.9, 3], b.mat("#f0f0e0")));
  b.register("kagi", b.box("kagi", [1.0, 1.2, 0.2], [3.2, 1.2, 5], b.mat("#707070")));
  b.register("tsukue", b.box("tsukue", [1.6, 0.8, 0.8], [-2.0, 0.4, 7.5], b.mat("#907850")));
  b.register("kopi", b.box("kopi", [0.8, 1.0, 0.6], [2.5, 0.5, 10], b.mat("#d0d0d0")));
  b.sign("sk-s", ["職員室", "当直者は　見回り後　日誌に　記入すること"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#605030", fg: "#fff0c8" });
  b.lamp("sk", [0, 2.5999999999999996, 3.5999999999999996], "#f0f0d8", 0.09, 6, true);
  b.lamp("sk", [0, 2.5999999999999996, 8.399999999999999], "#f0f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
