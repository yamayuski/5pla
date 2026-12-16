import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の中庭と棟の廊下（x=-3〜3, z=0〜14）。放送スピーカー supika, 掲示板 keiji, 郵便受け post, 自転車 jitensha, 階段の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a72");
  const wall = b.mat("#8a8a82");
  const ceil = b.mat("#3a3a34");
  b.room("dn", [0, 0, 7.0], 6, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("supika", b.box("supika", [0.4, 0.4, 0.3], [-2.8, 3.0, 3], b.mat("#808080")));
  b.register("keiji", b.box("keiji", [1.2, 0.9, 0.1], [2.9, 1.6, 6], b.mat("#a09060")));
  b.register("post", b.box("post", [1.4, 1.0, 0.3], [-2.5, 0.9, 9], b.mat("#909090")));
  b.register("jitensha", b.box("jitensha", [1.4, 0.9, 0.4], [2.0, 0.45, 12], b.mat("#4060a0")));
  b.sign("dn-s", ["団地", "迷子の　お知らせを　いたします"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#505040", fg: "#fff4d0" });
  b.lamp("dn", [0, 3.1999999999999997, 4.2], "#fff0c0", 0.09, 6, true);
  b.lamp("dn", [0, 3.1999999999999997, 9.799999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dn-hito", [0.0, 0, 12.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dn-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
