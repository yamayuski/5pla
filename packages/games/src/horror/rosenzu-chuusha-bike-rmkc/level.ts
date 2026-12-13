import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の駐輪場の管理小屋（x=-3〜3, z=0〜11）。駐輪台帳 daichou, 空気入れ pump, 鍵束 kagi, 掲示板 keiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585a58");
  const wall = b.mat("#686a68");
  const ceil = b.mat("#202220");
  b.room("cb", [0, 0, 5.5], 6, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("daichou", b.box("daichou", [0.4, 0.05, 0.3], [-2.4, 0.9, 3], b.mat("#d8d0b8")));
  b.register("pump", b.box("pump", [0.1, 0.6, 0.1], [2.7, 0.3, 5], b.mat("#a03020")));
  b.register("kagi", b.box("kagi", [0.3, 0.1, 0.2], [-2.5, 1.2, 7.5], b.mat("#c0b080")));
  b.register("keiji", b.box("keiji", [0.7, 0.5, 0.04], [2.9, 1.5, 9], b.mat("#d8d0b0")));
  b.sign("cb-s", ["管理小屋", "駐輪場　夜間　点検"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2e322e", fg: "#f0fff4" });
  b.lamp("cb", [0, 2.1999999999999997, 3.3], "#e0f0e8", 0.09, 6, true);
  b.lamp("cb", [0, 2.1999999999999997, 7.699999999999999], "#e0f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chuu-hito", [-1.6, 0, 8.6], { ...fig, cloth: "#0c100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chuu-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
