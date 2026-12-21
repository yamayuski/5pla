import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 防波堤の釣り番小屋（x=-3〜3, z=0〜10）。竿 sao, クーラー cooler, 鈴 suzu, 魚籠 biku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a58");
  const wall = b.mat("#4a5a68");
  const ceil = b.mat("#161e26");
  b.room("at", [0, 0, 5.0], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080c"), { locked: true, interactive: false });
  b.register("sao", b.box("sao", [0.1, 0.1, 1.6], [-2.4, 1.0, 3], b.mat("#303030")));
  b.register("cooler", b.box("cooler", [0.8, 0.5, 0.5], [2.3, 0.25, 4.8], b.mat("#4080c0")));
  b.register("suzu", b.box("suzu", [0.1, 0.1, 0.1], [-2.5, 1.8, 6.5], b.mat("#d0b040")));
  b.register("biku", b.box("biku", [0.4, 0.5, 0.4], [2.4, 0.25, 8.5], b.mat("#605840")));
  b.sign("at-s", ["釣り番小屋", "防波堤　夜釣り　受付"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#243444", fg: "#e0f0ff" });
  b.lamp("at", [0, 2.3, 3.0], "#b0d0f0", 0.09, 6, true);
  b.lamp("at", [0, 2.3, 7.0], "#b0d0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuri-hito", [1.6, 0, 7.4], { ...fig, cloth: "#0c1218", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsuri-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
