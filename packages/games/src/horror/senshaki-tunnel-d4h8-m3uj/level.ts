import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 洗車機の洗車トンネル（x=-2.5〜2.5, z=0〜12）。ブラシ brush、操作盤 panel、噴射ノズル nozzle、泡の壁 foam、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#7a8890");
  const ceil = b.mat("#3a4248");
  b.room("wash", [0, 0, 6.0], 5, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2a5a8a"), { locked: true, interactive: false });
  b.register("panel", b.box("panel", [0.5, 1.0, 0.3], [-2.2, 0.8, 2.5], b.mat("#c8d0d8")));
  b.register("brush", b.cylinder("brush", 0.5, 2.6, [1.8, 1.3, 5], b.mat("#2a6aa0")));
  b.register("nozzle", b.box("nozzle", [3.0, 0.15, 0.15], [0, 2.9, 8], b.mat("#a0a8b0")));
  b.register("foam", b.box("foam", [4.8, 2.8, 0.4], [0, 1.4, 10.5], b.mat("#f0f4f8")));
  b.sign("stat", ["洗車中", "残り　０３：００"], [1.0, 0.4], [-2.45, 2.2, 6], Math.PI / 2, { bg: "#102040", fg: "#60d0ff", glow: 0.7 });
  b.lamp("wash", [0, 3.0, 4], "#c8e8ff", 0.25, 9, true);
  b.lamp("wash", [0, 3.0, 9], "#b0d8ff", 0.2, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("handprint", [1.5, 0, 9], { ...fig, cloth: "#f0f4f8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("driver", [0, 0, 10.8], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
