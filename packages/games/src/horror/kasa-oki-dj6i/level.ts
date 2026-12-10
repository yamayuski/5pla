import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 百貨店の傘立て売場（x=-3〜3, z=0〜10）。傘立て rack2、落とし物札 lost、レインコート coat、非常口表示 exitsign、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a40");
  const wall = b.mat("#707078");
  const ceil = b.mat("#808088");
  b.room("dep", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303038"), { locked: true, interactive: false });
  b.register("rack2", b.box("rack2", [0.8, 0.8, 0.6], [-2.4, 0.4, 3], b.mat("#404850")));
  b.register("lost", b.box("lost", [0.4, 0.3, 0.05], [2.95, 1.4, 5], b.mat("#e0d8a0")));
  b.register("coat", b.box("coat", [0.6, 1.6, 0.3], [2.4, 0.9, 8], b.mat("#d0b020")));
  b.register("exitsign", b.box("exitsign", [0.6, 0.3, 0.05], [0, 2.4, 9.9], b.mat("#20a040")));
  b.sign("rain", ["本日　雨", "傘のお忘れ物に　ご注意"], [0.8, 0.4], [-2.95, 2.0, 7], Math.PI / 2, { bg: "#101820", fg: "#a0d0ff" });
  b.lamp("dep", [0, 2.6, 3.5], "#e0e8ff", 0.2, 7, true);
  b.lamp("dep", [0, 2.6, 7.5], "#d0d8f0", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("umbrella", [-2.4, 0, 6], { ...fig, cloth: "#282830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rainy", [0, 0, 9.4], { ...fig, cloth: "#202830", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
