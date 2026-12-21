import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ネットカフェのブース通路（x=-2〜2, z=0〜13）。ドリンクバー drink, ブース扉 booth, 受付端末 uketsuke, 漫画棚 manga, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383848");
  const wall = b.mat("#484858");
  const ceil = b.mat("#18181e");
  b.room("nc", [0, 0, 6.5], 4, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("drink", b.box("drink", [0.8, 1.6, 0.6], [-1.5, 0.8, 3], b.mat("#506070")));
  b.register("booth", b.box("booth", [0.2, 1.8, 1.2], [1.9, 0.9, 5.5], b.mat("#303040")));
  b.register("uketsuke", b.box("uketsuke", [0.6, 1.2, 0.4], [-1.6, 0.6, 8], b.mat("#404858")));
  b.register("manga", b.box("manga", [0.4, 1.8, 1.6], [1.7, 0.9, 10], b.mat("#5a4a3a")));
  b.sign("nc-s", ["ブース通路", "お静かに　隣室への　配慮を"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#202838", fg: "#b0d0ff" });
  b.lamp("nc", [0, 2.4, 3.9], "#a0c0ff", 0.09, 6, true);
  b.lamp("nc", [0, 2.4, 9.1], "#a0c0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nc-hito", [0.0, 0, 11.6], { ...fig, cloth: "#050508", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nc-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
