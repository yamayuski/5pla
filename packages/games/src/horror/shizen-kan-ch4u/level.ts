import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 野鳥観察小屋（x=-2〜2, z=0〜9）。覗き窓 nozoki, 観察ノート note2, 双眼鏡 sougan, 鳥の図鑑 zukan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#40502c");
  const wall = b.mat("#6c8050");
  const ceil = b.mat("#506038");
  b.room("sk2", [0, 0, 4.5], 4, 9, 2.3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202818"), { locked: true, interactive: false });
  b.register("nozoki", b.box("nozoki", [1.6, 0.25, 0.1], [0, 1.4, 8.85], b.mat("#181c10")));
  b.register("note2", b.box("note2", [0.5, 0.05, 0.4], [-1.5, 0.9, 5], b.mat("#e8e0c8")));
  b.register("sougan", b.box("sougan", [0.3, 0.15, 0.2], [1.6, 1.0, 5.5], b.mat("#202020")));
  b.register("zukan", b.box("zukan", [0.4, 0.06, 0.3], [1.6, 0.9, 3.5], b.mat("#487040")));
  b.sign("sk2-s", ["静かに　観察しましょう", "鳥を　驚かせない"], [0.8, 0.4], [0, 2.0, 8.9], Math.PI, { bg: "#304828", fg: "#f0f0d0" });
  b.lamp("sk2", [0, 2.1, 4], "#e8f0d0", 0.1, 5, true);
  b.lamp("sk2", [0, 2.1, 7], "#e0e8c8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kakashi4", [1.2, 0, 7.5], { ...fig, cloth: "#304028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hitotori", [0, 0, 8.2], { ...fig, cloth: "#202418", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
