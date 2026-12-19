import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 宇宙ステーションのエアロック前室（x=-2〜2, z=0〜10）。船外カメラのモニター monita, 宇宙服 suit, 気圧計 atsu, 工具ロッカー locker, 内側ハッチ exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9aa0a8");
  const wall = b.mat("#7a8088");
  const ceil = b.mat("#2a2e34");
  b.room("ua", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010204"), { locked: true, interactive: false });
  b.register("monita", b.box("monita", [1.2, 0.8, 0.1], [-1.9, 1.4, 3.0], b.mat("#101820")));
  b.register("suit", b.box("suit", [0.7, 1.7, 0.5], [1.4, 0.85, 5.0], b.mat("#e8e8e8")));
  b.register("atsu", b.box("atsu", [0.4, 0.4, 0.1], [-1.9, 1.2, 7.0], b.mat("#304050")));
  b.register("locker", b.box("locker", [0.8, 1.8, 0.5], [1.6, 0.9, 8.6], b.mat("#6a707a")));
  b.sign("ua-s", ["前室", "外部ハッチ　開放中　立入禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a2e34", fg: "#c8e0ff" });
  b.lamp("ua", [0, 2.4, 3.0], "#c8e0ff", 0.09, 6, true);
  b.lamp("ua", [0, 2.4, 7.0], "#c8e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ua-hito", [0.0, 0, 9.4], { ...fig, cloth: "#050608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ua-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
