import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** バス車内（x=-1.4〜1.4, z=0〜14の細長い車内）。座席 zaseki, つり革 tsurikawa, 運賃表示 unchin, 降車ボタン botan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e60");
  const wall = b.mat("#6a6e70");
  const ceil = b.mat("#2a2e30");
  b.room("mk2", [0, 0, 7.0], 3, 14, 2.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030405"), { locked: true, interactive: false });
  b.register("zaseki", b.box("zaseki", [0.8, 0.9, 0.5], [-0.9, 0.45, 3], b.mat("#3a4a68")));
  b.register("tsurikawa", b.box("tsurikawa", [0.1, 0.3, 2.0], [0, 1.9, 6], b.mat("#c0c0b0")));
  b.register("unchin", b.box("unchin", [0.5, 0.3, 0.05], [1.3, 2.0, 9], b.mat("#102010")));
  b.register("botan", b.box("botan", [0.15, 0.15, 0.05], [-1.3, 1.5, 11], b.mat("#d02020")));
  b.sign("mk2-s", ["バス車内", "次は　終点　（降り忘れ　ございませんよう）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#303438", fg: "#f0f0d8" });
  b.lamp("mk2", [0, 2.0, 4.2], "#f0f0c8", 0.09, 6, true);
  b.lamp("mk2", [0, 2.0, 9.799999999999999], "#f0f0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mk2-hito", [0.0, 0, 12.8], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mk2-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
