import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉院後の歯科医院（x=-2〜2, z=0〜12）。待合ソファ sofa, 受付 uketsuke, 診察台 shinsatsu, 器具棚 kigu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8e0e0");
  const wall = b.mat("#707880");
  const ceil = b.mat("#0a0c10");
  b.room("sb", [0, 0, 6.0], 4, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("sofa", b.box("sofa", [1.4, 0.5, 0.6], [-1.4, 0.25, 3.0], b.mat("#306070")));
  b.register("uketsuke", b.box("uketsuke", [1.6, 1.0, 0.6], [1.2, 0.5, 5.0], b.mat("#c8c8c8")));
  b.register("shinsatsu", b.box("shinsatsu", [0.7, 0.9, 1.6], [-1.2, 0.45, 8.0], b.mat("#a0b0b8")));
  b.register("kigu", b.box("kigu", [0.6, 1.4, 0.4], [1.7, 0.7, 10.0], b.mat("#909898")));
  b.sign("sb-s", ["歯科医院", "本日の　診療は　終了しました"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0c10", fg: "#e0f0ff" });
  b.lamp("sb", [0, 2.4, 3.5999999999999996], "#e0f0ff", 0.09, 6, true);
  b.lamp("sb", [0, 2.4, 8.399999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sb-hito", [0.0, 0, 9.5], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
