import type { Mesh } from "@babylonjs/core/Meshes/mesh";
import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 地方空港の手荷物受取所（x=-6〜6, z=0〜16）。南の入国側の戸 gate-d（z=0）から入り、北端に出口 exit-sign。
 * 中央（0, 8）に周回するベルト（長方形の軌道 x=±1.8, z=8±3.2）。荷物 bag-1〜3（黒）と自分の荷物 mybag / mybag-2 / mybag-3（赤・名札付き）。
 * 表示板 board（board-b は後半）。最後に mybag-3 から出てくる crawler。フック：beltStop / beltGo / showBag。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6e70");
  const wall = b.mat("#c0c4c4");
  const belt = b.mat("#1a1a1c", { specular: 0.3 });
  const black = b.mat("#18181c");
  const red = b.mat("#a01818");

  b.room("hall", [0, 0, 8], 12, 16, 3, { floor, wall, ceiling: wall }, ["s"]);
  b.wallWithGap("south", "x", [0, 0, 0], 12, 3, [0, 1.2, 2.2], wall);
  b.door("gate-d", [-0.6, 0, 0], 1.2, 2.2, 0, b.mat("#8a8e90", { specular: 0.4 }), { open: true, interactive: false });
  b.box("belt-base", [4.2, 0.5, 8.2], [0, 0.25, 8], belt);
  b.box("belt-core", [2.2, 0.55, 4.4], [0, 0.28, 8], b.mat("#0a0a0c"));
  b.sign("exit-sign", ["到着出口  EXIT", "→ 到着ロビー"], [1.5, 0.4], [0, 2.5, 15.9], Math.PI, { bg: "#0a3a1a", fg: "#80ff90", glow: 0.9 });
  b.sign("board", ["受取所 3番", "お荷物 ご確認ください"], [1.6, 0.5], [0, 2.4, 0.1], Math.PI, { bg: "#08080c", fg: "#ffd060", glow: 0.8 });
  const boardB = b.sign("board-b", ["受取所 3番", "お客様の お荷物は 三個です"], [1.6, 0.5], [0, 2.4, 0.12], Math.PI, { bg: "#200808", fg: "#ff5040", glow: 0.9 });
  boardB.setEnabled(false);
  b.lamp("hall", [-3, 2.8, 4], "#e8f0f0", 0.7, 9, true);
  b.lamp("hall", [3, 2.8, 8], "#e8f0f0", 0.7, 9, true);
  b.lamp("hall", [-3, 2.8, 13], "#e8f0f0", 0.7, 9, true);
  for (let i = 0; i < 4; i++) {
    b.box(`cart-${i}`, [0.6, 0.9, 0.9], [-5 + (i % 2) * 0.1, 0.45, 3 + i * 3], b.mat("#8a8e90"), { collide: false });
  }

  const bags: Array<{ m: Mesh; p: number; speed: number; on: boolean }> = [];
  const mk = (name: string, mat: typeof black, p: number, speed: number, on: boolean) => {
    const m = b.box(name, [0.7, 0.5, 0.3], [0, 0.8, 0], mat, { collide: false });
    m.setEnabled(on);
    b.register(name, m);
    bags.push({ m, p, speed, on });
    return m;
  };
  mk("bag-1", black, 0, 0.5, true);
  mk("bag-2", black, 5, 0.5, true);
  mk("bag-3", black, 10, 0.5, true);
  mk("mybag", red, 3, 0.5, false);
  mk("mybag-2", red, 8, 0.5, false);
  mk("mybag-3", red, 13, 0.5, false);

  const crawler = b.figure("crawler", [-1.8, 0.45, 8], { skin: "#bcc0b8", cloth: "#d8d0c8", hair: "#060606", eyes: "#000000", longHair: true, height: 0.85 }, false);
  crawler.rotation.y = -Math.PI / 2;

  const HX = 1.8;
  const HZ = 3.2;
  const P = 2 * (2 * HX + 2 * HZ);
  const place = (p: number): [number, number] => {
    let t = ((p % P) + P) % P;
    if (t < 2 * HX) return [-HX + t, 8 - HZ];
    t -= 2 * HX;
    if (t < 2 * HZ) return [HX, 8 - HZ + t];
    t -= 2 * HZ;
    if (t < 2 * HX) return [HX - t, 8 + HZ];
    t -= 2 * HX;
    return [-HX, 8 + HZ - t];
  };
  let moving = true;
  let speed = 0.7;
  return {
    update: (_g, dt) => {
      if (moving) {
        for (const bg of bags) {
          bg.p += speed * dt;
        }
      }
      for (const bg of bags) {
        const [x, z] = place(bg.p);
        bg.m.position.x = x;
        bg.m.position.z = z;
      }
    },
    custom: {
      beltStop: (g) => {
        moving = false;
        const mb = bags[5];
        if (mb) {
          mb.m.setEnabled(true);
          mb.p = 2 * HX + 2 * HZ + 2 * HX + HZ;
        }
        g.audio?.play("thud", { x: 0, y: 0.5, z: 8 }, 0.8);
      },
      beltFast: () => {
        speed = 2.4;
      },
      showBoard: () => {
        boardB.setEnabled(true);
      },
      bagOut: (g) => {
        const mb = bags[5]?.m;
        if (mb) {
          mb.rotation.x = -0.9;
        }
        g.audio?.play("rattle", { x: -1.8, y: 0.5, z: 8 }, 0.9);
      },
    },
  };
};
