import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 個人の剥製工房（x=-3〜3, z=0〜10）。作業台 daiza, 目玉の箱 medama, 鹿の頭 shika, 薬品棚 yakuhin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a2a");
  const wall = b.mat("#5a4a3a");
  const ceil = b.mat("#2a1e14");
  b.room("hk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("daiza", b.box("daiza", [1.8, 0.9, 0.9], [0, 0.45, 3], b.mat("#6a4a30")));
  b.register("medama", b.box("medama", [0.4, 0.15, 0.3], [1.6, 1.0, 3.2], b.mat("#a09070")));
  b.register("shika", b.box("shika", [0.6, 0.7, 0.5], [-2.6, 1.8, 6], b.mat("#705030")));
  b.register("yakuhin", b.box("yakuhin", [1.2, 1.8, 0.4], [2.5, 0.9, 8], b.mat("#403830")));
  b.sign("hk-s", ["工房", "納品期限　明朝　（目玉の数を　必ず　確認）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#503820", fg: "#ffe8c0" });
  b.lamp("hk", [0, 2.4, 3.0], "#ffd8a0", 0.09, 6, true);
  b.lamp("hk", [0, 2.4, 7.0], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 8.5], { ...fig, cloth: "#0c0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
