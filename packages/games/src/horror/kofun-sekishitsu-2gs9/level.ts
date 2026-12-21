import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 古墳の石室（x=-3〜3, z=0〜16）。壁画 mural-a / mural-b（register）、石棺 coffin（register）、
 * 説明看板 guide（register）、出口 exit-door。人影 ancient は石棺の奥、guide-man は入口側。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5448");
  const wall = b.mat("#7a7264");
  const ceil = b.mat("#625a4c");
  b.room("sekishitsu", [0, 0, 8.0], 6, 16, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a3a30"), { locked: true, interactive: false });
  b.register("mural-a", b.box("mural-a", [0.05, 1.2, 1.8], [-2.95, 1.3, 5], b.mat("#8a4a3a")));
  b.register("mural-b", b.box("mural-b", [0.05, 1.2, 1.8], [2.95, 1.3, 10], b.mat("#8a4a3a")));
  b.sign("mural-a-t", ["人物　三体"], [1.4, 0.4], [-2.9, 0.4, 5], Math.PI / 2, { bg: "#d8c8a0", fg: "#222" });
  b.register("coffin", b.box("coffin", [1.6, 0.7, 2.6], [0, 0.35, 13], b.mat("#6a645a")));
  b.register("guide", b.box("guide", [0.8, 1.1, 0.1], [1.8, 0.8, 3], b.mat("#e8e0c8")));
  b.sign("guide-t", ["同時入室", "三名まで"], [0.7, 0.5], [1.8, 0.9, 2.94], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.lamp("sekishitsu", [0, 2.2, 4], "#ffcc88", 0.3, 7, true);
  b.lamp("sekishitsu", [0, 2.2, 10], "#ffc078", 0.25, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ancient", [0, 0, 15.2], { ...fig, skin: "#8a8070", cloth: "#4a3a2a", height: 1.0 }, false).rotation.y = Math.PI;
  b.figure("guide-man", [-1.2, 0, 2.2], { ...fig, cloth: "#2a3a2a", height: 1.0 }, false).rotation.y = Math.PI;
  return {};
};
