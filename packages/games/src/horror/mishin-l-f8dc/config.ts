import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「家庭科室のミシン」の演出データ。
 * interact 連鎖、zone 発火、人影 ms-hito / ms-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mishin-l-f8dc",
  title: "家庭科室のミシン",
  intro: [
    "夜の校舎の家庭科室。",
    "ミシンの音、秒針。",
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
        { type: "subtitle", text: "放課後の片付け。ミシンの糸を、確かめる。", duration: 5 },
        { type: "objective", text: "ミシンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mishin", label: "ミシンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mishin" }, volume: 0.6 },
        { type: "subtitle", text: "ミシンが、ひとりでに、ガタガタと、動く。", duration: 5 },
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
        { type: "subtitle", text: "型紙が、一枚、風もなく、滑り落ちる。", duration: 5 },
        { type: "objective", text: "マネキンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "manekin", label: "マネキンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "manekin" }, volume: 0.6 },
        { type: "subtitle", text: "マネキンの首が、少し、あなたへ、傾く。", duration: 5 },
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
        { type: "sound", sound: "breath", at: { node: "tachi" }, volume: 0.6 },
        { type: "subtitle", text: "裁ち台の鋏が、勝手に、開く。", duration: 5 },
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
        { type: "subtitle", text: "縫い目の文字。あなたの名前が、一針ずつ、縫われて、いる。最後の一文字が、足りない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ms-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "裁ち台の向こう。マネキンが、増えている。一体だけ、こちらを向き、縫い目だらけの顔を、持ち上げた。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ms-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ms-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ms-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "マネキンの縫い目が、一斉に、裂ける。糸を引いて、顔が、覆いかぶさってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ms-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ms-hito2", visible: false },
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
        { type: "lights", group: "ms", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の出口が、糸で、縫い付けられるように、閉まる。蛍光灯が、一本ずつ、切れていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ms", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ms-hito2", visible: true },
        { type: "move", target: "ms-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ms-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ms-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ms-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "家庭科室のミシン",
          text: "「できあがり」\n翌朝、家庭科室のマネキンの縫い目に、あなたの名前。制服の袖が、一つ、足りない。",
        },
      ],
    })),
  ],
};
