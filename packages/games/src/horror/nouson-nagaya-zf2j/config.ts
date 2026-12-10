import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「納屋の脱穀機」の演出データ。
 * 道具掛け dougu → dakkoku → tawara → hashigo の interact 連鎖、zone 発火の唸り、人影 hyakusho / kamaotoko、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "nouson-nagaya-zf2j",
  title: "納屋の脱穀機",
  intro: [
    "収穫祭の前夜、農家の納屋。",
    "遠くで、虫の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.045, 0.03], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "収穫祭の前夜、農家の納屋。道具の数を、数え直す。", duration: 5 },
        { type: "objective", text: "道具掛けを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "dougu", label: "道具掛けを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dougu" }, volume: 0.6 },
        { type: "subtitle", text: "鎌が、一本、足りない。壁に、鎌の形の跡。その跡が、少しずつ、下へ、動いている。", duration: 5 },
        { type: "objective", text: "脱穀機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "dakkoku", label: "脱穀機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "dakkoku" }, volume: 0.6 },
        { type: "subtitle", text: "脱穀機が、勝手に回る。止めても、中から、人の声。「刈れ、刈れ」。", duration: 5 },
        { type: "objective", text: "俵を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tawara", label: "俵を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tawara" }, volume: 0.6 },
        { type: "subtitle", text: "俵が、一つ、重い。中から、小さく、「出して」。縄が、内側から、ほどけていく。", duration: 5 },
        { type: "objective", text: "梯子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hashigo", label: "梯子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "hashigo" }, volume: 0.6 },
        { type: "subtitle", text: "梯子の上の藁山が、人の形に、盛り上がる。鎌の刃が、藁から、光る。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "納屋の戸が、外から、閉まる。脱穀機が、全開で、唸り出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hyakusho", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "納屋の隅に、麦わら帽の農夫。鎌を持ったまま、背を向けて、肩を震わせている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hyakusho", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hyakusho", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kamaotoko", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "梯子の上の藁の山から、鎌を引きずる人影。「収穫じゃ」と、囁きながら、降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kamaotoko", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kamaotoko", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "nn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "梯子が、ギシ、ギシと、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kamaotoko", visible: true },
        { type: "move", target: "kamaotoko", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kamaotoko", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kamaotoko" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kamaotoko" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "納屋の脱穀機",
          text: "「収穫じゃ」\n翌朝、納屋の脱穀機の中から、あなたの帽子が、籾殻にまみれて、見つかった。籾の中に、爪が、混ざっていた。",
        },
      ],
    })),
  ],
};
