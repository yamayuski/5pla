import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「スナックのラストオーダー」の演出データ。
 * interact 連鎖、zone 発火、人影 mama / mama2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sakaba-last-order-dwma",
  title: "スナックのラストオーダー",
  intro: [
    "夜のスナック。",
    "遠くで、ネオンの唸り。",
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
        { type: "subtitle", text: "閉店後のスナック。カウンターの片付けをする。", duration: 5 },
        { type: "objective", text: "カウンターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "counter2", label: "カウンターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "counter2" }, volume: 0.6 },
        { type: "subtitle", text: "カウンターの端に、水割り。コースターに、「いつもの」。誰の、いつものか、わからない。", duration: 5 },
        { type: "objective", text: "ボトル棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bottle", label: "ボトル棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bottle" }, volume: 0.6 },
        { type: "subtitle", text: "ボトルキープの札。全て同じ名前。あなたの名字。日付は、全て、明日以降。", duration: 5 },
        { type: "objective", text: "カラオケ機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "karaoke2", label: "カラオケ機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "karaoke2" }, volume: 0.6 },
        { type: "subtitle", text: "カラオケの予約が、一曲。曲名は、あなたが、一番好きな歌。歌っているのは、あなたの声。", duration: 5 },
        { type: "objective", text: "ボックス席を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "box", label: "ボックス席を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "box" }, volume: 0.6 },
        { type: "subtitle", text: "ボックス席の背もたれが、人の形に、へこんでいる。まだ、揺れている。", duration: 5 },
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
        { type: "subtitle", text: "カラオケ機が、ひとりでに、曲の頭出しをする。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mama", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カウンターの奥に、和服のママ。グラスを、拭き続けている。いつから、そこにいたのか、思い出せない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mama", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mama", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mama2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "カラオケの画面が、血の色に染まる。ママの笑顔が、口から、耳まで、裂けていく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mama2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mama2", visible: false },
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
        { type: "lights", group: "sc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "店の扉に、「準備中」の札が、内側から、掛けられる。照明が、赤に変わる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mama2", visible: true },
        { type: "move", target: "mama2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mama2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mama2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mama2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "スナックのラストオーダー",
          text: "「また、来てね」\n翌朝、店のボトル棚に、新しいボトルが一本。札には、あなたの名前が、書かれていた。",
        },
      ],
    })),
  ],
};
