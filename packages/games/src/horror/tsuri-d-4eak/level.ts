import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い旅館の二階廊下（x=-1.5〜1.5, z=0〜14）。非常口誘導灯 hijoto, 襖 fusuma, 自動販売機 jihan, 浴衣の籠 kago, 階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8a68");
  const wall = b.mat("#7a6a4a");
  const ceil = b.mat("#20180e");
  b.room("rk", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("hijoto", b.box("hijoto", [0.4, 0.2, 0.1], [0.0, 2.2, 2.0], b.mat("#40c060")));
  b.register("fusuma", b.box("fusuma", [0.1, 1.8, 1.2], [-1.4, 0.9, 5.0], b.mat("#e8dcc0")));
  b.register("jihan", b.box("jihan", [0.6, 1.6, 0.5], [1.2, 0.8, 8.0], b.mat("#d0d0d8")));
  b.register("kago", b.box("kago", [0.5, 0.4, 0.5], [-1.2, 0.2, 10.8], b.mat("#a08050")));
  b.sign("rk-s", ["廊下", "お静かに　他のお客様の　ご迷惑に　なります"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#20180e", fg: "#ffe0a8" });
  b.lamp("rk", [0, 2.4, 4.2], "#ffe0a8", 0.09, 6, true);
  b.lamp("rk", [0, 2.4, 9.799999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rk-hito", [0.0, 0, 12.4], { ...fig, cloth: "#050301", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
