import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉鎖前の縫製工場（x=-3〜3, z=0〜13）。ミシン mishin, 型紙 katagami, 糸巻き ito, 裁ち台 tachi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6058");
  const wall = b.mat("#7a7068");
  const ceil = b.mat("#2a241c");
  b.room("hk", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("mishin", b.box("mishin", [1.0, 0.9, 0.6], [-2.0, 0.45, 3], b.mat("#304048")));
  b.register("katagami", b.box("katagami", [0.8, 0.05, 0.6], [2.2, 1.0, 5], b.mat("#d8c8a0")));
  b.register("ito", b.box("ito", [0.2, 0.3, 0.2], [-2.5, 0.8, 8], b.mat("#c02020")));
  b.register("tachi", b.box("tachi", [1.2, 0.9, 0.8], [2.0, 0.45, 10], b.mat("#907850")));
  b.sign("hk-s", ["縫製ライン", "本日の納品　百二十着"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#403830", fg: "#fff0e0" });
  b.lamp("hk", [0, 3.1999999999999997, 3.9], "#ffe8d0", 0.09, 6, true);
  b.lamp("hk", [0, 3.1999999999999997, 9.1], "#ffe8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hosei-hito", [-1.8, 0, 10.2], { ...fig, cloth: "#18120c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hosei-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
