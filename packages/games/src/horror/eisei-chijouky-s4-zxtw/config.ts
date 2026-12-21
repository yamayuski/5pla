import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「衛星地上局のアンテナ室」の演出データ。
 * interact 連鎖、zone 発火、人影 eg-hito / eg-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "eisei-chijouky-s4-zxtw",
  title: "衛星地上局のアンテナ室",
  intro: [
    "夜の山の施設。",
    "機械の唸り、ノイズ。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "山の上の地上局で、夜間の交信を確認する。", duration: 5 },
        { type: "objective", text: "受信機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "jushin", label: "受信機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "jushin" }, volume: 0.6 },
        { type: "subtitle", text: "記録紙に、手書きの文字。「聞こえていますか」", duration: 5 },
        { type: "objective", text: "モニターラックを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "rakku", label: "モニターラックを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "rakku" }, volume: 0.6 },
        { type: "subtitle", text: "モニターの波形が、鼓動と同じ形になる。", duration: 5 },
        { type: "objective", text: "記録紙を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kiroku", label: "記録紙を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kiroku" }, volume: 0.6 },
        { type: "subtitle", text: "非常電源の唸りが、何かの息遣いに、聞こえる。", duration: 5 },
        { type: "objective", text: "非常電源を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "dengen", label: "非常電源を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "dengen" }, volume: 0.6 },
        { type: "subtitle", text: "受信機から、あなたの声の、数秒前の録音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "受信機の波形。返信の間隔が、三十秒から、少しずつ、縮んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "eg-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥、ノイズだらけのモニターの前に、人影。アンテナと同じ角度に、首を傾けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "eg-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "eg-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "eg-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全モニターが人の顔に変わり、人影が、ノイズと一緒に、あなたの視界を埋める。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "eg-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "eg-hito2", visible: false },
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
        { type: "lights", group: "eg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "外のアンテナが、ゆっくり、こちらを向く。屋外への扉の警告灯が、赤に変わる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "eg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "eg-hito2", visible: true },
        { type: "move", target: "eg-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "eg-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "eg-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "eg-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "衛星地上局のアンテナ室",
          text: "「受信、完了」\n翌朝、地上局の記録に、前夜の交信ログが、全て、あなたの声。送信先は、空の同じ一点。",
        },
      ],
    })),
  ],
};
