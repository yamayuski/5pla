import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空室のワンルームと廊下（x=-2〜2, z=0〜9）。残された椅子 isu, ベランダの窓 beranda, クローゼット closet, 郵便受け post, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8d0c0");
  const wall = b.mat("#b8b0a0");
  const ceil = b.mat("#5a5448");
  b.room("nk", [0, 0, 4.5], 4, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("isu", b.box("isu", [0.5, 0.9, 0.5], [-1.3, 0.45, 2.6], b.mat("#6a4a30")));
  b.register("beranda", b.box("beranda", [1.4, 1.8, 0.1], [1.9, 1.0, 4.4], b.mat("#90a8b8")));
  b.register("closet", b.box("closet", [1.2, 2.0, 0.5], [-1.4, 1.0, 6.4], b.mat("#c8c0a8")));
  b.register("post", b.box("post", [0.3, 0.4, 0.1], [1.8, 1.2, 8.2], b.mat("#707880")));
  b.sign("nk-s", ["部屋", "ご自由に　内見ください　鍵は　お返しください"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#5a5448", fg: "#fff8e0" });
  b.lamp("nk", [0, 2.3, 2.6999999999999997], "#fff8e0", 0.09, 6, true);
  b.lamp("nk", [0, 2.3, 6.3], "#fff8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nk-hito", [0.0, 0, 7.8], { ...fig, cloth: "#050505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nk-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
