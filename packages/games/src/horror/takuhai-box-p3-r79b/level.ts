import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションのエントランス（x=-3〜3, z=0〜11）。宅配ロッカー rokka, 郵便受け post, エレベーター elev, 管理人室の窓 madoguchi, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0b0a8");
  const wall = b.mat("#c0c0b8");
  const ceil = b.mat("#606058");
  b.room("tk2", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("rokka", b.box("rokka", [2.0, 1.8, 0.5], [-2.5, 0.9, 4], b.mat("#808890")));
  b.register("post", b.box("post", [1.4, 1.0, 0.3], [2.7, 0.9, 6], b.mat("#a0a0a0")));
  b.register("elev", b.box("elev", [1.2, 2.2, 0.2], [-2.0, 1.1, 9], b.mat("#909090")));
  b.register("madoguchi", b.box("madoguchi", [1.0, 0.8, 0.1], [2.9, 1.3, 8], b.mat("#d0d0c0")));
  b.sign("tk2-s", ["エントランス", "宅配物は　ロッカーに　お届けします"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#404858", fg: "#f0f8ff" });
  b.lamp("tk2", [0, 2.8, 3.3], "#f0f8ff", 0.09, 6, true);
  b.lamp("tk2", [0, 2.8, 7.699999999999999], "#f0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk2-hito", [0.0, 0, 9.6], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk2-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
