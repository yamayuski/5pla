import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜間診療の歯科医院の待合室（x=-3〜3, z=0〜7）と診察室（x=-3〜3, z=7〜11）。南の入口 front-door（z=0）、北の診察室の戸 exam-door（z=7）。
 * 受付に番号札発券機 ticket（調べる）、北壁に呼出表示 board / board-b / board-c、東西の壁際の椅子に患者の人影 pat1〜4（最初は非表示）。
 * 診察室に dentist。灯り group wait（待合室）/ exam（診察室）。フック：callBlink。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9a98");
  const wall = b.mat("#d8dcd8");
  const chair = b.mat("#2a5a6a");
  const examWall = b.mat("#b0c4c4");

  b.room("wait", [0, 0, 3.5], 6, 7, 2.6, { floor, wall, ceiling: wall }, ["s", "n"]);
  b.wallWithGap("front", "x", [0, 0, 0], 6, 2.6, [0, 1.0, 2.1], wall);
  b.door("front-door", [-0.5, 0, 0], 1.0, 2.1, 0, b.mat("#6a7a78"), { open: true, interactive: false });
  b.wallWithGap("partition", "x", [0, 0, 7], 6, 2.6, [0, 1.0, 2.1], wall);
  b.door("exam-door", [-0.5, 0, 7], 1.0, 2.1, 0, b.mat("#8a9a98"), { interactive: false });
  b.room("exam", [0, 0, 9], 6, 4, 2.6, { floor, wall: examWall, ceiling: wall }, ["s"]);
  b.box("exam-chair", [0.8, 0.6, 1.6], [0, 0.3, 9.4], b.mat("#c8d0d0", { specular: 0.4 }));
  b.box("exam-arm", [0.1, 1.8, 0.1], [1.0, 1.2, 9.0], b.mat("#6a6e70"), { collide: false });
  b.lamp("exam", [0, 2.3, 9], "#e8fff8", 0.8, 6, true).light.setEnabled(false);
  b.lamp("wait", [0, 2.4, 2.5], "#f4f8f4", 0.7, 8, true);
  b.lamp("wait", [0, 2.4, 5.5], "#f4f8f4", 0.7, 8, true);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      b.box(`chair-${sx}-${i}`, [0.6, 0.45, 0.6], [sx * 2.5, 0.22, 2 + i * 1.5], chair, { collide: false });
      b.box(`chair-back-${sx}-${i}`, [0.1, 0.5, 0.6], [sx * 2.8, 0.7, 2 + i * 1.5], chair, { collide: false });
    }
  }
  const ticket = b.box("ticket", [0.4, 0.9, 0.3], [-2.4, 0.45, 0.6], b.mat("#c8c8c0"));
  b.register("ticket", ticket);
  b.sign("ticket-sign", ["番号札", "お取りください"], [0.4, 0.2], [-2.4, 1.0, 0.44], Math.PI, { bg: "#f0ecd8", fg: "#103040", glow: 0.3 });
  b.sign("board", ["ただいまの診察", "11 番"], [1.2, 0.6], [0, 1.9, 6.88], Math.PI, { bg: "#080c10", fg: "#60ff90", glow: 0.9 });
  const bb = b.sign("board-b", ["ただいまの診察", "13 番"], [1.2, 0.6], [0, 1.9, 6.87], Math.PI, { bg: "#080c10", fg: "#ffc040", glow: 0.9 });
  const bc = b.sign("board-c", ["ただいまの診察", "14 番　14 番　14 番"], [1.2, 0.6], [0, 1.9, 6.86], Math.PI, { bg: "#200808", fg: "#ff4040", glow: 1.0 });
  bb.setEnabled(false);
  bc.setEnabled(false);
  b.sign("rules", ["診察のご案内", "お名前ではなく番号でお呼びします", "お名前を呼ばれても 返事をしないでください"], [1.0, 0.6], [-2.94, 1.6, 4.5], -Math.PI / 2, { bg: "#f0ecd8", fg: "#301808", glow: 0.2 });

  const st = { skin: "#b8bcb4", cloth: "#303840", hair: "#060606", eyes: "#000000", longHair: false, height: 0.82 };
  const seats: Array<[string, number, number]> = [["pat1", -2.5, 2], ["pat2", 2.5, 3.5], ["pat3", -2.5, 5], ["pat4", 2.5, 5]];
  for (const [n, x, z] of seats) {
    const f = b.figure(n, [x, 0.2, z], { ...st, longHair: n === "pat3" }, false);
    f.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2;
  }
  const dentist = b.figure("dentist", [0, 0, 7.9], { skin: "#e0e0dc", cloth: "#f4f4f0", hair: "#e8e8e8", eyes: "#000000", longHair: false, height: 1.05 }, false);
  dentist.rotation.y = Math.PI;

  let blink = 0;
  return {
    update: (g, dt) => {
      if (blink > 0) {
        blink = Math.max(0, blink - dt);
        bc.setEnabled(Math.floor(g.elapsed * 6) % 2 === 0 || blink <= 0);
      }
    },
    custom: {
      callBlink: (g) => {
        blink = 3;
        bc.setEnabled(true);
        g.audio?.play("chime", { x: 0, y: 2, z: 6.9 }, 0.9);
      },
    },
  };
};
