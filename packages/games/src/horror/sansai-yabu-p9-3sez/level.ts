import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山の藪の中の山小屋（x=-3〜3, z=0〜12）。赤いテープの柱 tape, 籠 kago, 切り株 kirikabu, 沢の標識 hyoshiki, 山小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3a28");
  const wall = b.mat("#3a4a38");
  const ceil = b.mat("#141e12");
  b.room("sn", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("tape", b.box("tape", [0.2, 2.0, 0.2], [-1.8, 1.0, 3], b.mat("#c03030")));
  b.register("kago", b.box("kago", [0.5, 0.4, 0.5], [1.6, 0.2, 4.5], b.mat("#a08040")));
  b.register("kirikabu", b.box("kirikabu", [0.8, 0.5, 0.8], [-2.4, 0.25, 7], b.mat("#604828")));
  b.register("hyoshiki", b.box("hyoshiki", [0.9, 0.6, 0.05], [2.6, 1.5, 9], b.mat("#c0c0a0")));
  b.sign("sn-s", ["山小屋", "入山届　（日没までに　下山すること）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#243020", fg: "#d8f4d0" });
  b.lamp("sn", [0, 2.8, 3.5999999999999996], "#b8e8b0", 0.09, 6, true);
  b.lamp("sn", [0, 2.8, 8.399999999999999], "#b8e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 10.6], { ...fig, cloth: "#040804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
