import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 税関の郵便検査室（x=-3〜3, z=0〜11）。検査台 kensa, X線装置 xsen, 保管棚 tana, 押収品の箱 oshu, 廊下への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808a88");
  const wall = b.mat("#667070");
  const ceil = b.mat("#262e2e");
  b.room("zk", [0, 0, 5.5], 6, 11, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("kensa", b.box("kensa", [1.8, 0.9, 0.9], [-1.4, 0.45, 3], b.mat("#8a9090")));
  b.register("xsen", b.box("xsen", [1.2, 1.2, 0.8], [2.0, 0.6, 5], b.mat("#404850")));
  b.register("tana", b.box("tana", [0.4, 2.0, 2.0], [-2.8, 1.0, 7], b.mat("#6a6a70")));
  b.register("oshu", b.box("oshu", [0.9, 0.6, 0.7], [1.4, 0.3, 9], b.mat("#8a7040")));
  b.sign("zk-s", ["検査室", "開封は　二名で　一人では　開けない"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#262e2e", fg: "#e0f0f0" });
  b.lamp("zk", [0, 2.8, 3.3], "#e0f0f0", 0.09, 6, true);
  b.lamp("zk", [0, 2.8, 7.699999999999999], "#e0f0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zk-hito", [0.0, 0, 9.4], { ...fig, cloth: "#050808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
