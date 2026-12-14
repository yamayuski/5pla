import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山小屋の談話室（x=-3〜3, z=0〜11）。ストーブ sutobu, トランシーバー radio, 登山靴の棚 kutsu, 日誌 nisshi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6048");
  const wall = b.mat("#8a7058");
  const ceil = b.mat("#3a2818");
  b.room("yb", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("sutobu", b.box("sutobu", [0.8, 1.0, 0.8], [-2.0, 0.5, 3], b.mat("#303030")));
  b.register("radio", b.box("radio", [0.2, 0.3, 0.1], [1.5, 1.0, 5], b.mat("#202820")));
  b.register("kutsu", b.box("kutsu", [1.6, 0.8, 0.5], [2.4, 0.4, 8], b.mat("#503820")));
  b.register("nisshi", b.box("nisshi", [0.3, 0.05, 0.4], [-2.5, 0.9, 9.5], b.mat("#e0d8c0")));
  b.sign("yb-s", ["談話室", "夜間の　単独行動　厳禁　（山頂方面は　閉鎖中）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#402a18", fg: "#ffd8a0" });
  b.lamp("yb", [0, 2.4, 3.3], "#ffc880", 0.09, 6, true);
  b.lamp("yb", [0, 2.4, 7.699999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yb-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yb-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
