import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「簗場の夜網」の演出データ。
 * interact 連鎖、zone 発火、人影 kawa-h / kawa-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yana-ba-ayu-tagz",
  title: "簗場の夜網",
  intro: [
    "夜の簗場。",
    "川の、さらさらという音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の簗場。番小屋で、見張りをする。", duration: 5 },
        { type: "objective", text: "簗を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yana", label: "簗を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yana" }, volume: 0.6 },
        { type: "subtitle", text: "簗に、白いものが、掛かっている。魚ではない。人の、髪の、束。", duration: 5 },
        { type: "objective", text: "網を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ami", label: "網を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ami" }, volume: 0.6 },
        { type: "subtitle", text: "網が、重い。引き上げると、濡れた着物が、一枚。持ち主の体温が、まだ、ある。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chouchin2", label: "提灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chouchin2" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の火が、川の方へ、傾く。水面に、無数の灯りが、近づく。", duration: 5 },
        { type: "objective", text: "魚籠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "biku", label: "魚籠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "biku" }, volume: 0.6 },
        { type: "subtitle", text: "魚籠の中に、水。覗くと、自分の顔が、映り、それが、瞬きをしない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "川の流れが、一瞬、止まる。それから、逆に、流れ始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kawa-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "川の中ほどに、白い着物の人影。胸まで水に浸かって、流れに逆らい、こちらへ、歩いてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kawa-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kawa-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kawa-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "簗が、一斉に、弾け飛ぶ。川から、無数の白い手が、小屋の窓を、叩き割って、伸びてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kawa-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kawa-h2", visible: false },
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
        { type: "lights", group: "yn2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "川の水位が、上がる。小屋の戸の下から、水が、染み込み、足首に、髪が、絡む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yn2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kawa-h2", visible: true },
        { type: "move", target: "kawa-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kawa-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kawa-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kawa-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "簗場の夜網",
          text: "「つかまえた」\n翌朝、簗に、あなたの帽子が、掛かっていた。川下の岸には、濡れた足跡が、小屋まで、続いていた。",
        },
      ],
    })),
  ],
};
