import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山裾の燻製小屋（x=-2〜2, z=0〜9）。燻煙槽 kunsei, 吊り棚 tsuri, 薪の山 maki, 温度計 ondo, 戸口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a2a");
  const wall = b.mat("#5a4a3a");
  const ceil = b.mat("#2a2018");
  b.room("kg", [0, 0, 4.5], 4, 9, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030202"), { locked: true, interactive: false });
  b.register("kunsei", b.box("kunsei", [1.2, 1.2, 1.2], [-1.2, 0.6, 3], b.mat("#3a2a20")));
  b.register("tsuri", b.box("tsuri", [0.2, 1.8, 1.6], [1.4, 0.9, 4.5], b.mat("#704830")));
  b.register("maki", b.box("maki", [1.0, 0.6, 0.6], [-1.4, 0.3, 6.5], b.mat("#806040")));
  b.register("ondo", b.box("ondo", [0.2, 0.3, 0.05], [1.9, 1.6, 7.5], b.mat("#d0d0c0")));
  b.sign("kg-s", ["燻製小屋", "火を絶やすべからず　戸は閉めること"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#e0a040", fg: "#1a1008" });
  b.lamp("kg", [0, 2.5999999999999996, 2.6999999999999997], "#ffb070", 0.09, 6, true);
  b.lamp("kg", [0, 2.5999999999999996, 6.3], "#ffb070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kg-hito", [0.0, 0, 7.6], { ...fig, cloth: "#0a0604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kg-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
