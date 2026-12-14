import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ミラーハウスの出口」の演出データ。
 * interact 連鎖、zone 発火、人影 mh-hito / mh-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mirror-house-soto-no-te-p3x-mcja",
  title: "ミラーハウスの出口",
  intro: [
    "閉園後のミラーハウス。",
    "音楽の止まった、遊園地。",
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
        { type: "subtitle", text: "閉園後の遊園地。ミラーハウスの、見回り。", duration: 5 },
        { type: "objective", text: "大鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagami1", label: "大鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "kagami1" }, volume: 0.6 },
        { type: "subtitle", text: "大鏡の中の自分。笑っている。あなたは、笑っていない。", duration: 5 },
        { type: "objective", text: "歪みの鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yugami", label: "歪みの鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "yugami" }, volume: 0.6 },
        { type: "subtitle", text: "歪みの鏡。足が、四本、ある。振り向くと、あなたの足は、二本。", duration: 5 },
        { type: "objective", text: "案内図を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "map", label: "案内図を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "map" }, volume: 0.6 },
        { type: "subtitle", text: "案内図に、赤い丸。現在地。丸が、ゆっくり、動いている。こちらへ。", duration: 5 },
        { type: "objective", text: "床のラインを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "line", label: "床のラインを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "line" }, volume: 0.6 },
        { type: "subtitle", text: "床のライン。途中で、消えている。鏡の中では、続いている。", duration: 5 },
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
        { type: "subtitle", text: "鏡の中の自分が、一拍、遅れて、振り向いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mh-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鏡の通路の奥、背中を向けた人影。鏡に映る数が、実際の数より、一人、多い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mh-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mh-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mh-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "正面の鏡が、割れる。割れ目から、あなたと同じ顔が、何十枚も、一斉に、抜け出してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mh-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mh-hito2", visible: false },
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
        { type: "lights", group: "mh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口の鏡が、全部、行き止まりに、すり替わる。どの鏡にも、あなたが、手を、あてている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "mh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mh-hito2", visible: true },
        { type: "move", target: "mh-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mh-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mh-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mh-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ミラーハウスの出口",
          text: "「みつけた。こっちが、ほんもの」\n翌朝、ミラーハウスの鏡の中に、あなたが、並んでいた。ひとりだけ、鏡の外側で、笑っていた。",
        },
      ],
    })),
  ],
};
