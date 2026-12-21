import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い喫茶店の店内（x=-3〜3, z=0〜11）。プレーヤー player2, レコード棚 rack2, スピーカー speaker, カウンター counter3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5038");
  const wall = b.mat("#8a6a48");
  const ceil = b.mat("#4a3822");
  b.room("cs", [0, 0, 5.5], 6, 11, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e0a06"), { locked: true, interactive: false });
  b.register("player2", b.box("player2", [0.8, 0.3, 0.6], [-2.3, 0.95, 4], b.mat("#3a2a1a")));
  b.register("rack2", b.box("rack2", [0.5, 1.6, 1.6], [2.7, 0.8, 4], b.mat("#5a3a1a")));
  b.register("speaker", b.box("speaker", [0.5, 1.0, 0.4], [-2.6, 0.5, 8], b.mat("#4a3020")));
  b.register("counter3", b.box("counter3", [2.0, 1.0, 0.5], [1.5, 0.5, 8.2], b.mat("#6a4a28")));
  b.sign("cs-s", ["喫茶", "本日　閉店"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#7a4a20", fg: "#ffffff" });
  b.lamp("cs", [0, 2.6999999999999997, 3.3], "#ffd8a0", 0.09, 6, true);
  b.lamp("cs", [0, 2.6999999999999997, 7.699999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku7", [1.6, 0, 9.4], { ...fig, cloth: "#3a3028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku8", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
