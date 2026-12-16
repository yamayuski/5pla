import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 歯科医院の待合室と診察室（x=-3〜3, z=0〜11）。受付 uketsuke, 順番札の機械 bangou, 雑誌棚 zasshi, 診察台 shinsatsu, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e8f0f0");
  const wall = b.mat("#f0f8f8");
  const ceil = b.mat("#90a0a0");
  b.room("sn", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030404"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [1.6, 1.0, 0.6], [-2.0, 0.5, 2.5], b.mat("#d0d8d8")));
  b.register("bangou", b.box("bangou", [0.4, 0.8, 0.3], [2.6, 0.4, 4], b.mat("#e0e0e0")));
  b.register("zasshi", b.box("zasshi", [0.6, 1.0, 0.4], [-2.7, 0.5, 6.5], b.mat("#c0b090")));
  b.register("shinsatsu", b.box("shinsatsu", [0.8, 1.0, 1.8], [1.5, 0.5, 9.5], b.mat("#80a0b0")));
  b.sign("sn-s", ["待合室", "診療時間は　十九時まで"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#306070", fg: "#e0ffff" });
  b.lamp("sn", [0, 2.5999999999999996, 3.3], "#f0ffff", 0.09, 6, true);
  b.lamp("sn", [0, 2.5999999999999996, 7.699999999999999], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 9.6], { ...fig, cloth: "#08100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
