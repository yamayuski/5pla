import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 竹林の作業小屋（x=-3〜3, z=0〜11）。鍬 kuwa, 籠 kago, 掘り跡 atoana, 古い祠 hokora, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38483a");
  const wall = b.mat("#486048");
  const ceil = b.mat("#1a261c");
  b.room("tt", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050a06"), { locked: true, interactive: false });
  b.register("kuwa", b.box("kuwa", [0.1, 1.4, 0.1], [-2.6, 0.7, 3], b.mat("#6a5030")));
  b.register("kago", b.box("kago", [0.6, 0.5, 0.6], [2.3, 0.25, 4.5], b.mat("#a08850")));
  b.register("atoana", b.box("atoana", [0.8, 0.05, 0.8], [-2.0, 0.03, 7.5], b.mat("#2a2018")));
  b.register("hokora", b.box("hokora", [0.6, 0.8, 0.5], [2.5, 0.4, 9], b.mat("#7a7a70")));
  b.sign("tt-s", ["作業小屋", "本日の収穫　十二本"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2c3c2c", fg: "#f0ffe8" });
  b.lamp("tt", [0, 2.5999999999999996, 3.3], "#b8f0b0", 0.09, 6, true);
  b.lamp("tt", [0, 2.5999999999999996, 7.699999999999999], "#b8f0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("take-hito", [1.6, 0, 8.6], { ...fig, cloth: "#101810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("take-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
