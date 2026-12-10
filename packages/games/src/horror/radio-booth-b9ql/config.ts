import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「深夜ラジオの生放送ブース」の演出データ。
 * 進行表 shinkou → mic → mixer → onair の interact 連鎖、zone 発火の足音、人影 gesuto / nankai、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "radio-booth-b9ql",
  title: "深夜ラジオの生放送ブース",
  intro: [
    "深夜のラジオ局。",
    "遠くで、廊下の、足音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.03, 0.045], density: 0.02 },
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
        { type: "subtitle", text: "深夜の生放送ブース。最後のメールを、読む。", duration: 5 },
        { type: "objective", text: "進行表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shinkou", label: "進行表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shinkou" }, volume: 0.6 },
        { type: "subtitle", text: "進行表の最後。「あなたの最期の言葉」。コーナーは、あと五分。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mic", label: "マイクを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "mic" }, volume: 0.6 },
        { type: "subtitle", text: "マイクが、勝手に入る。あなたの声が、数秒遅れで、廊下から、聞こえる。", duration: 5 },
        { type: "objective", text: "ミキサーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mixer", label: "ミキサーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mixer" }, volume: 0.6 },
        { type: "subtitle", text: "ミキサーの全チャンネルが、振り切れる。入力は、全て、「廊下」。", duration: 5 },
        { type: "objective", text: "ON AIR灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "onair", label: "ON AIR灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "onair" }, volume: 0.6 },
        { type: "subtitle", text: "ON AIRの赤が、点く。放送中。リスナーは、スタジオの外に、一人。", duration: 5 },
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
        { type: "subtitle", text: "廊下の足音が、ドアのすぐ外で、止まる。ON AIRの灯が、点滅を始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gesuto", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ガラスの向こうの副調整室に、スタッフ。ヘッドホンを付けたまま、全員が、こちらを向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gesuto", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gesuto", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nankai", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "スタジオの奥のドアが、静かに開く。ヘッドホンのコードを、首に巻いた人影が、入ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nankai", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nankai", visible: false },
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
        { type: "lights", group: "rb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ドアが、軋んで、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nankai", visible: true },
        { type: "move", target: "nankai", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nankai", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nankai" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nankai" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "深夜ラジオの生放送ブース",
          text: "「それでは、お別れです」\n翌朝、深夜ラジオの録音に、あなたの最後の読み上げが、残っていた。最後の十秒は、悲鳴で、埋まっていた。",
        },
      ],
    })),
  ],
};
