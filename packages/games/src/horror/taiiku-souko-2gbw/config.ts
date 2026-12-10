import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「体育倉庫のマット」の演出データ。
 * 備品表 bihin → tobibako → mat → kago の interact 連鎖、zone 発火の点滅、人影 bukatsu / mattoman、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "taiiku-souko-2gbw",
  title: "体育倉庫のマット",
  intro: [
    "放課後の体育館。",
    "遠くで、ボールの、弾む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.045, 0.04, 0.03], density: 0.03 },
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
        { type: "subtitle", text: "部活の片付け当番。体育倉庫の備品を、数える。", duration: 5 },
        { type: "objective", text: "備品表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bihin", label: "備品表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bihin" }, volume: 0.6 },
        { type: "subtitle", text: "備品表。跳び箱「七段」。実際は、六段。七段目は、誰かが、中に入っている。", duration: 5 },
        { type: "objective", text: "跳び箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tobibako", label: "跳び箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tobibako" }, volume: 0.6 },
        { type: "subtitle", text: "跳び箱が、一段、増えている。上段が、内側から、コツ、コツと、叩かれる。", duration: 5 },
        { type: "objective", text: "マットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mat", label: "マットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mat" }, volume: 0.6 },
        { type: "subtitle", text: "マットが、人の形に、へこむ。誰も、乗っていない。へこみは、あなたの方へ、動く。", duration: 5 },
        { type: "objective", text: "ボールかごを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kago", label: "ボールかごを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "ボールかごの中。ボールが、全て、人の頭の大きさ。目が、あなたを、追う。", duration: 5 },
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
        { type: "subtitle", text: "体育倉庫の扉が、外から、閉められる。照明が、点滅し、数を数える声が、大きくなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bukatsu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "マットの山の陰に、体操着の生徒。膝を抱え、顔を伏せている。数を、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bukatsu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bukatsu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mattoman", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "巻かれたマットの中から、人の手足。ゆっくり、解けて、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mattoman", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mattoman", visible: false },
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
        { type: "lights", group: "ts", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "「もういいかい」の声。跳び箱の蓋が、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ts", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mattoman", visible: true },
        { type: "move", target: "mattoman", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mattoman", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mattoman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mattoman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "体育倉庫のマット",
          text: "「みいつけた」\n翌朝、体育倉庫の跳び箱が、一段、増えていた。中から、あなたの、体操着が、見つかった。",
        },
      ],
    })),
  ],
};
