import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「社宅の廊下の足音」の演出データ。
 * 鍵 akibeya → keiji2 → mado16 → breaker2 の interact 連鎖、zone 発火のノック、人影 hitokage / hitokage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shatai-keirou-p9jf",
  title: "社宅の廊下の足音",
  intro: [
    "古い社宅の夜。",
    "遠くで、テレビの、ざわめき。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.045, 0.04, 0.035], density: 0.035 },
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
        { type: "subtitle", text: "古い社宅。夜の見回りを、する。", duration: 5 },
        { type: "objective", text: "空き部屋の鍵を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "akibeya", label: "空き部屋の鍵を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "akibeya" }, volume: 0.6 },
        { type: "subtitle", text: "鍵棚の札が、全て「在室」に裏返っている。入居者の欄は、空白。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "keiji2", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keiji2" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の回覧。「本日夜、テレビの音量に、ご注意ください」。回覧印が、全戸、押されている。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mado16", label: "窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "mado16" }, volume: 0.6 },
        { type: "subtitle", text: "廊下のドアの下の光が、全て、同じ番組。ニュースのアナウンサーが、あなたの名前を、読み上げている。", duration: 5 },
        { type: "objective", text: "ブレーカーを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "breaker2", label: "ブレーカーを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "breaker2" }, volume: 0.6 },
        { type: "subtitle", text: "ブレーカーを落としても、テレビの光は、消えない。電気の通っていない、はずなのに。", duration: 5 },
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
        { type: "subtitle", text: "廊下の全てのドアが、一斉に、ノックされる。内側から。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hitokage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の廊下に、人影。ドアの隙間の光に照らされ、一つ一つのドアの前で、立ち止まっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hitokage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hitokage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hitokage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "管理室のドアの下からも、テレビの光。ドアが、静かに開き、光の中から、スーツの人影が、無言で、入ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hitokage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hitokage2", visible: false },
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
        { type: "lights", group: "st", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下のドアの前の足音が、管理室の前で、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "st", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hitokage2", visible: true },
        { type: "move", target: "hitokage2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hitokage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hitokage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hitokage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "社宅の廊下の足音",
          text: "「続いて、速報です」\n翌朝、社宅の全戸の郵便受けに、新しい入居者の、名前札が、差し込まれていた。あなたの名前が、百二十枚。",
        },
      ],
    })),
  ],
};
