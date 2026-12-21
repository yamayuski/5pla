import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学の恒温室（x=-2.5〜2.5, z=0〜10）。記録計 kirokukei、培養器 baiyouki、白衣 hakui、観察窓 kansatsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8d0");
  const wall = b.mat("#dce4e8");
  const ceil = b.mat("#b0b8c0");
  b.room("kr", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#506068"), { locked: true, interactive: false });
  b.register("kirokukei", b.box("kirokukei", [0.6, 0.5, 0.3], [-2.2, 1.2, 4], b.mat("#b0b0a8")));
  b.register("baiyouki", b.box("baiyouki", [0.9, 1.2, 0.7], [2.0, 0.6, 5.5], b.mat("#e0e0e0")));
  b.register("hakui", b.box("hakui", [0.5, 1.2, 0.1], [-2.4, 1.3, 7.5], b.mat("#f0f0f0")));
  b.register("kansatsu", b.box("kansatsu", [1.2, 0.8, 0.05], [0, 1.5, 9.85], b.mat("#304050")));
  b.sign("kk2-s", ["恒温室　18℃", "長時間の滞在禁止"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#d0e8f0", fg: "#104060" });
  b.lamp("kr", [0, 2.4, 3], "#e8f4f8", 0.1, 5, true);
  b.lamp("kr", [0, 2.4, 7], "#e0eef4", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kenkyu", [1.6, 0, 8.8], { ...fig, cloth: "#d8d8d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kenkyu2", [0, 0, 9.2], { ...fig, cloth: "#d0d0d0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
