import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 学校の裏庭の焼却炉（x=-6〜6, z=0〜22）。入口は南の用務員室の裏口、中央に焼却炉 furnace、煙突、落ち葉の山 leaves。
 * 炉の扉 furnace-door、焼却炉の看板 sign、人影 s1〜s3（校舎の窓）、burnt（炉の前）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const dirt = b.mat("#3a3228");
  const sky = b.mat("#04060c");
  const brick = b.mat("#6a3a2a");
  b.room("yard", [0, 0, 11], 12, 22, 6, { floor: dirt, wall: b.mat("#0c1018"), ceiling: sky }, []);
  b.box("furnace-body", [2.4, 2.0, 1.8], [0, 1.0, 14], brick);
  b.cylinder("chimney", 6, 0.8, [0, 3.0, 14.5], brick, { collide: false });
  b.door("furnace-door", [-0.5, 0.2, 13.08], 1.0, 0.9, 0, b.mat("#2a2a2a"), { locked: false, interactive: false });
  b.box("leaves", [1.4, 0.4, 1.2], [-2.8, 0.2, 7], b.mat("#8a6a2a"), { collide: false });
  b.box("school-wall", [12, 5, 0.3], [0, 2.5, 21.8], b.mat("#8a8a80"));

  b.sign("sign", ["焼却炉", "使用後　必ず　施錠"], [1.0, 0.4], [0, 1.9, 12.95], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.sign("leaves-sign", ["落ち葉　あと一山"], [0.7, 0.3], [-2.8, 0.7, 6.4], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.sign("window-1", ["教室　二階"], [1.2, 0.8], [-3.5, 3.0, 21.6], Math.PI, { bg: "#0a0e18", fg: "#2a3040", glow: 0.2 });
  b.sign("window-2", ["教室　二階"], [1.2, 0.8], [3.5, 3.0, 21.6], Math.PI, { bg: "#0a0e18", fg: "#2a3040", glow: 0.2 });
  b.sign("start", ["用務員室　裏口"], [1.0, 0.3], [0, 2.0, 0.2], 0, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("yard", [0, 4.8, 4], "#ffe0a0", 0.6, 10, true);
  b.lamp("furnace", [0, 0.8, 12.5], "#ff6a20", 0.7, 6, true).light.setEnabled(false);

  const fig = { skin: "#9a948c", cloth: "#3a3a40", hair: "#060606", eyes: "#000000", height: 0.8 };
  const mk = (n: string, x: number) => {
    const f = b.figure(n, [x, 2.2, 21.0], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  mk("s1", -3.5);
  mk("s2", 3.5);
  mk("s3", 0);
  const bu = b.figure("burnt", [0, 0, 12.0], { ...fig, height: 1.0, cloth: "#1a1a1a", longHair: true }, false);
  bu.rotation.y = 0;
  return {};
};
