import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 区役所の時間外窓口の事務室（x=-3〜3, z=0〜11）。番号札機 bangou, 受付 uketsuke, 書類棚 shorui, 呼出表示 hyouji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a78");
  const wall = b.mat("#8a8a88");
  const ceil = b.mat("#32322e");
  b.room("ky", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080808"), { locked: true, interactive: false });
  b.register("bangou", b.box("bangou", [0.4, 1.0, 0.4], [-2.4, 0.5, 3], b.mat("#a0a0a0")));
  b.register("uketsuke", b.box("uketsuke", [1.6, 0.9, 0.5], [1.8, 0.45, 5], b.mat("#c0b090")));
  b.register("shorui", b.box("shorui", [0.8, 1.8, 0.4], [-2.5, 0.9, 7.5], b.mat("#808078")));
  b.register("hyouji", b.box("hyouji", [0.7, 0.3, 0.1], [2.5, 2.2, 9.5], b.mat("#201010")));
  b.sign("ky-s", ["時間外窓口", "本日の受付　終了しました"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#404440", fg: "#f0fff0" });
  b.lamp("ky", [0, 2.5, 3.3], "#e8f0e0", 0.09, 6, true);
  b.lamp("ky", [0, 2.5, 7.699999999999999], "#e8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kuyaku-hito", [-1.6, 0, 8.8], { ...fig, cloth: "#181818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kuyaku-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
