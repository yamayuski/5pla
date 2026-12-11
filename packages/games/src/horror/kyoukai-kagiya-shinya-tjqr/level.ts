import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 木造の教会の礼拝堂（x=-3〜3, z=0〜14）。長椅子 benchC、祭壇 saidan、鍵束 kagiC、告解室 kokai、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#8a7a64");
  const ceil = b.mat("#3a2e20");
  b.room("kc", [0, 0, 7.0], 6, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("benchC", b.box("benchC", [1.4, 0.5, 3.0], [-2.0, 0.25, 4], b.mat("#503820")));
  b.register("saidan", b.box("saidan", [1.8, 1.0, 0.8], [0, 0.5, 12], b.mat("#c0b090")));
  b.register("kagiC", b.box("kagiC", [0.3, 0.3, 0.1], [2.8, 1.2, 3], b.mat("#c0a040")));
  b.register("kokai", b.box("kokai", [1.0, 2.2, 1.0], [2.3, 1.1, 8], b.mat("#402a18")));
  b.sign("kc-s", ["教会", "夜間　施錠のお願い"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#503820", fg: "#f0e0b0" });
  b.lamp("kc", [0, 4.8, 4.2], "#ffd8a0", 0.09, 6, true);
  b.lamp("kc", [0, 4.8, 9.799999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shinja", [-1.8, 0, 7.0], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shinja2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
