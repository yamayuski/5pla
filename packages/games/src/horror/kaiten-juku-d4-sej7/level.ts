import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人駅の待合室とホーム入口（x=-2.5〜2.5, z=0〜11）。時刻表 jikoku, ベンチ bench2, 自販機 jihan, 運賃表 unchin, ホーム出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808878");
  const wall = b.mat("#909888");
  const ceil = b.mat("#3a4038");
  b.room("ke", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020302"), { locked: true, interactive: false });
  b.register("jikoku", b.box("jikoku", [0.9, 0.7, 0.1], [-2.4, 1.5, 3], b.mat("#e0e0d0")));
  b.register("bench2", b.box("bench2", [1.6, 0.5, 0.5], [1.8, 0.25, 5], b.mat("#705030")));
  b.register("jihan", b.box("jihan", [0.8, 1.8, 0.7], [-2.0, 0.9, 7.5], b.mat("#2060a0")));
  b.register("unchin", b.box("unchin", [1.0, 0.6, 0.1], [2.4, 1.6, 9.5], b.mat("#303030")));
  b.sign("ke-s", ["待合室", "次の電車は　ありません"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304030", fg: "#e0ffe0" });
  b.lamp("ke", [0, 2.5999999999999996, 3.3], "#e0f0d0", 0.09, 6, true);
  b.lamp("ke", [0, 2.5999999999999996, 7.699999999999999], "#e0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ke-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ke-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
