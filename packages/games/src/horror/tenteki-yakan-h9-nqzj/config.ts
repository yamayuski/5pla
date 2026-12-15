import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「点滴スタンドの影」の演出データ。
 * interact 連鎖、zone 発火、人影 ty-hito / ty-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tenteki-yakan-h9-nqzj",
  title: "点滴スタンドの影",
  intro: [
    "夜の病棟。",
    "遠くで、ナースコールの、音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 9.0] },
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
        { type: "subtitle", text: "夜勤の巡回。懐中電灯を持って、病棟を歩く。", duration: 5 },
        { type: "objective", text: "点滴スタンドを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tenteki", label: "点滴スタンドを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tenteki" }, volume: 0.6 },
        { type: "subtitle", text: "ナースカートの記録。患者名の欄に、あなたの名前。", duration: 5 },
        { type: "objective", text: "ナースカートを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cart", label: "ナースカートを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "cart" }, volume: 0.6 },
        { type: "subtitle", text: "車椅子が、ひとりでに、数センチ、進む。", duration: 5 },
        { type: "objective", text: "車椅子を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kuruma", label: "車椅子を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "kuruma" }, volume: 0.6 },
        { type: "subtitle", text: "面会者名簿の最後の行。時刻は、ちょうど、今。", duration: 5 },
        { type: "objective", text: "面会者名簿を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "meibo", label: "面会者名簿を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "点滴の雫が、一滴、床に。ぽたり、ぽたり、近づく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "スタンドの位置が、さっきより、廊下側に近い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ty-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥、病衣の人影。点滴スタンドを引いて、ゆっくり、近づいてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ty-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ty-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ty-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "病衣の人影が、スタンドを振り回して走る。点滴の管が、あなたの腕に、絡みつく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ty-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ty-hito2", visible: false },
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
        { type: "lights", group: "ty", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の防火扉が閉まる。ナースコールが、あなたの周りで、一斉に鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ty", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ty-hito2", visible: true },
        { type: "move", target: "ty-hito2", to: [0.0, 0.0, 8.1], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ty-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ty-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ty-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "点滴スタンドの影",
          text: "「点滴、交換の時間です」\n翌朝、病棟の記録。夜勤の看護師の欄は、空白。あなたのベッドに、点滴だけ、揺れている。",
        },
      ],
    })),
  ],
};
