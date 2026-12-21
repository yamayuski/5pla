import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 祭りの後の露店通り（x=-3.5〜3.5, z=0〜15）。金魚の水槽 suisou, ポイの束 poi, 提灯 chochin, ヨーヨー桶 yoyo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a2a2a");
  const wall = b.mat("#2a1a1a");
  const ceil = b.mat("#3a2a24");
  b.room("ks", [0, 0, 7.5], 7, 15, 3.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030202"), { locked: true, interactive: false });
  b.register("suisou", b.box("suisou", [1.6, 0.5, 1.0], [0, 0.45, 4], b.mat("#2060a0")));
  b.register("poi", b.box("poi", [0.4, 0.1, 0.3], [0.9, 0.95, 4], b.mat("#e0e0d0")));
  b.register("chochin", b.box("chochin", [0.5, 0.6, 0.5], [-2.8, 2.2, 7], b.mat("#d04030")));
  b.register("yoyo", b.box("yoyo", [0.9, 0.4, 0.9], [2.6, 0.2, 10], b.mat("#a04060")));
  b.sign("ks-s", ["露店通り", "本日の営業は　終了しました"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#802020", fg: "#fff0d0" });
  b.lamp("ks", [0, 3.3, 4.5], "#ff9070", 0.09, 6, true);
  b.lamp("ks", [0, 3.3, 10.5], "#ff9070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 13.4], { ...fig, cloth: "#0c0606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
