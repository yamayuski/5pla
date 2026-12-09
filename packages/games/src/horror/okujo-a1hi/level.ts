import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 閉鎖した百貨店の屋上遊園地（x=-8〜8, z=0〜24）。柵に囲まれた広場に、パンダ car1、メリーゴーランド merry、
 * 小さな観覧車 wheel、ステージ stage。ベンチ。夜空は開けていて照明は街灯のみ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4e50");
  const fence = b.mat("#222428");
  const panda = b.mat("#e8e8e8");
  const red = b.mat("#a02828");
  b.box("deck", [16, 0.2, 26], [0, -0.1, 12], floor);
  b.box("fence-l", [0.2, 1.4, 26], [-8, 0.7, 12], fence);
  b.box("fence-r", [0.2, 1.4, 26], [8, 0.7, 12], fence);
  b.box("fence-n", [16, 1.4, 0.2], [0, 0.7, 25], fence);
  b.box("fence-s", [16, 1.4, 0.2], [0, 0.7, -1], fence);
  b.box("door-block", [3, 2.2, 0.4], [0, 1.1, -0.8], b.mat("#6a6a70"));
  b.cylinder("merry-base", 0.3, 5, [-3.5, 0.15, 12], red);
  b.cylinder("merry-pole", 3, 0.3, [-3.5, 1.5, 12], b.mat("#e0c860"));
  b.cylinder("merry-roof", 0.6, 5.4, [-3.5, 3.1, 12], red, { diameterTop: 0.5 });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    b.box(`horse-${i}`, [0.4, 0.9, 0.9], [-3.5 + Math.cos(a) * 1.7, 0.7, 12 + Math.sin(a) * 1.7], panda, { collide: false });
  }
  const mkCar = (n: string, x: number, z: number, ry: number) => b.box(n, [0.9, 0.8, 1.3], [x, 0.4, z], panda, { rotY: ry });
  mkCar("car-a", 4.5, 6, 0);
  mkCar("car-b", 4.5, 9, 0);
  mkCar("car-c", 4.5, 12, 0);
  b.sign("coin", ["10円で 動きます"], [0.7, 0.25], [4.5, 1.15, 5.3], 0, { bg: "#202024", fg: "#ffc040", glow: 0.5 });
  b.sign("panda-a", ["パンダ"], [0.5, 0.2], [3.99, 1.0, 6], Math.PI / 2 * 1, { bg: "#e8e8e8", fg: "#222" });
  b.box("stage", [5, 0.5, 3], [2, 0.25, 21.5], b.mat("#6a5a3a"));
  b.sign("stage-sign", ["本日のショー", "終了しました"], [1.6, 0.5], [2, 1.2, 20.0], 0, { bg: "#403828", fg: "#e0d0a0", glow: 0.25 });
  b.lamp("deck", [-3.5, 3.5, 12], "#ffb060", 0.9, 12, true);
  b.lamp("deck", [4.5, 3.0, 8], "#ffe8c0", 0.5, 9, true);
  b.lamp("deck", [2, 3.0, 20], "#ffe8c0", 0.4, 8, true);
  const mk = (n: string, x: number, z: number, ry: number, h: number) => { const f = b.figure(n, [x, 0.5, z], { skin: "#c4c6c0", cloth: "#d86a90", hair: "#050505", eyes: "#000000", height: h }, false); f.rotation.y = ry; };
  mk("rider1", 4.5, 6, 0, 0.55);
  mk("rider2", 4.5, 12, 0, 0.55);
  b.figure("mascot", [2, 0.5, 22.2], { skin: "#e0d8c8", cloth: "#e8c860", hair: "#101010", eyes: "#000000", height: 1.3 }, false).rotation.y = Math.PI;
  return {};
};
