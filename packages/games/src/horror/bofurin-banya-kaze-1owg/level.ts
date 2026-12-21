import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海沿いの防風林の番小屋（x=-3〜3, z=0〜12）。風向計 fuukou, 薪ストーブ maki, 双眼鏡 sougan, 日誌 nisshi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a48");
  const wall = b.mat("#5a6a54");
  const ceil = b.mat("#1c241a");
  b.room("bf", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040604"), { locked: true, interactive: false });
  b.register("fuukou", b.box("fuukou", [0.1, 0.5, 0.4], [-2.5, 1.8, 3], b.mat("#808880")));
  b.register("maki", b.box("maki", [0.7, 0.7, 0.5], [2.3, 0.35, 5], b.mat("#605040")));
  b.register("sougan", b.box("sougan", [0.25, 0.15, 0.2], [-2.5, 0.9, 8], b.mat("#202020")));
  b.register("nisshi", b.box("nisshi", [0.4, 0.04, 0.3], [2.5, 0.9, 9.5], b.mat("#d0c8a8")));
  b.sign("bf-s", ["番小屋", "本日　風速　〇　異常なし"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c3828", fg: "#e0ffe0" });
  b.lamp("bf", [0, 2.3, 3.5999999999999996], "#c8e8c8", 0.09, 6, true);
  b.lamp("bf", [0, 2.3, 8.399999999999999], "#c8e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bofu-hito", [-1.8, 0, 9.4], { ...fig, cloth: "#0c1408", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bofu-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
