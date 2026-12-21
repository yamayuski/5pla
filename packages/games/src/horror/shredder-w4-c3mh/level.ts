import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** オフィス最奥のシュレッダー室と廊下（x=-1.5〜1.5, z=0〜11）。シュレッダー shure, 書類箱 shorui, コピー機 copy, 掲示板 keiji, 廊下の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8b8b0");
  const wall = b.mat("#78786c");
  const ceil = b.mat("#d0d0c8");
  b.room("sh", [0, 0, 5.5], 3, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("shure", b.box("shure", [0.7, 1.0, 0.5], [-1.1, 0.5, 3], b.mat("#404040")));
  b.register("shorui", b.box("shorui", [0.5, 0.4, 0.4], [1.1, 0.2, 5], b.mat("#c8b080")));
  b.register("copy", b.box("copy", [0.8, 1.0, 0.6], [-1.1, 0.5, 7], b.mat("#d8d8d8")));
  b.register("keiji", b.box("keiji", [0.6, 0.8, 0.05], [1.45, 1.5, 9], b.mat("#d0a060")));
  b.sign("sh-s", ["部屋", "機密書類　細断　専用　　御一人で　作業"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#404040", fg: "#f8f8f0" });
  b.lamp("sh", [0, 2.4, 3.3], "#f0f0e0", 0.09, 6, true);
  b.lamp("sh", [0, 2.4, 7.699999999999999], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
