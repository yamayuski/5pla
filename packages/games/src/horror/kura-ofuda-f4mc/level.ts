import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 古い土蔵の中（x=-2.5〜2.5, z=0〜5）。南に重い戸 kura-door（z=0）、北の中央に長持 chest（蓋 chest-lid はフック openChest で開く）。
 * 四方の壁に札を貼る場所 spot-n（北）/ spot-e（東）/ spot-s（南）/ spot-w（西）と、貼った札 ofuda-n/e/s/w（最初は非表示）。
 * 棚 shelf-*、灯り group kura。長持から現れる oni（白い人影、最初は非表示）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4034");
  const wall = b.mat("#a89878");
  const wood = b.mat("#3a2616");
  const lacquer = b.mat("#2a1810", { specular: 0.5 });

  b.room("kura", [0, 0, 2.5], 5, 5, 3, { floor, wall, ceiling: wood }, ["s"]);
  b.wallWithGap("south", "x", [0, 0, 0], 5, 3, [1.5, 1.0, 2.0], wall);
  b.door("kura-door", [1.0, 0, 0], 1.0, 2.0, 0, wood, { open: true, interactive: false });
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      b.box(`shelf-${sx}-${i}`, [0.5, 2.0, 1.0], [sx * 2.2, 1.0, 1.2 + i * 1.3], wood, { collide: false });
      b.box(`jar-${sx}-${i}`, [0.25, 0.3, 0.25], [sx * 2.1, 1.3, 1.2 + i * 1.3], b.mat("#6a5a48"), { collide: false });
    }
  }
  const chest = b.box("chest", [1.2, 0.6, 0.7], [0, 0.3, 4.4], lacquer);
  b.register("chest", chest);
  const lid = b.box("chest-lid", [1.2, 0.08, 0.7], [0, 0.64, 4.4], lacquer, { collide: false });
  b.register("chest-lid", lid);
  const mk = (id: string, pos: [number, number, number], rotY: number, label: string[]) => {
    b.sign(`spot-${id}`, label, [0.4, 0.55], pos, rotY, { bg: "#d8c8a0", fg: "#a08060", glow: 0.15 });
    const o = b.sign(`ofuda-${id}`, ["封", "鎮"], [0.3, 0.5], [pos[0] + Math.sin(rotY) * -0.01, pos[1], pos[2] + Math.cos(rotY) * -0.01], rotY, { bg: "#f4f0e0", fg: "#b01010", glow: 0.5 });
    o.setEnabled(false);
  };
  mk("n", [-1.4, 1.6, 4.9], 0, ["貼る場所", "（北）"]);
  mk("e", [2.4, 1.6, 2.5], Math.PI / 2, ["貼る場所", "（東）"]);
  mk("s", [-1.4, 1.6, 0.1], Math.PI, ["貼る場所", "（南）"]);
  mk("w", [-2.4, 1.6, 2.5], -Math.PI / 2, ["貼る場所", "（西）"]);
  b.sign("memo", ["蔵あけの 心得", "四方に札を貼り終えるまで", "長持を 見ないこと"], [0.8, 0.6], [0.5, 1.7, 0.1], Math.PI, { bg: "#f0ecd8", fg: "#301808", glow: 0.2 });
  b.lamp("kura", [0, 2.8, 1.5], "#ffcc80", 0.6, 6, true);
  b.lamp("kura", [0, 2.8, 3.8], "#ffcc80", 0.5, 5, true);
  const oni = b.figure("oni", [0, 0.4, 4.4], { skin: "#e8e4dc", cloth: "#f0ece4", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  oni.rotation.y = Math.PI;
  let open = 0;
  return {
    update: (g, dt) => {
      if (open > 0) {
        open = Math.min(open + dt, 3);
        lid.rotation.x = -Math.min(1.3, open * 0.8);
        lid.position.y = 0.64 + Math.min(0.25, open * 0.1);
      }
      void g;
    },
    custom: {
      openChest: (g) => {
        open = 0.01;
        g.audio?.play("creak", { x: 0, y: 0.6, z: 4.4 }, 0.9);
      },
      rattleChest: (g) => {
        g.audio?.play("rattle", { x: 0, y: 0.5, z: 4.4 }, 0.9);
      },
    },
  };
};
