import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「回覧板が回ってくる」の演出データ。
 * 回覧板 board / 玄関 front / 電話 phone / テーブル table の interact 連鎖、人影 neighbor / wife、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kairanban-ie-s6fd",
  title: "回覧板が回ってくる",
  intro: [
    "夜九時の自宅。",
    "玄関で、誰かが、ドアを、叩いた。",
  ],
  spawn: { position: [0, 1.6, 5.0], lookAt: [0, 1.3, 1] },
  fog: { color: [0.06, 0.06, 0.05], density: 0.011 },
  ambient: { intensity: 0.28, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "knock", at: { node: "front" }, volume: 0.6 },
        { type: "subtitle", text: "夜九時。玄関で、コツ、コツ、と音。ドアの下に、回覧板が、差し込まれていた。", duration: 5 },
        { type: "objective", text: "回覧板を開く" },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "board", label: "回覧板を開く", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "board" }, volume: 0.5 },
        { type: "subtitle", text: "判子の欄。前の家の判子は、全部、今夜の日付で、まだ、湿っている。次の家の欄は、あなたの家。", duration: 5 },
        { type: "objective", text: "玄関を確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "f1",
      when: { type: "interact", target: "front", label: "玄関を確かめる", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "front" }, volume: 0.7 },
        { type: "subtitle", text: "覗き穴の向こうに、誰もいない。足音が、廊下の側へ、回り込んでいく。", duration: 5 },
        { type: "objective", text: "居間の電話を見る" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "phone", label: "電話に出る", maxDistance: 3 },
      requires: ["f1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "phone" }, volume: 0.7 },
        { type: "subtitle", text: "ツー。ツー。「……回してくれましたか」。隣の、田中さんの声。三年前に、亡くなった。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "n1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "neighbor", visible: true },
        { type: "sound", sound: "knock", at: { node: "front" }, volume: 0.5 },
        { type: "subtitle", text: "玄関に、近所の人影。回覧板を、受け取る形に、手を、伸ばしている。", duration: 4 },
        { type: "face", target: "neighbor" },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "n1-gone",
      when: { type: "lookAway", target: "neighbor", minAngleDeg: 70 },
      requires: ["n1"],
      actions: [
        { type: "visible", target: "neighbor", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "table", label: "テーブルを見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "table" }, volume: 0.6 },
        { type: "subtitle", text: "テーブルに、湯飲みが、人数ぶん、並んでいる。自分の分は、まだ、熱い。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 148 },
      actions: [
        { type: "visible", target: "wife", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "居間の奥に、家族の影。回覧板の判子を、あなたの名前で、押している。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "wife", minAngleDeg: 70 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "wife", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 170 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "ie", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "玄関のチャイムが、鳴った。全員、順番に。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ie", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "neighbor", visible: true },
        { type: "move", target: "neighbor", to: [-3.0, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "neighbor", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "neighbor" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "neighbor" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "回覧板が回ってくる",
          text: "「次は、あなたの番ですよ」\n翌朝、町内の回覧板には、あなたの家の判子が、全部の欄に押してあった。次の家の欄には、誰の名前もなかった。",
        },
      ],
    })),
  ],
};
