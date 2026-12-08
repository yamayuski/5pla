import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 学生寮の共同洗面所（x=-3〜3, z=0〜10）。洗面台 basin-1〜4（左右の壁）、鏡 mirror-1〜4、
 * 蛇口 tap-1〜4（register）、出口 exit-door。人影 brusher は四つ目の鏡の前、tall は個室側。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9aa4a4");
  const wall = b.mat("#d0dcdc");
  const ceil = b.mat("#e4ecec");
  b.room("wash", [0, 0, 5], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#7a8a9a"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    const z = 3 + i * 1.8;
    const left = i % 2 === 0;
    const x = left ? -2.6 : 2.6;
    b.box("basin-" + (i + 1), [0.5, 0.15, 0.6], [x, 0.9, z], b.mat("#f4f4f4"), { collide: false });
    b.register("tap-" + (i + 1), b.cylinder("tap-" + (i + 1), 0.2, 0.06, [x, 1.05, z], b.mat("#b8bcc0"), { collide: false }));
    b.sign("mirror-" + (i + 1), ["", ""], [0.7, 0.9], [left ? -2.95 : 2.95, 1.6, z], left ? Math.PI / 2 : -Math.PI / 2, { bg: "#aab4b8", fg: "#aab4b8" });
  }
  b.sign("notice", ["夜間の水の出しっぱなし禁止", "寮長"], [1.4, 0.5], [0, 2.0, 9.9], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("wash", [0, 2.4, 3], "#f0fff8", 0.5, 8, true);
  b.lamp("wash", [0, 2.4, 7], "#f0fff8", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("brusher", [2.2, 0, 7.8], { ...fig, cloth: "#c8c8d8" }, false).rotation.y = -Math.PI / 2;
  b.figure("tall", [0, 0, 9.3], { ...fig, cloth: "#101820", height: 1.35 }, false).rotation.y = Math.PI;
  return {};
};
