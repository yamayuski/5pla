import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 新築分譲のモデルハウス一階（x=-3〜3, z=0〜13）。ソファ sofa, 食卓 shokutaku, 玄関の鍵箱 kagibako, 子供部屋の窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7468");
  const wall = b.mat("#8a8478");
  const ceil = b.mat("#2e2a20");
  b.room("mh", [0, 0, 6.5], 6, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("sofa", b.box("sofa", [1.6, 0.7, 0.8], [-1.8, 0.35, 3.5], b.mat("#908070")));
  b.register("shokutaku", b.box("shokutaku", [1.2, 0.75, 0.8], [2.0, 0.38, 6], b.mat("#a08060")));
  b.register("kagibako", b.box("kagibako", [0.3, 0.3, 0.1], [-2.8, 1.4, 9], b.mat("#808078")));
  b.register("mado", b.box("mado", [0.05, 1.0, 1.2], [2.9, 1.3, 10.8], b.mat("#304050")));
  b.sign("mh-s", ["モデルハウス", "ご成約済み　あなた様"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#4a4438", fg: "#fff4d8" });
  b.lamp("mh", [0, 2.4, 3.9], "#fff0d0", 0.09, 6, true);
  b.lamp("mh", [0, 2.4, 9.1], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("model-hito", [-1.7, 0, 10.6], { ...fig, cloth: "#14100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("model-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
