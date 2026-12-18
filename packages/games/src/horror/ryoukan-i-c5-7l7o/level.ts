import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の廊下と客室（x=-2〜2, z=0〜13）。内線電話 naisen, 布団 futon, 床の間 tokonoma, 浴衣掛け yukata, 客室の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706048");
  const wall = b.mat("#807058");
  const ceil = b.mat("#2c241a");
  b.room("ri", [0, 0, 6.5], 4, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("naisen", b.box("naisen", [0.3, 0.2, 0.3], [-1.8, 0.8, 3], b.mat("#202020")));
  b.register("futon", b.box("futon", [1.2, 0.2, 2.0], [1.0, 0.1, 5], b.mat("#d8d0c0")));
  b.register("tokonoma", b.box("tokonoma", [1.0, 1.6, 0.2], [-1.5, 0.8, 8], b.mat("#806040")));
  b.register("yukata", b.box("yukata", [0.4, 1.4, 0.1], [1.9, 1.0, 10], b.mat("#304070")));
  b.sign("ri-s", ["客室", "客室の　内線は　十二番のみ"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#403020", fg: "#f8e8c0" });
  b.lamp("ri", [0, 2.4, 3.9], "#f0dcb0", 0.09, 6, true);
  b.lamp("ri", [0, 2.4, 9.1], "#f0dcb0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ri-hito", [0.0, 0, 11.4], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ri-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
