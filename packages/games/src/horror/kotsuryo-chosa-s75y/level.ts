import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 高架下の交差点脇（x=-5〜5, z=0〜24）。調査用の折りたたみ机 stand（register）、集計表 sheet（sign）、
 * 橋脚 pier-0〜3、街灯 lamp、規制フェンスの出口 exit-door（入口側）。人影 walker-a は路肩、walker-b は暗がり。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a4e");
  const wall = b.mat("#6a6a6e");
  const ceil = b.mat("#3a3a3e");
  b.room("viaduct", [0, 0, 12], 10, 24, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#c8a020"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    b.box("pier-" + i, [0.9, 4.5, 0.9], [i % 2 === 0 ? -3.5 : 3.5, 2.25, 5 + i * 5], b.mat("#7a7a7e"));
  }
  b.box("lane-line", [0.15, 0.02, 22], [0, 0.01, 12], b.mat("#e8e8e8"));
  b.register("stand", b.box("stand", [1.2, 0.75, 0.6], [-1.5, 0.38, 2.5], b.mat("#8a7a5a")));
  b.sign("sheet", ["通行量　集計", "車 0　／　人 0"], [0.9, 0.5], [-1.5, 0.95, 2.18], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("warn", ["調査中", "関係者以外立入禁止"], [1.2, 0.5], [4.95, 1.8, 8], -Math.PI / 2, { bg: "#e8c020", fg: "#111" });
  b.lamp("viaduct", [0, 4.3, 5], "#ffd890", 0.5, 10, true);
  b.lamp("viaduct", [0, 4.3, 13], "#ffd890", 0.4, 10, true);
  b.lamp("viaduct", [0, 4.3, 21], "#ffd890", 0.3, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("walker-a", [3.8, 0, 12], { ...fig, cloth: "#3a3a40" }, false).rotation.y = Math.PI / 2 * -1;
  b.figure("walker-b", [-3.8, 0, 20], { ...fig, cloth: "#1a1a22", height: 1.1 }, false).rotation.y = Math.PI / 2;
  return {};
};
