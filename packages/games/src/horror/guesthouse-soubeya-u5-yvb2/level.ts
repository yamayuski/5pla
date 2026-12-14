import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ゲストハウスのドミトリー（x=-3〜3, z=0〜9）。二段ベッド bed, ロッカー locker, 宿泊名簿 meibo, 蛍光灯 tou, 部屋の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#b8a888");
  const ceil = b.mat("#6a5a40");
  b.room("gh", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [1.0, 1.8, 2.0], [-2.0, 0.9, 5], b.mat("#6a4a30")));
  b.register("locker", b.box("locker", [0.6, 1.8, 0.4], [2.5, 0.9, 3], b.mat("#808890")));
  b.register("meibo", b.box("meibo", [0.3, 0.03, 0.22], [0.6, 0.9, 2], b.mat("#e8e0c0")));
  b.register("tou", b.box("tou", [0.1, 0.1, 1.0], [0, 2.5, 5], b.mat("#f0f0e0")));
  b.sign("gh-s", ["ドミトリー", "本日の宿泊　六名　（消灯　二十二時）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#605038", fg: "#f8e8c0" });
  b.lamp("gh", [0, 2.4, 2.6999999999999997], "#f0d8a0", 0.09, 6, true);
  b.lamp("gh", [0, 2.4, 6.3], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gh-hito", [2.0, 0, 7.5], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gh-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
