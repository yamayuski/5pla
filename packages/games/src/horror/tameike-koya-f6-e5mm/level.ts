import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ため池脇の見回り小屋（x=-2〜2, z=0〜7）。水位計 suii, 長靴 nagagutsu, 工具棚 kougu, 懐中電灯の充電器 juuden, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605840");
  const wall = b.mat("#706850");
  const ceil = b.mat("#302818");
  b.room("tm", [0, 0, 3.5], 4, 7, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020302"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.3, 1.6, 0.2], [-1.7, 0.8, 2.0], b.mat("#808880")));
  b.register("nagagutsu", b.box("nagagutsu", [0.5, 0.5, 0.4], [1.5, 0.25, 3.0], b.mat("#304020")));
  b.register("kougu", b.box("kougu", [0.8, 1.4, 0.4], [-1.5, 0.7, 4.5], b.mat("#604830")));
  b.register("juuden", b.box("juuden", [0.4, 0.2, 0.3], [1.7, 1.0, 5.5], b.mat("#202020")));
  b.sign("tm-s", ["ため池", "危険　水深あり　立入禁止"], [0.9, 0.45], [0, 2.3, 6.9], Math.PI, { bg: "#b02020", fg: "#fff0d0" });
  b.lamp("tm", [0, 2.3, 2.1], "#c0d0a0", 0.09, 6, true);
  b.lamp("tm", [0, 2.3, 4.8999999999999995], "#c0d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tm-hito", [0.0, 0, 5.8], { ...fig, cloth: "#020a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tm-hito2", [0, 0, 6.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
