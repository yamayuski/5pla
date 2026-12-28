import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山中の小さな神社の拝殿（x=-2.5〜2.5, z=0〜12）。賽銭箱 saisen, 鈴 suzu, 供え物 sonae, 御簾 misu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5038");
  const wall = b.mat("#281c10");
  const ceil = b.mat("#05050a");
  b.room("hd", [0, 0, 6.0], 5, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("saisen", b.box("saisen", [1.0, 0.6, 0.6], [0.0, 0.3, 2.5], b.mat("#503820")));
  b.register("suzu", b.box("suzu", [0.3, 0.3, 0.3], [0.0, 2.2, 1.5], b.mat("#c0a040")));
  b.register("sonae", b.box("sonae", [0.5, 0.5, 0.5], [-1.8, 0.25, 7.0], b.mat("#d8d0c0")));
  b.register("misu", b.box("misu", [2.0, 1.8, 0.1], [0.0, 1.5, 11.5], b.mat("#706040")));
  b.sign("hd-s", ["拝殿", "土足厳禁　靴を　脱いで　ください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#05050a", fg: "#ffd8a0" });
  b.lamp("hd", [0, 2.8, 3.5999999999999996], "#ffd8a0", 0.09, 6, true);
  b.lamp("hd", [0, 2.8, 8.399999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hd-hito", [0.0, 0, 9.0], { ...fig, cloth: "#050505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hd-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
