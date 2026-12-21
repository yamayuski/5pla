import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山道沿いの無人ガソリンスタンド（x=-3〜3, z=0〜12）。給油機 pump, 事務所の窓 madoguchi, 油量計 meter, 灰皿 haizara, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a50");
  const wall = b.mat("#5a5a62");
  const ceil = b.mat("#1c1c20");
  b.room("gs", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060608"), { locked: true, interactive: false });
  b.register("pump", b.box("pump", [0.5, 1.4, 0.5], [-2.0, 0.7, 3.5], b.mat("#c04040")));
  b.register("madoguchi", b.box("madoguchi", [1.0, 0.8, 0.05], [2.9, 1.4, 5.5], b.mat("#a0b0b8")));
  b.register("meter", b.box("meter", [0.4, 0.3, 0.1], [-2.4, 1.2, 8], b.mat("#e8e8d0")));
  b.register("haizara", b.box("haizara", [0.2, 0.8, 0.2], [2.4, 0.4, 9.8], b.mat("#808890")));
  b.sign("gs-s", ["給油所", "本日の売上　四十リットル"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c2c34", fg: "#e8f0ff" });
  b.lamp("gs", [0, 3.0, 3.5999999999999996], "#d0e0ff", 0.09, 6, true);
  b.lamp("gs", [0, 3.0, 8.399999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gas-hito", [1.8, 0, 9.3], { ...fig, cloth: "#101018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gas-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
