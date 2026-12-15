import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 質屋の土蔵（x=-3〜3, z=0〜11）。預かり棚 tana, 金庫 kinko, 秤 hakari, 帳場の机 chouba, 蔵の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a38");
  const wall = b.mat("#6a5a44");
  const ceil = b.mat("#2a2018");
  b.room("sk", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("tana", b.box("tana", [1.8, 1.8, 0.5], [-2.3, 0.9, 3], b.mat("#3a2c20")));
  b.register("kinko", b.box("kinko", [0.9, 1.1, 0.8], [2.3, 0.55, 5], b.mat("#303438")));
  b.register("hakari", b.box("hakari", [0.4, 0.6, 0.4], [0.3, 1.0, 7], b.mat("#a08040")));
  b.register("chouba", b.box("chouba", [1.4, 0.8, 0.8], [-2.2, 0.4, 9], b.mat("#4a3624")));
  b.sign("sk-s", ["蔵", "預かり品　期限切れは　流れます"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#4a3a28", fg: "#f0d8a0" });
  b.lamp("sk", [0, 2.8, 3.3], "#ffd890", 0.09, 6, true);
  b.lamp("sk", [0, 2.8, 7.699999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 9.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
