import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学の食堂（x=-3〜3, z=0〜12）。食券機 kenbaiki, 配膳口 haizen, 長テーブル table6, 返却口 henkyaku2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9078");
  const wall = b.mat("#bab098");
  const ceil = b.mat("#6a6048");
  b.room("sd", [0, 0, 6.0], 7, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#16140e"), { locked: true, interactive: false });
  b.register("kenbaiki", b.box("kenbaiki", [0.8, 1.6, 0.5], [-2.6, 0.8, 3.5], b.mat("#8a8a98")));
  b.register("haizen", b.box("haizen", [2.0, 1.0, 0.5], [1.6, 0.5, 3.2], b.mat("#a0a0a0")));
  b.register("table6", b.box("table6", [1.0, 0.8, 3.0], [-0.5, 0.4, 7], b.mat("#8a7a58")));
  b.register("henkyaku2", b.box("henkyaku2", [0.8, 1.0, 0.5], [2.8, 0.5, 8.5], b.mat("#7a8a8a")));
  b.sign("sd-s", ["学食", "本日の営業は終了しました"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#b08030", fg: "#ffffff" });
  b.lamp("sd", [0, 3.0, 3.5999999999999996], "#fff0c8", 0.09, 6, true);
  b.lamp("sd", [0, 3.0, 8.399999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gakusei3", [-1.8, 0, 10.0], { ...fig, cloth: "#3a3a40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gakusei4", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
