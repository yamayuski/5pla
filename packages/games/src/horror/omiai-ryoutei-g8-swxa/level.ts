import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 料亭の座敷（x=-3〜3, z=0〜10）。座卓 zataku, 釣書 tsurisho, 床の間 tokonoma, 湯呑み yunomi, 襖 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89870");
  const wall = b.mat("#b8a880");
  const ceil = b.mat("#6a5a38");
  b.room("om", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#070604"), { locked: true, interactive: false });
  b.register("zataku", b.box("zataku", [2.0, 0.4, 1.0], [0, 0.2, 4], b.mat("#5a3a20")));
  b.register("tsurisho", b.box("tsurisho", [0.3, 0.03, 0.4], [0.5, 0.45, 4], b.mat("#e0d8c0")));
  b.register("tokonoma", b.box("tokonoma", [1.2, 1.4, 0.3], [0, 0.7, 9.8], b.mat("#4a3a28")));
  b.register("yunomi", b.box("yunomi", [0.1, 0.1, 0.1], [-0.6, 0.45, 4], b.mat("#d8d0c0")));
  b.sign("om-s", ["料亭の座敷", "お見合い　お席　（二名様）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#8a7a50", fg: "#fff0d0" });
  b.lamp("om", [0, 2.4, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("om", [0, 2.4, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("om-hito", [0.0, 0, 7.4], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("om-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
