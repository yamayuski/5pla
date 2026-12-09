import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の小さな公園（x=-7〜7, z=0〜22）。南に入口、中央に砂場、東に滑り台、北側にブランコ四台（swing-1〜4）。
 * 人影 kid（滑り台の上）、rider（ブランコ）、街灯 park（group）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const sand = b.mat("#4a4638");
  const sky = b.mat("#04060a");
  const steel = b.mat("#5a5e60");
  b.room("park", [0, 0, 11], 14, 22, 6, { floor: sand, wall: b.mat("#0c1210"), ceiling: sky }, []);
  b.box("pit", [3, 0.2, 3], [-3, 0.1, 6], b.mat("#6a6248"), { collide: false });
  b.box("slide-ladder", [0.6, 2.4, 0.6], [5, 1.2, 8], b.mat("#e8683c"));
  b.box("slide", [0.8, 0.1, 3.0], [5, 1.0, 6.3], b.mat("#d8d8d0"), { collide: false, rotY: 0 });
  b.box("frame-top", [8, 0.12, 0.12], [0, 2.4, 17], steel);
  b.box("frame-l", [0.12, 2.4, 0.12], [-4, 1.2, 17], steel);
  b.box("frame-r", [0.12, 2.4, 0.12], [4, 1.2, 17], steel);
  const seatPos = [-3, -1, 1, 3];
  seatPos.forEach((x, i) => {
    const s = b.box("swing-" + (i + 1), [0.5, 0.06, 0.25], [x, 0.5, 17], b.mat("#8a5a2a"), { collide: false });
    b.register("swing-" + (i + 1), s);
  });
  b.sign("count", ["ブランコ　四台", "夜間　使用禁止"], [1.4, 0.5], [0, 1.6, 0.2], 0, { bg: "#d8d8b8", fg: "#222" });
  b.sign("bench", ["公園利用　九時まで"], [1.2, 0.3], [-6.95, 1.4, 11], Math.PI / 2, { bg: "#e8e0c0", fg: "#222" });

  b.lamp("park", [-4, 4.8, 4], "#ffe8b0", 0.7, 12, true);
  b.lamp("park", [4, 4.8, 14], "#ffe8b0", 0.7, 12, true);

  const fig = { skin: "#b8b4ac", cloth: "#4a5a7a", hair: "#080808", eyes: "#000000", height: 0.7 };
  const kid = b.figure("kid", [5, 2.4, 8], { ...fig }, false);
  kid.rotation.y = Math.PI;
  const rider = b.figure("rider", [-1, 0.5, 17.6], { ...fig, height: 1.0, longHair: true }, false);
  rider.rotation.y = Math.PI;
  return {};
};
