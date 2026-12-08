import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 軽ワゴンの車内（x=-1〜1, z=0〜4）と、車の外の駐車場（x=-8〜8, z=4〜20）。
 * 窓 win-front / win-left / win-right、窓の跡 mark-1〜mark-3、後部ドア back-door、外の人影 o1〜o3、助手席 seat。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const seat = b.mat("#4a4a52");
  const body = b.mat("#b8bcc4");
  const snow = b.mat("#d8e0e8");
  const sky = b.mat("#04060c");
  b.room("car", [0, 0, 2], 2.2, 4, 1.7, { floor: b.mat("#3a3a40"), wall: body, ceiling: b.mat("#6a6e76") }, ["n"]);
  b.box("seat", [1.8, 0.5, 0.8], [0, 0.35, 1.6], seat);
  b.box("wind-front", [2.2, 0.9, 0.06], [0, 1.15, 4.0], b.mat("#8aa0b0", { alpha: 0.35 }), { collide: true }).isPickable = false;
  b.room("lot", [0, 0, 14], 16, 20, 5, { floor: snow, wall: b.mat("#0c1018"), ceiling: sky }, ["s"]);

  b.sign("win-front", ["フロントガラス", "曇り"], [1.6, 0.6], [0, 1.2, 3.95], Math.PI, { bg: "#7a8a96", fg: "#9aaab6", glow: 0.35 });
  b.sign("mark-1", ["あ"], [0.4, 0.4], [-0.4, 1.2, 3.93], Math.PI, { bg: "#7a8a96", fg: "#e8f0f4", glow: 0.45 }).setEnabled(false);
  b.sign("mark-2", ["と"], [0.4, 0.4], [0.4, 1.2, 3.93], Math.PI, { bg: "#7a8a96", fg: "#e8f0f4", glow: 0.45 }).setEnabled(false);
  b.sign("mark-3", ["一人"], [0.5, 0.4], [0, 0.75, 3.93], Math.PI, { bg: "#7a8a96", fg: "#e8f0f4", glow: 0.45 }).setEnabled(false);
  b.sign("heater", ["暖房　弱", "燃料　残り　わずか"], [0.5, 0.25], [-1.08, 1.0, 2.5], Math.PI / 2, { bg: "#1a0a04", fg: "#ff8a40", glow: 0.5 });
  b.sign("footmark", ["足跡　車を一周"], [1.0, 0.3], [0, 1.2, 4.3], Math.PI, { bg: "#d8e0e8", fg: "#222" });

  b.lamp("car", [0, 1.5, 2], "#ffd8a0", 0.3, 5, true);
  b.lamp("lot", [0, 4.6, 12], "#e8f0ff", 0.55, 12, true);

  const fig = { skin: "#c0c8d0", cloth: "#e8e8e8", hair: "#060606", eyes: "#000000", height: 1.0, longHair: true };
  const mk = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0, z], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  mk("o1", -2.5, 6);
  mk("o2", 2.8, 8);
  mk("o3", 0, 5.0);
  return {};
};
