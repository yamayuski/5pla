import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 献血ルームの休憩スペース（x=-3〜3, z=0〜11）。ドリンクコーナー drink, 受付カウンター uketsuke, 採血ベッド bed, 血液型の表 hyou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d0c8");
  const wall = b.mat("#e8e0d8");
  const ceil = b.mat("#b8b0a8");
  b.room("kk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0808"), { locked: true, interactive: false });
  b.register("drink", b.box("drink", [0.9, 1.8, 0.6], [2.4, 0.9, 2], b.mat("#c04040")));
  b.register("uketsuke", b.box("uketsuke", [2.0, 1.0, 0.5], [-1.5, 0.5, 10], b.mat("#e0d8d0")));
  b.register("bed", b.box("bed", [0.8, 0.5, 2.0], [-2.4, 0.25, 5], b.mat("#e0e8f0")));
  b.register("hyou", b.box("hyou", [0.8, 0.6, 0.05], [2.9, 1.6, 7], b.mat("#f8f0e8")));
  b.sign("kk-s", ["休憩所", "本日の献血者数　十二名"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a0a098", fg: "#fff8f8" });
  b.lamp("kk", [0, 2.5999999999999996, 3.3], "#fff0f0", 0.09, 6, true);
  b.lamp("kk", [0, 2.5999999999999996, 7.699999999999999], "#fff0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [-1.2, 0, 8.0], { ...fig, cloth: "#14100e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
