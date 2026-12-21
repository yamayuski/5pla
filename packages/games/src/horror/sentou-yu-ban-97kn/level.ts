import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 銭湯の脱衣所（x=-3.5〜3.5, z=0〜11）。脱衣かご kago2, 体重計 taijuu, 番台の帳面 chomen, 浴室の戸 yokushitsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#78686a");
  const wall = b.mat("#b8a890");
  const ceil = b.mat("#d0c8b0");
  b.room("sy", [0, 0, 5.5], 7, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#503c34"), { locked: true, interactive: false });
  b.register("kago2", b.box("kago2", [1.4, 0.5, 0.6], [-3.0, 0.25, 4], b.mat("#d8b878")));
  b.register("taijuu", b.box("taijuu", [0.5, 0.15, 0.5], [2.5, 0.08, 4], b.mat("#e8e8e0")));
  b.register("chomen", b.box("chomen", [0.5, 0.05, 0.4], [0, 1.0, 3], b.mat("#e8e0c8")));
  b.register("yokushitsu", b.box("yokushitsu", [1.6, 2.2, 0.1], [0, 1.1, 10.85], b.mat("#a8c8d0")));
  b.sign("sy-s", ["ゆ", "営業時間　十五時〜二十三時"], [0.8, 0.4], [0, 2.4, 10.9], Math.PI, { bg: "#e8f0f8", fg: "#c02020" });
  b.lamp("sy", [0, 2.7, 4], "#f8ecd0", 0.12, 7, true);
  b.lamp("sy", [0, 2.7, 8], "#f0e4c8", 0.1, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuaga", [2.4, 0, 8.5], { ...fig, cloth: "#4a3c34", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yukemuri", [0, 0, 10.2], { ...fig, cloth: "#d0dcdc", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
