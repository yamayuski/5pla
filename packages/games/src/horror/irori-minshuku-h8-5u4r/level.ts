import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 民宿の囲炉裏の間（x=-3.5〜3.5, z=0〜10）。囲炉裏 irori, 自在鉤の鉄瓶 tetsubin, 座布団 zabuton, 掛け軸 kakejiku, 襖 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7050");
  const wall = b.mat("#9a8060");
  const ceil = b.mat("#4a3a28");
  b.room("ir", [0, 0, 5.0], 7, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("irori", b.box("irori", [1.2, 0.3, 1.2], [0, 0.15, 4.5], b.mat("#3a2a1a")));
  b.register("tetsubin", b.box("tetsubin", [0.3, 0.4, 0.3], [0, 1.4, 4.5], b.mat("#202020")));
  b.register("zabuton", b.box("zabuton", [0.5, 0.1, 0.5], [2.0, 0.05, 5], b.mat("#a03030")));
  b.register("kakejiku", b.box("kakejiku", [0.6, 1.4, 0.03], [-3.4, 1.6, 7], b.mat("#d8c898")));
  b.sign("ir-s", ["囲炉裏の間", "本日の　語り　（怪談会）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#503820", fg: "#f8e0a8" });
  b.lamp("ir", [0, 2.5999999999999996, 3.0], "#ffc070", 0.09, 6, true);
  b.lamp("ir", [0, 2.5999999999999996, 7.0], "#ffc070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ir-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0c0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ir-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
