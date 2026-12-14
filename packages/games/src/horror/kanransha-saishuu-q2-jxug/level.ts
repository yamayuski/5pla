import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下鉄の忘れ物取扱所（x=-3〜3, z=0〜11）。保管棚 tana, 受付窓口 madoguchi, 預かり票の山 hyou, 傘立て kasa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a84");
  const wall = b.mat("#9a9a94");
  const ceil = b.mat("#4a4a44");
  b.room("kr", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("tana", b.box("tana", [2.0, 2.0, 0.5], [-2.0, 1.0, 3], b.mat("#606864")));
  b.register("madoguchi", b.box("madoguchi", [1.6, 0.8, 0.2], [2.0, 0.9, 4.5], b.mat("#a0a8a0")));
  b.register("hyou", b.box("hyou", [0.4, 0.1, 0.3], [0.8, 1.0, 6.5], b.mat("#f0f0e0")));
  b.register("kasa", b.box("kasa", [0.4, 0.8, 0.4], [-2.6, 0.4, 8.5], b.mat("#303038")));
  b.sign("kr-s", ["忘れ物取扱所", "お預かり期間　三ヶ月　（それを過ぎた物は　処分します）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#404440", fg: "#e8f0e0" });
  b.lamp("kr", [0, 2.5, 3.3], "#e0e8d8", 0.09, 6, true);
  b.lamp("kr", [0, 2.5, 7.699999999999999], "#e0e8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 9.8], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
