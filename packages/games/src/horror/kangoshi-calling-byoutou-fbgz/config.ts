import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ナースコールの八号室」の演出データ。
 * interact 連鎖、zone 発火、人影 kanja5 / kanja6、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kangoshi-calling-byoutou-fbgz",
  title: "ナースコールの八号室",
  intro: [
    "夜の病棟。",
    "遠くで、モニターの電子音。",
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
        { type: "subtitle", text: "夜勤の病棟。コールに、応答する。", duration: 5 },
        { type: "objective", text: "ナースステーションを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "station", label: "ナースステーションを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "station" }, volume: 0.6 },
        { type: "subtitle", text: "コール表示盤の「八」が、点滅。八号室のネームプレートは、空欄。", duration: 5 },
        { type: "objective", text: "コール表示盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "call", label: "コール表示盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "call" }, volume: 0.6 },
        { type: "subtitle", text: "ナースステーションのカルテ棚。八号室のカルテの、患者名は、あなた。", duration: 5 },
        { type: "objective", text: "八号室の扉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "room8", label: "八号室の扉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "room8" }, volume: 0.6 },
        { type: "subtitle", text: "車椅子が、自分で、廊下を、少し、進んだ。", duration: 5 },
        { type: "objective", text: "車椅子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kurumaisu", label: "車椅子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kurumaisu" }, volume: 0.6 },
        { type: "subtitle", text: "八号室の扉の向こうから、点滴スタンドを、引きずる音。", duration: 5 },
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
        { type: "subtitle", text: "ナースコールが、鳴る。表示盤の番号は、「八」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanja5", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の突き当たりに、車椅子の人影。背を向け、ナースコールを、握り、何度も、押し続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanja5", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanja5", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanja6", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての病室のコールが、一斉に鳴り響く。扉が開き、全員が、あなたに、手を、伸ばす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanja6", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanja6", visible: false },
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
        { type: "lights", group: "nc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "八号室の扉が、少し、開く。中から、息の音と、呼ぶ声。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanja6", visible: true },
        { type: "move", target: "kanja6", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanja6", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja6" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanja6" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ナースコールの八号室",
          text: "「お待たせ、しました」\n翌朝、八号室のネームプレートには、あなたの名前が、入っていた。ナースコールは、今も、ときどき、鳴る。",
        },
      ],
    })),
  ],
};
