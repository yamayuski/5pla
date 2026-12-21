import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** コンビニのバックヤード（x=-3〜3, z=0〜11）。電子レンジ renji, 検品台 kenpin, モニター monitaa, 在庫棚 zaiko, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9aa890");
  const wall = b.mat("#a8b6a0");
  const ceil = b.mat("#505848");
  b.room("dc", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030403"), { locked: true, interactive: false });
  b.register("renji", b.box("renji", [0.7, 0.5, 0.5], [-2.4, 1.0, 2.5], b.mat("#e0e0d8")));
  b.register("kenpin", b.box("kenpin", [1.6, 0.9, 0.8], [1.2, 0.45, 5], b.mat("#b8b8a8")));
  b.register("monitaa", b.box("monitaa", [0.7, 0.5, 0.1], [2.9, 1.5, 7], b.mat("#101810")));
  b.register("zaiko", b.box("zaiko", [1.6, 1.8, 0.5], [-2.2, 0.9, 8.5], b.mat("#808878")));
  b.sign("dc-s", ["バックヤード", "廃棄は　チルドから　先に"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304028", fg: "#d8ffd0" });
  b.lamp("dc", [0, 2.3, 3.3], "#f0fff0", 0.09, 6, true);
  b.lamp("dc", [0, 2.3, 7.699999999999999], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dc-hito", [0.0, 0, 9.4], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dc-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
