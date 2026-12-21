import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 納骨堂（x=-5〜5, z=0〜14）。参拝端末 terminal（register）、納骨壇の扉 niche-a/b/c（register）、仏具の香炉 incense（register）、
 * 受付、出口 exit-door。人影 mourner は参拝席、priest は祭壇の前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a86");
  const wall = b.mat("#c8c4b8");
  const ceil = b.mat("#d8d4c8");
  b.room("hall", [0, 0, 7], 10, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a4a4a"), { locked: true, interactive: false });
  b.register("terminal", b.box("terminal", [0.5, 1.2, 0.4], [-3.5, 0.6, 2], b.mat("#2a2a2e")));
  const names = ["a", "b", "c"];
  for (let i = 0; i < 3; i++) {
    b.register("niche-" + names[i], b.box("niche-" + names[i], [0.8, 0.8, 0.1], [-2 + i * 2, 1.4, 13.9], b.mat("#e8e0d0")));
    b.sign("niche-tag-" + i, ["○○家"], [0.5, 0.2], [-2 + i * 2, 1.95, 13.84], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  }
  b.register("incense", b.cylinder("incense", 0.3, 0.3, [0, 0.9, 11], b.mat("#c8a020")));
  b.box("altar", [1.8, 0.9, 0.6], [0, 0.45, 11], b.mat("#6a4a2a"));
  b.sign("rule", ["参拝時間　十九時まで"], [1.4, 0.3], [-4.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("hall", [0, 3.3, 5], "#fff4e0", 0.35, 9, true);
  b.lamp("hall", [0, 3.3, 11], "#fff4e0", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mourner", [-3.6, 0, 8], { ...fig, cloth: "#101010" }, false).rotation.y = Math.PI / 2;
  b.figure("priest", [0, 0, 12.2], { ...fig, cloth: "#c8a020", height: 1.05 }, false).rotation.y = Math.PI;
  return {};
};
