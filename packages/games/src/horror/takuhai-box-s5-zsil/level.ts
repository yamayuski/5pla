import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションの宅配ボックス室（x=-2.5〜2.5, z=0〜9）。ボックス bokkusu, 操作パネル panel, 掲示 keiji, 台車 daisha, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8aaa0");
  const wall = b.mat("#bcbeb4");
  const ceil = b.mat("#585a52");
  b.room("tb", [0, 0, 4.5], 5, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("bokkusu", b.box("bokkusu", [2.0, 2.0, 0.6], [-1.8, 1.0, 3], b.mat("#606a70")));
  b.register("panel", b.box("panel", [0.4, 0.6, 0.1], [0.6, 1.3, 2.8], b.mat("#202830")));
  b.register("keiji", b.box("keiji", [0.8, 0.6, 0.05], [2.4, 1.4, 5], b.mat("#d0c8a0")));
  b.register("daisha", b.box("daisha", [0.6, 0.9, 0.5], [1.6, 0.45, 7], b.mat("#708090")));
  b.sign("tb-s", ["宅配室", "本日の配達　あなた宛　一件"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#485048", fg: "#f0ffe0" });
  b.lamp("tb", [0, 2.4, 2.6999999999999997], "#f0f8e0", 0.09, 6, true);
  b.lamp("tb", [0, 2.4, 6.3], "#f0f8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tb-hito", [0.0, 0, 7.8], { ...fig, cloth: "#080a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tb-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
