import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「縫製工場のミシン列」の演出データ。
 * interact 連鎖、zone 発火、人影 hosei-hito / hosei-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hosei-koujou-misin-m2xk-pyuh",
  title: "縫製工場のミシン列",
  intro: [
    "夜の縫製工場。",
    "ミシンの低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "夜勤の縫製工場。ラインを、回す。", duration: 5 },
        { type: "objective", text: "ミシンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mishin", label: "ミシンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mishin" }, volume: 0.6 },
        { type: "subtitle", text: "動いているミシンの下に、赤い糸が、床を、這って、あなたの足元まで。", duration: 5 },
        { type: "objective", text: "型紙を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "katagami", label: "型紙を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "katagami" }, volume: 0.6 },
        { type: "subtitle", text: "型紙の寸法が、あなたの背丈に、ぴったり。肩幅まで、同じ。", duration: 5 },
        { type: "objective", text: "糸巻きを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ito", label: "糸巻きを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ito" }, volume: 0.6 },
        { type: "subtitle", text: "糸巻きの糸が、黒髪に、すり替わっている。巻くたび、重くなる。", duration: 5 },
        { type: "objective", text: "裁ち台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tachi", label: "裁ち台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tachi" }, volume: 0.6 },
        { type: "subtitle", text: "裁ち台の布に、人の輪郭。ハサミの跡が、輪郭に、沿っている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ミシンが、一台、勝手に、タタタ、と、鳴った。電源は、入っていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hosei-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ミシン台に向かう、縫い子の人影。針の動きが、早すぎる。指ごと、縫っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hosei-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hosei-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hosei-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全部のミシンが、同時に、唸る。縫い子が、振り向く。口が、縫い合わされて、いる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hosei-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hosei-hito2", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ラインの電源が、すべて、落ちる。非常口の鍵が、糸で、縫い付けられる。ミシンの針が、一斉に、上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hosei-hito2", visible: true },
        { type: "move", target: "hosei-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hosei-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hosei-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hosei-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "縫製工場のミシン列",
          text: "「しつけ、おわりました」\n翌朝、工場に、あなたの上着の、背中だけが、丁寧に、縫い合わされて、置かれていた。",
        },
      ],
    })),
  ],
};
