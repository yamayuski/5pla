import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山間の駐在所の事務室（x=-2〜2, z=0〜11）。来訪者名簿 meibo, 掲示板 keiji, 無線機 musen, 留置スペースの鍵箱 kagi, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707060");
  const wall = b.mat("#808070");
  const ceil = b.mat("#3a3a30");
  b.room("cz", [0, 0, 5.5], 4, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("meibo", b.box("meibo", [0.9, 0.1, 0.6], [-1.5, 0.9, 3], b.mat("#403020")));
  b.register("keiji", b.box("keiji", [1.0, 0.7, 0.1], [1.9, 1.6, 5], b.mat("#a09070")));
  b.register("musen", b.box("musen", [0.5, 0.4, 0.4], [-1.6, 1.0, 7.5], b.mat("#303030")));
  b.register("kagi", b.box("kagi", [0.6, 0.7, 0.2], [1.8, 1.5, 9.5], b.mat("#606050")));
  b.sign("cz-s", ["駐在所", "来訪者は　必ず　記帳させること"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403828", fg: "#f0e8c8" });
  b.lamp("cz", [0, 2.5999999999999996, 3.3], "#e8e0b0", 0.09, 6, true);
  b.lamp("cz", [0, 2.5999999999999996, 7.699999999999999], "#e8e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cz-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cz-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
