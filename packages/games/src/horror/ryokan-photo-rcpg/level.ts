import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 旅先の古い旅館の大広間（x=-5〜5, z=0〜13、畳敷き）。南の入口 entry（z=0）、手前に三脚 tripod（z=2）、
 * 左右の座布団（x=±2.5, z=4・6.5・9）に人影 guest-1〜6（最初は非表示）、奥の上座（z=12）に host。
 * 床の間の掛軸 kakejiku（kakejiku-b は後半）。フック：flash（撮影のフラッシュ音と一瞬の発光）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const tatami = b.mat("#7a7448");
  const wall = b.mat("#b8a888");
  const wood = b.mat("#4a3020");
  const cushion = b.mat("#6a2030");

  b.room("hall", [0, 0, 6.5], 10, 13, 2.8, { floor: tatami, wall, ceiling: wood }, ["s"]);
  b.wallWithGap("south", "x", [0, 0, 0], 10, 2.8, [0, 1.0, 2.1], wall);
  b.door("entry", [-0.5, 0, 0], 1.0, 2.1, 0, wood, { open: true, interactive: false });
  b.box("table", [1.2, 0.35, 8], [0, 0.18, 6.5], wood);
  for (const [i, sx, z] of [[1, -2.5, 4], [2, 2.5, 4], [3, -2.5, 6.5], [4, 2.5, 6.5], [5, -2.5, 9], [6, 2.5, 9]] as const) {
    b.box(`cushion-${i}`, [0.7, 0.1, 0.7], [sx, 0.05, z], cushion, { collide: false });
    const f = b.figure(`guest-${i}`, [sx, 0.12, z], { skin: "#b8bcb4", cloth: i % 2 ? "#202838" : "#38202a", hair: "#060606", eyes: "#000000", longHair: i % 3 === 0, height: 0.82 }, false);
    f.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2;
  }
  const tri = b.box("tripod", [0.1, 1.3, 0.1], [0, 0.65, 2], b.mat("#202020"));
  b.register("tripod", tri);
  b.box("camera", [0.3, 0.2, 0.2], [0, 1.4, 2], b.mat("#101010", { specular: 0.5 }), { collide: false });
  b.sign("tripod-tag", ["集合写真  ご自由に"], [0.6, 0.2], [0, 1.0, 1.93], Math.PI, { bg: "#e8e0c0", fg: "#301808", glow: 0.2 });
  b.sign("kakejiku", ["歓　迎", "ご宿泊 六名様"], [1.0, 1.4], [0, 1.6, 12.94], Math.PI, { bg: "#e0d8b8", fg: "#201008", glow: 0.15 });
  const kb = b.sign("kakejiku-b", ["満　席", "ご宿泊 七名様"], [1.0, 1.4], [0, 1.6, 12.93], Math.PI, { bg: "#d8c8a8", fg: "#600808", glow: 0.3 });
  kb.setEnabled(false);
  b.lamp("hall", [-2.5, 2.4, 4], "#ffcf80", 0.6, 8, true);
  b.lamp("hall", [2.5, 2.4, 9], "#ffcf80", 0.6, 8, true);
  b.lamp("alcove", [0, 2.2, 12], "#ff4020", 0.5, 4, true).light.setEnabled(false);
  const host = b.figure("host", [0, 0.1, 12], { skin: "#c4c8c0", cloth: "#d8d0c0", hair: "#e8e8e8", eyes: "#000000", longHair: true, height: 0.9 }, false);
  host.rotation.y = Math.PI;

  let fl = 0;
  return {
    update: (g, dt) => {
      if (fl > 0) {
        fl = Math.max(0, fl - dt);
      }
      void g;
    },
    custom: {
      flash: (g) => {
        fl = 0.3;
        g.audio?.play("stinger", { x: 0, y: 1.4, z: 2 }, 0.3);
        g.audio?.play("buzz", { x: 0, y: 1.4, z: 2 }, 0.5);
      },
      guestNote: () => {
        kb.setEnabled(true);
      },
    },
  };
};
