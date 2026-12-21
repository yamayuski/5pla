import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 携帯ショップ（x=-3〜3, z=0〜10）。展示台 tenji, 受付カウンター uketsuke, 充電器の棚 juuden, 試し撮り台 satsuei, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e8e8f0");
  const wall = b.mat("#f0f0f8");
  const ceil = b.mat("#9a9aa8");
  b.room("sp", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020203"), { locked: true, interactive: false });
  b.register("tenji", b.box("tenji", [2.0, 0.9, 0.6], [-1.6, 0.45, 3.0], b.mat("#d0d0e0")));
  b.register("uketsuke", b.box("uketsuke", [2.0, 1.0, 0.6], [1.8, 0.5, 4.5], b.mat("#a0a0b0")));
  b.register("juuden", b.box("juuden", [1.2, 1.6, 0.4], [-2.5, 0.8, 6.5], b.mat("#808090")));
  b.register("satsuei", b.box("satsuei", [0.4, 1.2, 0.4], [1.8, 0.6, 7.5], b.mat("#202020")));
  b.sign("sp-s", ["ショップ", "データ移行中　電源を切らないで"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2040a0", fg: "#e8f0ff" });
  b.lamp("sp", [0, 2.5999999999999996, 3.0], "#f0f8ff", 0.09, 6, true);
  b.lamp("sp", [0, 2.5999999999999996, 7.0], "#f0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sp-hito", [0.0, 0, 8.4], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sp-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
