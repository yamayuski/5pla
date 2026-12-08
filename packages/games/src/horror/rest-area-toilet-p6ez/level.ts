import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 高速道路のサービスエリアの屋外トイレ（x=-3〜3, z=0〜8）。南の戸 toilet-door（z=0）、北側 z=6〜8 に個室が4つ
 * （中心 x=-2.25, -0.75, 0.75, 2.25、戸 stall-door-1〜4、札 stall-1〜4 が調べる対象）。東壁に洗面台 basin。
 * 3番の個室の中に stall-fig。灯り group toilet、3番の中の灯り group s3。フック：tapRun（蛇口が全部流れる音）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const tile = b.mat("#8a9490");
  const wall = b.mat("#b4bcb8");
  const stallMat = b.mat("#5a7a8a");
  const white = b.mat("#d8dcd8", { specular: 0.5 });

  b.room("toilet", [0, 0, 4], 6, 8, 2.6, { floor: tile, wall, ceiling: wall }, ["s"]);
  b.wallWithGap("south", "x", [0, 0, 0], 6, 2.6, [0, 1.0, 2.1], wall);
  b.door("toilet-door", [-0.5, 0, 0], 1.0, 2.1, 0, stallMat, { open: true, interactive: false });
  for (const px of [-1.5, 0, 1.5]) {
    b.box(`partition-${px}`, [0.05, 2.0, 2.0], [px, 1.0, 7], stallMat);
  }
  b.box("stall-rear", [6, 0.4, 0.05], [0, 2.4, 6], stallMat, { collide: false });
  for (const [i, x] of [[1, -2.25], [2, -0.75], [3, 0.75], [4, 2.25]] as const) {
    b.door(`stall-door-${i}`, [x - 0.45, 0, 6], 0.9, 1.9, 0, stallMat, { interactive: false });
    b.sign(`stall-${i}`, [`${i}`, "使用中ではありません"], [0.4, 0.3], [x, 1.5, 5.94], 0, { bg: "#e8ecec", fg: "#204050", glow: 0.25 });
    b.box(`bowl-${i}`, [0.5, 0.4, 0.6], [x, 0.2, 7.5], white);
  }
  const basin = b.box("basin", [0.5, 0.9, 2.4], [2.65, 0.45, 2.5], white);
  b.register("basin", basin);
  b.sign("mirror-sign", ["　　　　"], [0.05, 0.9], [2.88, 1.5, 2.5], Math.PI / 2, { bg: "#6a7274", fg: "#fff", glow: 0.3 });
  b.sign("notice", ["お願い", "ノックが返ってきた個室は", "開けないでください"], [0.9, 0.6], [-2.94, 1.6, 3.0], -Math.PI / 2, { bg: "#f0ecd8", fg: "#402010", glow: 0.2 });
  b.lamp("toilet", [0, 2.4, 2.5], "#f0f4f0", 0.7, 7, true);
  b.lamp("toilet", [0, 2.4, 5.2], "#f0f4f0", 0.7, 7, true);
  b.lamp("s3", [0.75, 2.2, 7], "#ff3820", 0.5, 3, true).light.setEnabled(false);
  const sf = b.figure("stall-fig", [0.75, 0, 7.1], { skin: "#bcc0b8", cloth: "#2a2a30", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  sf.rotation.y = Math.PI;

  return {
    custom: {
      tapRun: (g) => {
        g.audio?.play("drip", { x: 2.6, y: 1, z: 1.6 }, 0.9);
        g.audio?.play("static", { x: 2.6, y: 1, z: 3.4 }, 0.5);
      },
    },
  };
};
