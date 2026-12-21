import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「歩道橋のない地下道」の演出データ。
 * interact 連鎖、zone 発火、人影 cd-hito / cd-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chikadou-f-oceq",
  title: "歩道橋のない地下道",
  intro: [
    "夜の国道地下道。",
    "蛍光灯の唸り、車の振動。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "国道の向こうへ。夜の地下道を、くぐる。", duration: 5 },
        { type: "objective", text: "落書きを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "rakugaki", label: "落書きを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "rakugaki" }, volume: 0.6 },
        { type: "subtitle", text: "非常ボタンの赤い光が、勝手に、点滅する。", duration: 5 },
        { type: "objective", text: "非常ボタンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hijo", label: "非常ボタンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "hijo" }, volume: 0.6 },
        { type: "subtitle", text: "ベビーカーが、ゆっくり、向きを、変える。", duration: 5 },
        { type: "objective", text: "ベビーカーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "stroller", label: "ベビーカーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "stroller" }, volume: 0.6 },
        { type: "subtitle", text: "反射鏡に、誰かの背中が、映る。", duration: 5 },
        { type: "objective", text: "反射鏡を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kagami", label: "反射鏡を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "頭上を、トラックが、通る振動と同時に、足音も。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "落書きの文章が、「たすけて」から、「そのまま」に、変わっている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "cd-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "地下道の奥。反射鏡の中にだけ、映る人影が、ゆっくりと、こちらへ、歩いてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "cd-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "cd-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "cd-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "蛍光灯が、一斉に消え、人影が、非常ボタンの赤い光の中を、全速力で、走ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "cd-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "cd-hito2", visible: false },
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
        { type: "lights", group: "cd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "地上への階段が、シャッターで、降りる。地下道の両端の灯りが、中央へ、向かって、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cd-hito2", visible: true },
        { type: "move", target: "cd-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cd-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cd-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cd-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "歩道橋のない地下道",
          text: "「ここで、いいよ」\n翌朝、地下道の壁に、新しい落書き。あなたの靴跡と、手形が、地上への階段を、塞いでいる。",
        },
      ],
    })),
  ],
};
