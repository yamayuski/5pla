import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 自動車教習所のコース場（x=-6〜6, z=0〜20）。教習車 kyoushuu, 信号 shingou2, 踏切模型 fumikiri, コーン cone, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a50");
  const wall = b.mat("#5a5a60");
  const ceil = b.mat("#1a1a20");
  b.room("kyo", [0, 0, 10.0], 12, 20, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000000"), { locked: true, interactive: false });
  b.register("kyoushuu", b.box("kyoushuu", [1.8, 1.4, 4.0], [-3, 0.7, 6], b.mat("#d0d0d0")));
  b.register("shingou2", b.box("shingou2", [0.2, 3.0, 0.2], [3, 1.5, 8], b.mat("#404040")));
  b.register("fumikiri", b.box("fumikiri", [4.0, 0.8, 0.1], [0, 0.5, 12], b.mat("#c0c030")));
  b.register("cone", b.box("cone", [0.4, 0.6, 0.4], [4, 0.3, 15], b.mat("#e06020")));
  b.sign("kyo-s", ["教習所", "夜間　場内　走行禁止　（技能教習は　昼間のみ）"], [0.9, 0.45], [0, 2.3, 19.9], Math.PI, { bg: "#802020", fg: "#fff8f0" });
  b.lamp("kyo", [0, 5.8, 6.0], "#e0e0ff", 0.09, 6, true);
  b.lamp("kyo", [0, 5.8, 14.0], "#e0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyo-hito", [0.0, 0, 18.4], { ...fig, cloth: "#05050a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyo-hito2", [0, 0, 19.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
