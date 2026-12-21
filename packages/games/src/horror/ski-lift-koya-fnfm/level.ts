import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** スキー場のリフト乗り場の小屋（x=-2.5〜2.5, z=0〜10）。リフト操作盤 lift, 搭乗者名簿 meibo2, モニター cam2, ストーブ stove2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#8090a0");
  const ceil = b.mat("#606c78");
  b.room("sl", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242c34"), { locked: true, interactive: false });
  b.register("lift", b.box("lift", [0.8, 1.0, 0.3], [-2.2, 0.9, 4], b.mat("#c82820")));
  b.register("meibo2", b.box("meibo2", [0.5, 0.05, 0.4], [0.5, 0.85, 4.5], b.mat("#f0f0f0")));
  b.register("cam2", b.box("cam2", [0.8, 0.6, 0.1], [2.45, 1.5, 6], b.mat("#102028")));
  b.register("stove2", b.cylinder("stove2", 0.3, 0.8, [-1.8, 0.4, 7.5], b.mat("#383838")));
  b.sign("sl-s", ["本日の営業は　終了しました", "リフト　停止中"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#1858a0", fg: "#ffffff" });
  b.lamp("sl", [0, 2.3, 3], "#e8f0f8", 0.12, 5, true);
  b.lamp("sl", [0, 2.3, 7], "#e0e8f0", 0.1, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("skier", [2.0, 0, 8.5], { ...fig, cloth: "#a8b8c8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yukidaruma", [0, 0, 9.2], { ...fig, cloth: "#dce4ec", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
