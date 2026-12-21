import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** オフィスビルのエレベーターホール（x=-3〜3, z=0〜11）。ボタン button, 階数表示 hyoji, 観葉植物 plant, 非常階段の扉 kaidan, エレベーター扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a80");
  const wall = b.mat("#606068");
  const ceil = b.mat("#2c2c34");
  b.room("ev", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("button", b.box("button", [0.2, 0.3, 0.1], [-2.8, 1.2, 3], b.mat("#c0c0c0")));
  b.register("hyoji", b.box("hyoji", [1.0, 0.3, 0.1], [0, 2.4, 10.9], b.mat("#102010")));
  b.register("plant", b.box("plant", [0.6, 1.2, 0.6], [2.3, 0.6, 6], b.mat("#2a5a30")));
  b.register("kaidan", b.box("kaidan", [1.0, 2.0, 0.1], [-1.5, 1.0, 10.9], b.mat("#4a4a50")));
  b.sign("ev-s", ["十二階", "本日の業務は　終了しました"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c2c34", fg: "#d8e0f0" });
  b.lamp("ev", [0, 2.5999999999999996, 3.3], "#d8e0f0", 0.09, 6, true);
  b.lamp("ev", [0, 2.5999999999999996, 7.699999999999999], "#d8e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ev-hito", [0.0, 0, 9.5], { ...fig, cloth: "#070709", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ev-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
