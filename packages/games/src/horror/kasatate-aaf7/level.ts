import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 雨の夜の公民館。ロビー（z=0〜5, x=-4〜4）、廊下（z=5〜15）、集会室（z=15〜25）。
 * 傘立て stand（interact）、掲示 notice、集会室の扉 hall-door、人影 g1〜g3（集会室の最前列）、host（壇上の司会）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a62");
  const wall = b.mat("#d8d0b8");
  const ceil = b.mat("#e8e4d0");
  const dark = b.mat("#5a4a38");
  b.room("lobby", [0, 0, 2.5], 8, 5, 2.8, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("ln", "x", [0, 0, 5], 8, 2.8, [0, 1.0, 2.1], wall);
  b.room("hall", [0, 0, 10], 2.4, 10, 2.8, { floor: dark, wall, ceiling: ceil }, ["n", "s"]);
  b.wallWithGap("hn", "x", [0, 0, 15], 2.4, 2.8, [0, 1.0, 2.1], wall);
  b.door("hall-door", [-0.5, 0, 15], 1.0, 2.1, 0, b.mat("#7a6a50"), { locked: true, interactive: false });
  b.room("meeting", [0, 0, 20], 8, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.box("stand-body", [1.6, 0.7, 0.5], [-2.5, 0.35, 0.5], b.mat("#8a8a8a"));
  b.box("stage", [4, 0.3, 1.5], [0, 0.15, 24.2], dark);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      b.box("chair-" + r + "-" + c, [0.5, 0.45, 0.5], [-2 + c * 2, 0.23, 17 + r * 1.8], b.mat("#6a6a7a"), { collide: false });
    }
  }
  b.sign("stand", ["傘立て　十三番", "お預かり：１本"], [0.8, 0.4], [-2.5, 1.2, 0.3], 0, { bg: "#e8e0c8", fg: "#222" });
  b.sign("notice", ["本日の集会　町内会", "雨天決行　傘は一本ずつ"], [1.4, 0.5], [3.95, 1.6, 2.5], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("hall-sign", ["集会室　開会中"], [0.9, 0.3], [0, 2.4, 14.9], Math.PI, { bg: "#e8e8d8", fg: "#222" });
  b.sign("rain", ["外：雨"], [0.8, 0.5], [0, 1.6, 0.04], 0, { bg: "#0a1018", fg: "#4a6a8a", glow: 0.3 });

  b.lamp("lobby", [0, 2.6, 2.5], "#f0e4c0", 0.5, 7, true);
  b.lamp("corr", [0, 2.6, 8], "#f0e4c0", 0.35, 6, true);
  b.lamp("meet", [0, 2.6, 20], "#f0e4c0", 0.5, 9, true).light.setEnabled(false);

  const fig = { skin: "#b8b4ac", cloth: "#4a4a54", hair: "#080808", eyes: "#000000", height: 1.0 };
  const g = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0, z], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  g("g1", -2, 17);
  g("g2", 0, 17);
  g("g3", 2, 17);
  const h = b.figure("host", [0, 0.3, 24.3], { ...fig, cloth: "#202028", longHair: true }, false);
  h.rotation.y = Math.PI;
  return {};
};
