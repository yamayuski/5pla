import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 古い雑居ビルのエレベーター。かご（x=-1〜1, z=-2.2〜0）の前面に扉 cab-door、西の壁に階数ボタン panel。
 * 扉の先（z=0〜8）に、階ごとに差し替わる廊下が重なっている：hA（4階）・hB（13階）・hC（地下1階）。
 * 廊下はフック showFloor で名前の接頭辞（hA- / hB- / hC-）ごとに表示を切り替え、灯りは group la / lb / lc。
 * 人影：far4（4階の奥）、near（地下の手前）、inside（最後にかごの隅）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const cabWall = b.mat("#8a8a80", { specular: 0.4 });
  const cabFloor = b.mat("#4a4a46");
  const woodHall = b.mat("#8a7a5a");
  const woodWall = b.mat("#c8c0a8");
  const redWall = b.mat("#6a1a1a");
  const redFloor = b.mat("#3a1010");
  const conc = b.mat("#58585a");
  const concDark = b.mat("#303032");

  b.room("cab", [0, 0, -1.1], 2, 2.2, 2.4, { floor: cabFloor, wall: cabWall, ceiling: cabWall }, ["n"]);
  b.wallWithGap("cab-front", "x", [0, 0, 0], 2, 2.4, [0, 1.0, 2.1], cabWall);
  b.door("cab-door", [-0.5, 0, 0], 1.0, 2.1, 0, b.mat("#a8aaa8", { specular: 0.6 }), { interactive: false });
  const panel = b.sign("panel", ["1　　4　　13　　B1", "◀▶　　　　　　　　▶◀"], [0.5, 0.5], [-0.93, 1.3, -0.5], -Math.PI / 2, { bg: "#1a1a1c", fg: "#ffb030", glow: 0.8 });
  void panel;
  const floorInd = b.sign("cab-ind", ["1"], [0.4, 0.3], [0, 2.1, -2.08], 0, { bg: "#080808", fg: "#ff6a20", glow: 0.9 });
  void floorInd;
  b.lamp("cab", [0, 2.2, -1.1], "#ffe8c0", 0.55, 4.5, true);

  const hall = (p: string, grp: string, floor: typeof conc, wall: typeof conc, sign: string, signBg: string, lamp: string) => {
    b.room(`${p}`, [0, 0, 4.1], 4, 8, 2.6, { floor, wall, ceiling: wall }, ["s"]);
    b.sign(`${p}-sign`, [sign], [0.8, 0.4], [0, 2.2, 7.9], Math.PI, { bg: signBg, fg: "#ffffff", glow: 0.5 });
    b.box(`${p}-door`, [1, 2.1, 0.08], [1.4, 1.05, 7.95], b.mat("#3a3228"), { collide: false });
    const l = b.lamp(grp, [0, 2.4, 4], lamp, 0.7, 8, true);
    l.light.setEnabled(false);
  };
  hall("hA", "la", woodHall, woodWall, "4F", "#103060", "#fff0d0");
  hall("hB", "lb", redFloor, redWall, "13F", "#601010", "#ff6040");
  hall("hC", "lc", concDark, conc, "B1", "#202020", "#9ab0c0");

  const far4 = b.figure("far4", [0, 0, 7.2], { skin: "#bcc0b8", cloth: "#2a2a30", hair: "#060606", eyes: "#000000", longHair: false, height: 1.0 }, false);
  far4.rotation.y = Math.PI;
  const near = b.figure("near", [0, 0, 3.4], { skin: "#a8b0ac", cloth: "#20242a", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  near.rotation.y = Math.PI;
  const inside = b.figure("inside", [0, 0, -1.9], { skin: "#c4c8c0", cloth: "#e0d8cc", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  inside.rotation.y = 0;

  const show = (prefix: string) => {
    for (const m of b.scene.meshes) {
      if (/^h[ABC]-?/.test(m.name) && m.name.startsWith("h")) {
        m.setEnabled(m.name.startsWith(prefix));
      }
    }
  };
  show("none");
  return {
    custom: {
      showA: () => show("hA"),
      showB: () => show("hB"),
      showC: () => show("hC"),
      hideAll: () => show("none"),
      ride: (g) => {
        g.audio?.play("rumble", { x: 0, y: 1, z: -1 }, 0.9);
      },
    },
  };
};
