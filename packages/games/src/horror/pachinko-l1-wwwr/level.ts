import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** パチンコ店のホール（x=-6〜6, z=0〜18）。パチンコ台 dai, 玉箱 tamabako, 景品カウンター keihin, 両替機 ryougae, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a3a6a");
  const wall = b.mat("#7a4a7a");
  const ceil = b.mat("#2a102a");
  b.room("pc", [0, 0, 9.0], 12, 18, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010001"), { locked: true, interactive: false });
  b.register("dai", b.box("dai", [0.8, 1.6, 0.5], [-3, 0.8, 6], b.mat("#c04080")));
  b.register("tamabako", b.box("tamabako", [0.6, 0.3, 0.4], [3, 0.15, 9], b.mat("#40a0c0")));
  b.register("keihin", b.box("keihin", [2.0, 1.0, 0.6], [-4, 0.5, 13], b.mat("#8a6a40")));
  b.register("ryougae", b.box("ryougae", [0.6, 1.4, 0.5], [5, 0.7, 4], b.mat("#606080")));
  b.sign("pc-s", ["ホール", "本日は　全台　大当たり　（お客様のご来店　お待ちしております）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#c02080", fg: "#fff0ff" });
  b.lamp("pc", [0, 3.4, 5.3999999999999995], "#ff80ff", 0.09, 6, true);
  b.lamp("pc", [0, 3.4, 12.6], "#ff80ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pc-hito", [0.0, 0, 16.4], { ...fig, cloth: "#08040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pc-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
