import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「深夜ラジオのリクエスト」の演出データ。
 * interact 連鎖、zone 発火、人影 nr-hito / nr-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "night-radio-request-booth-d9r-r0be",
  title: "深夜ラジオのリクエスト",
  intro: [
    "深夜のラジオ局。",
    "機材の低いハム。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "深夜ラジオの生放送。パーソナリティ。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mic", label: "マイクを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mic" }, volume: 0.6 },
        { type: "subtitle", text: "ハガキの文面。「今、あなたの後ろに、いますよ。ラジオネーム：あなた」", duration: 5 },
        { type: "objective", text: "ハガキを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hagaki", label: "ハガキを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "hagaki" }, volume: 0.6 },
        { type: "subtitle", text: "ミキサーのフェーダーが、勝手に、上がる。マイクが、あなたの息を、拾い始める。", duration: 5 },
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
        { type: "subtitle", text: "次のハガキ。「あなたの、あした、の、予定」。細かく、すべて、当たっている。最後の行は、今夜。", duration: 5 },
        { type: "objective", text: "ON AIRランプを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "onair", label: "ON AIRランプを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "onair" }, volume: 0.6 },
        { type: "subtitle", text: "ヘッドホンの向こうの、ノイズの中から、「おくりものです」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "「リスナーのお便り、ご紹介」台本に、ない一枚。ハガキが、手元に、置かれていた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nr-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ガラスの向こうのサブ。ヘッドホンの人影が、ミキサーを触る。こちらの声に、同じ口の動きを合わせている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nr-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nr-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nr-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "サブのガラスが、内側から、割れる。ヘッドホンを外した人影が、あなたの口を、ふさぎ、「ここから、生放送」。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nr-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nr-hito2", visible: false },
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
        { type: "lights", group: "nr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ON AIRのランプが、赤く点き、スタジオの扉が、防音扉のまま、がちり、と、閉まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nr-hito2", visible: true },
        { type: "move", target: "nr-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nr-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nr-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nr-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "深夜ラジオのリクエスト",
          text: "「以上、お相手は、あなたでした」\n翌朝、ラジオ局の録音。放送のない時間帯に、あなたの声が、無音のまま、三十分、流れていた。最後の一言だけが、聞き取れた。「ありがとう」。",
        },
      ],
    })),
  ],
};
