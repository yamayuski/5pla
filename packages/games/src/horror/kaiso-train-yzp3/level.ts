import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 回送電車の最後尾車両。細長い一室（x=-1.5〜1.5, z=0〜20）。始点 z=0 側が最後尾、z=20 に乗務員室の扉。
 * 左右（x=±1.1）に長椅子。座席の人影 p1〜p5 は最初は非表示。乗務員室（z=20〜23）に conductor。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a38");
  const wall = b.mat("#b9b7a8");
  const seat = b.mat("#2c4a6a");
  const glass = b.mat("#05080c", { alpha: 0.6, specular: 0.8 });
  const rail = b.mat("#8a8a8a", { specular: 0.6 });

  b.room("car", [0, 0, 10], 3, 20, 2.5, { floor, wall, ceiling: wall }, ["n"]);
  b.wallWithGap("front", "x", [0, 0, 20], 3, 2.5, [0, 1.0, 2.1], wall);
  b.room("cab", [0, 0, 21.6], 3, 3.2, 2.5, { floor, wall: b.mat("#6a6a62"), ceiling: wall }, ["s"]);
  b.door("front-door", [-0.5, 0, 20], 1.0, 2.1, 0, b.mat("#7a7a70"), { locked: true, interactive: false });
  b.sign("cab-sign", ["乗務員室", "関係者以外立入禁止"], [0.9, 0.35], [0, 2.3, 19.95], Math.PI, {
    bg: "#d8d8d0",
    fg: "#222",
    glow: 0.3,
  });
  b.sign("route-board", ["次は 終点", "回送 ー 乗車できません"], [1.2, 0.3], [0, 2.2, 0.1], 0, {
    bg: "#101010",
    fg: "#ff9a30",
    glow: 0.8,
  });
  const ride = b.sign("route-board2", ["次は 　　　", "ご乗車ありがとうございました"], [1.2, 0.3], [0, 2.2, 10.1], 0, {
    bg: "#101010",
    fg: "#ff4020",
    glow: 0.9,
  });
  ride.setEnabled(false);

  // 長椅子と窓
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const z = 2.4 + i * 4.6;
      b.box(`bench-${sx}-${i}`, [0.55, 0.45, 2.4], [sx * 1.15, 0.23, z], seat);
      b.box(`back-${sx}-${i}`, [0.12, 0.6, 2.4], [sx * 1.43, 0.75, z], seat, { collide: false });
      b.box(`window-${sx}-${i}`, [0.05, 0.9, 1.9], [sx * 1.47, 1.5, z], glass, { collide: false }).isPickable = false;
    }
  }
  for (let i = 0; i < 6; i++) {
    b.box(`strap-${i}`, [0.04, 0.04, 0.04], [0, 2.2, 2 + i * 3.2], rail, { collide: false });
    b.box(`pole-${i}`, [0.05, 2.5, 0.05], [0, 1.25, 3.5 + i * 3.2], rail);
  }
  b.lamp("car", [0, 2.3, 3], "#e8f0e0", 0.7, 8, true);
  b.lamp("car", [0, 2.3, 10], "#e8f0e0", 0.7, 8, true);
  b.lamp("car", [0, 2.3, 17], "#e8f0e0", 0.7, 8, true);
  b.lamp("cab", [0, 2.3, 21.6], "#ff5030", 0.5, 5, true).light.setEnabled(false);

  // 座席に座る人影（顔は +z 側＝後ろ向きに座って、あとで face で向き直る）
  const style = { skin: "#b9bdb5", cloth: "#2a2a2e", hair: "#070707", eyes: "#000000", height: 0.8 };
  const spots: Array<[string, number, number, number]> = [
    ["p1", -1.15, 7.0, Math.PI / 2],
    ["p2", 1.15, 11.6, -Math.PI / 2],
    ["p3", -1.15, 16.2, Math.PI / 2],
    ["p4", 1.15, 6.9, -Math.PI / 2],
    ["p5", 1.15, 16.3, -Math.PI / 2],
  ];
  for (const [n, x, z, ry] of spots) {
    const f = b.figure(n, [x, 0.25, z], { ...style, longHair: n === "p3" }, false);
    f.rotation.y = ry;
  }
  const conductor = b.figure(
    "conductor",
    [0, 0, 22.2],
    { skin: "#c4c8c0", cloth: "#1c2c4c", hair: "#050505", eyes: "#000000", longHair: false },
    false,
  );
  conductor.rotation.y = Math.PI;

  let shakeT = 0;
  return {
    update: (g, dt) => {
      if (shakeT > 0) {
        shakeT = Math.max(0, shakeT - dt);
        g.camera.position.x += Math.sin(g.elapsed * 14) * 0.0006 * shakeT;
      }
    },
    custom: {
      showStation: () => {
        ride.setEnabled(true);
      },
      brake: (g) => {
        shakeT = 3;
        g.audio?.play("rumble", { x: 0, y: 0.5, z: 10 }, 0.8);
      },
    },
  };
};
