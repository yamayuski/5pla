import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 古い一軒家の脱衣所と風呂（x=-1.5〜1.5, z=0〜6）。南の戸 w-door（z=0）から入り、z=3 の仕切りの先が浴室（戸 bath-door、浴槽 tub）。
 * 脱衣所の東壁（x=1.5, z=1.5）に洗面台 basin と鏡 mirror（mirror-b はひび割れ版）。鏡の向こう側 x=2.0 に reflection が立つ。
 * 灯り group wash（脱衣所）/ bath（浴室）。フック：tubDrain（浴槽から排水音）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const tile = b.mat("#8a9a9a");
  const wall = b.mat("#b8c0b4");
  const wood = b.mat("#6a5038");
  const white = b.mat("#d8dcd8", { specular: 0.5 });

  b.room("wash", [0, 0, 1.5], 3, 3, 2.4, { floor: wood, wall, ceiling: wall }, ["s", "e"]);
  b.wallWithGap("w-south", "x", [0, 0, 0], 3, 2.4, [0, 1.0, 2.0], wall);
  b.door("w-door", [-0.5, 0, 0], 1.0, 2.0, 0, wood, { open: true, interactive: false });
  b.box("east-wall-lo", [0.1, 0.9, 3], [1.5, 0.45, 1.5], wall);
  b.box("east-wall-hi", [0.1, 0.5, 3], [1.5, 2.15, 1.5], wall, { collide: false });
  b.box("east-wall-n", [0.1, 2.4, 0.8], [1.5, 1.2, 0.4], wall);
  b.box("east-wall-s", [0.1, 2.4, 0.8], [1.5, 1.2, 2.6], wall);
  b.box("mirror-wall-fill", [0.04, 1.0, 1.4], [1.5, 1.4, 1.5], b.mat("#05080a", { alpha: 0.3 }), { collide: false }).isPickable = false;
  b.box("mirror-room-wall", [0.1, 2.4, 3.2], [2.9, 1.2, 1.5], wall, { collide: false });
  b.room("bathroom", [0, 0, 4.5], 3, 3, 2.4, { floor: tile, wall: tile, ceiling: wall }, ["s"]);
  b.wallWithGap("partition", "x", [0, 0, 3], 3, 2.4, [0, 1.0, 2.0], tile);
  b.door("bath-door", [-0.5, 0, 3], 1.0, 2.0, 0, wood, { interactive: false });
  b.box("tub", [1.4, 0.6, 2.0], [0.7, 0.3, 4.7], white);
  b.sign("tub-water", ["湯  42℃"], [0.5, 0.2], [0.7, 0.62, 3.65], Math.PI, { bg: "#103040", fg: "#a0e0ff", glow: 0.5 });
  const tubB = b.sign("tub-water-b", ["湯  3℃"], [0.5, 0.2], [0.7, 0.62, 3.64], Math.PI, { bg: "#080c10", fg: "#6090c0", glow: 0.3 });
  tubB.setEnabled(false);
  const basin = b.box("basin", [0.5, 0.9, 0.8], [1.2, 0.45, 1.5], white);
  b.register("basin", basin);
  const mirrorGlass = b.box("mirror", [0.04, 0.8, 0.9], [1.48, 1.5, 1.5], b.mat("#aab4b8", { alpha: 0.3, specular: 0.9 }), { collide: false });
  mirrorGlass.isPickable = false;
  b.register("mirror", mirrorGlass);
  const mirrorB = b.sign("mirror-b", ["ひ　び"], [0.9, 0.8], [1.47, 1.5, 1.5], Math.PI / 2, { bg: "#202428", fg: "#ff4040", glow: 0.5 });
  mirrorB.setEnabled(false);
  b.sign("note", ["お風呂は 一人ずつ", "鏡は 見すぎない"], [0.6, 0.4], [-1.46, 1.6, 1.4], -Math.PI / 2, { bg: "#e8e0c8", fg: "#301808", glow: 0.2 });
  b.lamp("wash", [0, 2.2, 1.5], "#ffe0a8", 0.6, 5, true);
  b.lamp("bath", [0, 2.2, 4.5], "#c8f0e8", 0.5, 5, true);

  const refl = b.figure("reflection", [2.0, 0, 1.5], { skin: "#c8ccc4", cloth: "#20202c", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  refl.rotation.y = -Math.PI / 2;
  const bathFig = b.figure("bath-fig", [0.7, 0.3, 5.4], { skin: "#b0b8b4", cloth: "#d8d8d8", hair: "#060606", eyes: "#000000", longHair: true, height: 0.9 }, false);
  bathFig.rotation.y = Math.PI;

  return {
    custom: {
      tubDrain: (g) => {
        tubB.setEnabled(true);
        g.audio?.play("drip", { x: 0.7, y: 0.5, z: 4.7 }, 0.9);
      },
      mirrorCrack: (g) => {
        mirrorB.setEnabled(true);
        g.audio?.play("stinger", { x: 1.5, y: 1.5, z: 1.5 }, 0.6);
      },
    },
  };
};
