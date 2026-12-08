import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「インターホンの訪問者」の演出データ。
 * 照明 group flat/corr、インターホン intercom、人影 v1〜v3、扉 front-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "interphone-o2tw",
  title: "インターホンの訪問者",
  intro: [
    "一人暮らしのマンション。深夜、インターホンが鳴った。",
    "宅配を頼んだ覚えは、ない。",
  ],
  spawn: { position: [0, 1.6, 2.0], lookAt: [0, 1.5, 9] },
  fog: { color: [0.05, 0.05, 0.05], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "深夜。インターホンのチャイムが鳴った。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "intercom", label: "モニターを見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "画面には、無人の廊下だけ。……廊下の突き当たりが、暗い。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "ring2",
      when: { type: "time", at: 40 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "intercom" }, volume: 0.7 },
        { type: "visible", target: "v1", visible: true },
        { type: "subtitle", text: "二度目のチャイム。モニターの廊下の奥に、人影。", duration: 4 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "v1-gone",
      when: { type: "lookAway", target: "v1", minAngleDeg: 70 },
      requires: ["ring2"],
      actions: [
        { type: "visible", target: "v1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "peep",
      when: { type: "interact", target: "peep", label: "のぞき穴を覗く", maxDistance: 3 },
      requires: ["ring2"],
      actions: [
        { type: "subtitle", text: "外の廊下は、空だ。……なのに、チャイムの余韻が、扉の向こうで、まだ鳴っている。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "ring3",
      when: { type: "time", at: 90 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "intercom" }, volume: 0.8 },
        { type: "visible", target: "v2", visible: true },
        { type: "subtitle", text: "三度目。人影が、一歩、近づいた。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "mail",
      when: { type: "interact", target: "mail", label: "郵便受けを見る", maxDistance: 3 },
      requires: ["ring3"],
      actions: [
        { type: "subtitle", text: "０通。……内側から、細い指が、投入口を押している。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "ring4",
      when: { type: "time", at: 135 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "intercom" }, volume: 0.9 },
        { type: "visible", target: "v2", visible: false },
        { type: "visible", target: "v3", visible: true },
        { type: "lights", group: "corr", on: false },
        { type: "flicker", duration: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "四度目。人影が、ドアの目の前に。廊下の灯りが、消えた。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "knock",
      when: { type: "after", trigger: "ring4", delay: 3 },
      actions: [
        { type: "sound", sound: "knock", at: { node: "front-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.02, duration: 1.5 },
        { type: "subtitle", text: "コン、コン。……チャイムではなく、ノック。", duration: 4 },
        { type: "heartbeat", bpm: 122 },
        { type: "objective", text: "扉から離れる" },
      ],
    },
    {
      id: "unlock",
      when: { type: "time", at: 190 },
      requires: ["knock"],
      actions: [
        { type: "door", door: "front-door", state: "unlock" },
        { type: "sound", sound: "rattle", at: { node: "front-door" }, volume: 0.8 },
        { type: "subtitle", text: "鍵が、外側から、回った。", duration: 3 },
        { type: "heartbeat", bpm: 130 },
      ],
    },
    {
      id: "open",
      when: { type: "interact", target: "peep", label: "のぞき穴を覗く", maxDistance: 3 },
      requires: ["unlock"],
      unless: SCARES,
      actions: [
        { type: "door", door: "front-door", state: "open" },
        { type: "visible", target: "v3", visible: true },
        { type: "move", target: "v3", to: [0, 0, 9.2], duration: 0.8 },
        { type: "sound", sound: "creak", at: { node: "front-door" }, volume: 1.0 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "覗いた目の高さに、こちらを覗き返す、目。扉が、開いた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "unlock", delay: 32 },
      unless: ["open", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "front-door", state: "open" },
        { type: "visible", target: "v3", visible: true },
        { type: "move", target: "v3", to: [0, 0, 9.2], duration: 1.5 },
        { type: "sound", sound: "creak", at: { node: "front-door" }, volume: 1.0 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "v3", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["open", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "v3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "v3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "インターホンの訪問者",
          text: "管理人はインターホンの履歴を確認した。「この時間、呼び出しは、一件もありません」\n玄関のモニターの録画には、あなたが、ドアを内側から開ける映像だけが残っていた。",
        },
      ],
    })),
  ],
};
