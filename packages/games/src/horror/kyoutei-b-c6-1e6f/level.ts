import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 競艇場のスタンドと水面（x=-3〜3, z=0〜13）。電光掲示板 keiji, 券売窓口 mado, 観客席 seki, 水面の浮標 hyou, 場内の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#606870");
  const ceil = b.mat("#202428");
  b.room("kb", [0, 0, 6.5], 6, 13, 3.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("keiji", b.box("keiji", [2.0, 0.8, 0.1], [0.0, 2.4, 12.5], b.mat("#101820")));
  b.register("mado", b.box("mado", [1.2, 1.0, 0.3], [-2.4, 0.5, 3], b.mat("#807060")));
  b.register("seki", b.box("seki", [1.6, 0.5, 0.6], [1.6, 0.25, 6], b.mat("#404858")));
  b.register("hyou", b.box("hyou", [0.3, 0.3, 0.3], [-2.0, 0.15, 9], b.mat("#e04020")));
  b.sign("kb-s", ["スタンド", "場内放送には　応じないこと"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#202830", fg: "#e8f0e0" });
  b.lamp("kb", [0, 3.3, 3.9], "#e8f0e0", 0.09, 6, true);
  b.lamp("kb", [0, 3.3, 9.1], "#e8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 11.4], { ...fig, cloth: "#040506", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
