import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** レンタカー営業所の返却スペース（x=-3〜3, z=0〜12）。借りた車 car, カーナビ navi, 返却ポスト post, 営業所の事務所 jimusho, 出口ゲート exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#788088");
  const wall = b.mat("#8890a0");
  const ceil = b.mat("#484c54");
  b.room("rc", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040506"), { locked: true, interactive: false });
  b.register("car", b.box("car", [1.6, 1.3, 3.6], [-1.5, 0.65, 4], b.mat("#c0c8d0")));
  b.register("navi", b.box("navi", [0.3, 0.2, 0.05], [-1.0, 1.0, 2.4], b.mat("#101820")));
  b.register("post", b.box("post", [0.4, 1.0, 0.4], [2.5, 0.5, 6], b.mat("#c02020")));
  b.register("jimusho", b.box("jimusho", [2.0, 2.4, 0.3], [1.5, 1.2, 11.8], b.mat("#d8d8d0")));
  b.sign("rc-s", ["返却場", "返却時間　午前零時まで　（残り　五分）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#505860", fg: "#f0f8ff" });
  b.lamp("rc", [0, 2.8, 3.5999999999999996], "#e0e8f0", 0.09, 6, true);
  b.lamp("rc", [0, 2.8, 8.399999999999999], "#e0e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rc-hito", [0.0, 0, 10.5], { ...fig, cloth: "#08090c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rc-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
