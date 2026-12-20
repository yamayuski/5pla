import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製材所の土場と事務所（x=-3〜3, z=0〜14）。丸太 maruta, 検尺棒 kenjaku, 帯鋸 obinoko, 事務所机 desk, 土場の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#807860");
  const wall = b.mat("#504830");
  const ceil = b.mat("#06080a");
  b.room("nk", [0, 0, 7.0], 6, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("maruta", b.box("maruta", [2.0, 0.7, 0.7], [-1.8, 0.35, 3.0], b.mat("#806030")));
  b.register("kenjaku", b.box("kenjaku", [0.1, 0.1, 1.6], [1.8, 0.8, 5.2], b.mat("#e0c040")));
  b.register("obinoko", b.box("obinoko", [1.2, 2.0, 0.8], [-2.0, 1.0, 8.4], b.mat("#606060")));
  b.register("desk", b.box("desk", [1.4, 0.8, 0.8], [2.0, 0.4, 10.0], b.mat("#604830")));
  b.sign("nk-s", ["事務所", "検尺　中　年輪　を　数え　ない　で　ください"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#06080a", fg: "#ffe0a8" });
  b.lamp("nk", [0, 3.1999999999999997, 4.2], "#ffe0a8", 0.09, 6, true);
  b.lamp("nk", [0, 3.1999999999999997, 9.799999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nk-hito", [0.0, 0, 12.4], { ...fig, cloth: "#010100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
