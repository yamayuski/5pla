import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「整体院の骨の音」の演出データ。
 * interact 連鎖、zone 発火、人影 sei-hito / sei-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seitai-in-honemoto-v1-pd4h",
  title: "整体院の骨の音",
  intro: [
    "夜の整体院。",
    "骨が鳴る、乾いた音。",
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
        { type: "subtitle", text: "夜の整体院。肩こりを、治したい。", duration: 5 },
        { type: "objective", text: "ベッドを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bed", label: "ベッドを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "bed" }, volume: 0.6 },
        { type: "subtitle", text: "骨格模型の背骨が、一本、足りない。足りない骨の長さは、あなたの背骨と、同じ。", duration: 5 },
        { type: "objective", text: "骨格模型を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "honemodel", label: "骨格模型を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "honemodel" }, volume: 0.6 },
        { type: "subtitle", text: "問診票。「痛みのある場所」の欄に、全身の絵。全部、赤丸が、ついている。", duration: 5 },
        { type: "objective", text: "問診票を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "monshin", label: "問診票を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "monshin" }, volume: 0.6 },
        { type: "subtitle", text: "電気治療器の、パッドが、勝手に、あなたの背へ。びりびり、と、笑い声のような、ノイズ。", duration: 5 },
        { type: "objective", text: "電気治療器を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "denki", label: "電気治療器を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "denki" }, volume: 0.6 },
        { type: "subtitle", text: "背骨の音が、廊下まで、響く。ぽき、ぽき、ぽき。誰の、骨。", duration: 5 },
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
        { type: "subtitle", text: "ぽき。体の、どこかが、鳴った。施術師は、まだ、手を、触れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sei-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の暗がり、白衣の人影。指を、ぽき、ぽき、と、一本ずつ、鳴らしている。数は、二十本を超えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sei-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sei-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sei-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "人影の腕が、増える。四本、六本。全部の手が、あなたの背骨に、ぎゅう、と、かかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sei-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sei-hito2", visible: false },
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
        { type: "lights", group: "sei", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口のドアが、骨格模型の腕で、押さえられる。電気が、ぱちん、と、落ちる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sei", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sei-hito2", visible: true },
        { type: "move", target: "sei-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sei-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sei-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sei-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "整体院の骨の音",
          text: "「はい、終わり。これで、ずいぶん、軽くなりましたよ」\n翌朝、整体院の骨格模型。背骨が、一本、増えている。見覚えのある、傷が、あった。",
        },
      ],
    })),
  ],
};
