import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 商業施設バックヤードの搬入口通路（x=-2〜2, z=0〜11）。段ボールの山 danbo, 台車 daisha, 伝票の掲示板 denpyo, 冷蔵庫の扉 reizo, 通用口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#6a6a62");
  const ceil = b.mat("#2a2a28");
  b.room("hn", [0, 0, 5.5], 4, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("danbo", b.box("danbo", [1.2, 1.2, 0.9], [-1.2, 0.6, 2.8], b.mat("#b8955a")));
  b.register("daisha", b.box("daisha", [0.8, 0.9, 0.5], [1.3, 0.45, 5.0], b.mat("#506070")));
  b.register("denpyo", b.box("denpyo", [0.9, 0.7, 0.1], [-1.9, 1.5, 7.0], b.mat("#e8e4d0")));
  b.register("reizo", b.box("reizo", [0.9, 2.0, 0.6], [1.5, 1.0, 9.0], b.mat("#b0b8b8")));
  b.sign("hn-s", ["搬入口", "時間外の搬入は　受け付けません"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a2a28", fg: "#e8f0d0" });
  b.lamp("hn", [0, 2.5999999999999996, 3.3], "#e8f0d0", 0.09, 6, true);
  b.lamp("hn", [0, 2.5999999999999996, 7.699999999999999], "#e8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hn-hito", [0.0, 0, 9.8], { ...fig, cloth: "#050505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hn-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
