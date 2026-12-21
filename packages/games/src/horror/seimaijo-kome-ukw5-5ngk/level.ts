import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田んぼの端の精米所（x=-3〜3, z=0〜12）。精米機 seimai, 米袋 komebukuro, 糠の山 nuka, 秤 hakari, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6050");
  const wall = b.mat("#7a705c");
  const ceil = b.mat("#282418");
  b.room("sk", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("seimai", b.box("seimai", [1.2, 1.6, 0.8], [-1.8, 0.8, 3.5], b.mat("#607058")));
  b.register("komebukuro", b.box("komebukuro", [0.6, 0.7, 0.4], [2.4, 0.35, 5.5], b.mat("#d8c898")));
  b.register("nuka", b.box("nuka", [1.4, 0.5, 1.0], [-2.0, 0.25, 8.5], b.mat("#d0b888")));
  b.register("hakari", b.box("hakari", [0.4, 0.8, 0.4], [2.5, 0.4, 10], b.mat("#808078")));
  b.sign("sk-s", ["精米所", "本日の搗き　三十俵"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403828", fg: "#fff4d8" });
  b.lamp("sk", [0, 3.0, 3.5999999999999996], "#f0e8c8", 0.09, 6, true);
  b.lamp("sk", [0, 3.0, 8.399999999999999], "#f0e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kome-hito", [1.8, 0, 9.8], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kome-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
