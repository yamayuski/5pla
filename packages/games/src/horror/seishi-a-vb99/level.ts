import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃工場の糸繰り場（x=-3〜3, z=0〜12）。煮繭の釜 kama, 糸巻きの枠 waku, 作業日誌 nisshi, 柱時計 tokei, 事務所への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8068");
  const wall = b.mat("#6a604a");
  const ceil = b.mat("#1e1a12");
  b.room("ss", [0, 0, 6.0], 6, 12, 3.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("kama", b.box("kama", [1.2, 0.9, 1.2], [-2.0, 0.45, 3.0], b.mat("#5a4a38")));
  b.register("waku", b.box("waku", [1.0, 1.4, 0.4], [2.2, 0.7, 5.2], b.mat("#8a7a58")));
  b.register("nisshi", b.box("nisshi", [0.5, 0.1, 0.4], [-2.2, 0.9, 7.6], b.mat("#d8d0b0")));
  b.register("tokei", b.box("tokei", [0.5, 0.9, 0.2], [2.6, 2.0, 9.4], b.mat("#5a4028")));
  b.sign("ss-s", ["糸繰り場", "私語厳禁　糸を　切らさぬこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1e1a12", fg: "#f0e8c0" });
  b.lamp("ss", [0, 3.5999999999999996, 3.5999999999999996], "#f0e8c0", 0.09, 6, true);
  b.lamp("ss", [0, 3.5999999999999996, 8.399999999999999], "#f0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ss-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ss-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
