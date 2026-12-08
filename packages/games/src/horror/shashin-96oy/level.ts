import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 町の写真館のスタジオ（x=-3〜3, z=0〜10）。奥（z=8）に撮影用の椅子と背景幕。手前にカメラ camera と三脚。
 * 椅子に座る人影 s1〜s3 は最初は非表示。控室への扉 back-door は右手前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4038");
  const wall = b.mat("#8a7e70");
  const ceil = b.mat("#6a6258");
  b.room("studio", [0, 0, 5], 6, 10, 3, { floor, wall, ceiling: ceil }, []);
  b.box("backdrop", [4.5, 2.8, 0.1], [0, 1.4, 9.7], b.mat("#38504a"), { collide: false });
  b.box("chair", [0.6, 0.5, 0.6], [0, 0.25, 8.0], b.mat("#6a2a2a"));
  b.box("chair-back", [0.6, 0.6, 0.1], [0, 0.8, 8.3], b.mat("#6a2a2a"));
  b.box("tripod", [0.1, 1.3, 0.1], [0, 0.65, 3.5], b.mat("#111"));
  b.box("camera", [0.35, 0.28, 0.3], [0, 1.4, 3.5], b.mat("#1a1a1a"));
  b.sign("shutter", ["撮影する"], [0.34, 0.1], [0, 1.4, 3.34], 0, { bg: "#a02020", fg: "#fff", glow: 0.6 });
  b.sign("price", ["お写真承ります", "七五三　成人式　遺影"], [1.4, 0.5], [-2.9, 1.7, 5], Math.PI / 2, { bg: "#e8dcc0", fg: "#331", glow: 0.1 });
  b.sign("frames", ["　　先月の方々　　"], [1.2, 0.3], [2.9, 1.8, 5], -Math.PI / 2, { bg: "#e8dcc0", fg: "#331", glow: 0.1 });
  b.lamp("studio", [0, 2.8, 5], "#ffd8a0", 0.45, 10, true);
  b.lamp("flash", [0, 2.0, 7], "#ffffff", 2.0, 14, true).light.setEnabled(false);
  b.wallWithGap("rear-gap", "x", [2.0, 0, 0.05], 2, 3, [0, 0.9, 2.1], wall);
  const st = { skin: "#c8c4bc", cloth: "#202024", hair: "#050505", eyes: "#000000", height: 1.0 };
  const f1 = b.figure("s1", [0, 0.25, 8.0], { ...st, cloth: "#d8d8d0", longHair: true }, false);
  f1.rotation.y = Math.PI; // 背を向けて座る（face で向き直る）
  const f2 = b.figure("s2", [-1.2, 0, 8.6], st, false);
  f2.rotation.y = Math.PI;
  const f3 = b.figure("s3", [1.2, 0, 8.6], { ...st, height: 0.75 }, false);
  f3.rotation.y = Math.PI;
  return {};
};
