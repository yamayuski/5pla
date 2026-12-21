import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「変電所の巡視」の演出データ。
 * 変圧器 transformer → breaker → panel → clipboard の interact 連鎖、zone 発火の唸り、人影 fence / shock、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hendensho-junshi-91ps",
  title: "変電所の巡視",
  intro: [
    "夜の変電所。",
    "碍子の、唸る音。",
  ],
  spawn: { position: [0, 1.6, 0.6], lookAt: [0, 1.3, 7] },
  fog: { color: [0.04, 0.04, 0.03], density: 0.014 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜間の変電所。巡視簿を持って、機器の異常を確かめる。", duration: 5 },
        { type: "objective", text: "変圧器を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "transformer", label: "変圧器を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "transformer" }, volume: 0.6 },
        { type: "subtitle", text: "変圧器の唸りが、人の声の高さ。耳を寄せると、あなたの名を、呼んでいる。", duration: 5 },
        { type: "objective", text: "ブレーカーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "breaker", label: "ブレーカーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "breaker" }, volume: 0.6 },
        { type: "subtitle", text: "ブレーカーが、一つずつ、勝手に、切れる。切れるたび、柵の外の影が、一歩、近づく。", duration: 5 },
        { type: "objective", text: "制御盤を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "panel", label: "制御盤を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "panel" }, volume: 0.6 },
        { type: "subtitle", text: "制御盤の表示。「構内　在室　二名」。あなたの他に、もう一人、点滅している。", duration: 5 },
        { type: "objective", text: "巡視簿を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "clipboard", label: "巡視簿を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "clipboard" }, volume: 0.6 },
        { type: "subtitle", text: "巡視簿の最終欄。「異常なし」の判が、一つ、あなたの筆跡で、押してある。まだ、書いてない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "唸りが、全部の機器で、揃う。床の砂利が、弾けるように、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fence", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "制御盤の脇に、作業服の人影。感電したように、片手を、突き出して、固まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "fence", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "fence", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shock", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暗い奥から、光る目の人影が、碍子の唸りと一緒に、こちらへ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shock", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shock", visible: false },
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
        { type: "lights", group: "sub", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全灯が、落ちる。非常灯だけが、赤く、点る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sub", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shock", visible: true },
        { type: "move", target: "shock", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shock", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shock" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shock" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "変電所の巡視",
          text: "「異常なし」\n翌朝、変電所の巡視簿に、「異常なし」の判が、二つ並んでいた。一つは、焼け焦げた、あなたの指の形だった。",
        },
      ],
    })),
  ],
};
