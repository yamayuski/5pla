import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 産院の新生児室（x=-3〜3, z=0〜10）。保育器 hoikuki、ナースカウンター counter3、授乳椅子 jui、ベビーモニター monita、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a8a0");
  const wall = b.mat("#d0c8c0");
  const ceil = b.mat("#988c84");
  b.room("sn", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#403830"), { locked: true, interactive: false });
  b.register("hoikuki", b.box("hoikuki", [2.0, 0.9, 0.7], [-2.0, 0.45, 4], b.mat("#e0e8e8")));
  b.register("counter3", b.box("counter3", [1.4, 1.0, 0.6], [2.2, 0.5, 3], b.mat("#c8c0b8")));
  b.register("jui", b.box("jui", [0.7, 1.0, 0.7], [2.4, 0.5, 6.5], b.mat("#a89080")));
  b.register("monita", b.box("monita", [0.5, 0.4, 0.1], [-2.8, 1.4, 8], b.mat("#202830")));
  b.sign("sn-s", ["新生児室", "面会は　日中のみ"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#f0a0a0", fg: "#ffffff" });
  b.lamp("sn", [0, 2.4, 3.0], "#f8e8e0", 0.09, 6, true);
  b.lamp("sn", [0, 2.4, 7.0], "#f8e8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kangofu", [1.6, 0, 8.6], { ...fig, cloth: "#e8e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kangofu2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
