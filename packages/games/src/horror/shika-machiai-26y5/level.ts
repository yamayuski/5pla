import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 歯科医院の待合室（x=-2.5〜2.5, z=0〜10）。受付カウンター uketsuke4、呼び出し画面 yobidashi、雑誌棚 zasshi7、診察室の扉の窓 shinsatsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d4");
  const wall = b.mat("#e8f0ec");
  const ceil = b.mat("#c0c8c4");
  b.room("sk", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c3c38"), { locked: true, interactive: false });
  b.register("uketsuke4", b.box("uketsuke4", [2.0, 1.0, 0.6], [1.2, 0.5, 4], b.mat("#a8b8b0")));
  b.register("yobidashi", b.box("yobidashi", [1.0, 0.5, 0.1], [-1.5, 2.0, 9.8], b.mat("#102828")));
  b.register("zasshi7", b.box("zasshi7", [0.9, 1.0, 0.3], [-2.3, 0.5, 6], b.mat("#907860")));
  b.register("shinsatsu", b.box("shinsatsu", [0.8, 1.0, 0.05], [1.5, 1.4, 9.85], b.mat("#80a0a0")));
  b.sign("sk-s", ["本日の診療は終了しました", "ご予約はお電話で"], [0.9, 0.45], [0, 2.2, 9.9], Math.PI, { bg: "#e8f0ec", fg: "#306050" });
  b.lamp("sk", [0, 2.4, 3], "#f0f8f4", 0.1, 6, true);
  b.lamp("sk", [0, 2.4, 7], "#e0f0e8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja", [-2.0, 0, 8.4], { ...fig, cloth: "#506058", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ishi", [0, 0, 9.2], { ...fig, cloth: "#101818", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
