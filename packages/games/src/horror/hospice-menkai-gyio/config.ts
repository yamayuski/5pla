import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ホスピスの面会室」の演出データ。
 * interact 連鎖、zone 発火、人影 menkai-h / menkai-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hospice-menkai-gyio",
  title: "ホスピスの面会室",
  intro: [
    "夜のホスピス。",
    "遠くで、機械の、微かな音。",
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
        { type: "subtitle", text: "夜のホスピス。面会室の灯りを、消して回る。", duration: 5 },
        { type: "objective", text: "面会簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "menkaibo", label: "面会簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "menkaibo" }, volume: 0.6 },
        { type: "subtitle", text: "面会簿の面会者欄。今夜の署名は、あなた。面会相手は、「あなた」。", duration: 5 },
        { type: "objective", text: "窓辺の椅子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "isu3", label: "窓辺の椅子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "isu3" }, volume: 0.6 },
        { type: "subtitle", text: "窓辺の椅子に、体温が、残っている。さっきまで、誰かが、座っていた。", duration: 5 },
        { type: "objective", text: "花瓶を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kabin", label: "花瓶を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kabin" }, volume: 0.6 },
        { type: "subtitle", text: "花瓶の花が、一輪ずつ、枯れていく。枯れる速度に、合わせて、時計が、進む。", duration: 5 },
        { type: "objective", text: "時計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tokei5", label: "時計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tokei5" }, volume: 0.6 },
        { type: "subtitle", text: "時計の針が、午前三時で、止まる。それから、一目盛りずつ、巻き戻る。", duration: 5 },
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
        { type: "subtitle", text: "窓辺の椅子が、きい、と、軋む。座っている、誰かが、いるように。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "menkai-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓辺の椅子に、病衣の人影。窓を、向いたまま、あなたの名前を、何度も、呼ぶ。声が、少しずつ、細くなる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "menkai-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "menkai-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "menkai-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "時計が、止まる。窓辺の人影が、ゆっくり、振り向く。顔が、あなたの顔と、同じだった。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "menkai-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "menkai-h2", visible: false },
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
        { type: "lights", group: "hs2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "面会室の灯りが、一つずつ、消える。廊下の足音が、止まり、扉が、静かに、閉まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hs2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "menkai-h2", visible: true },
        { type: "move", target: "menkai-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "menkai-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "menkai-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "menkai-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ホスピスの面会室",
          text: "「来て、くれたの」\n翌朝、面会簿の最後に、あなたの署名があった。窓辺の椅子の、横に、あなたの上着が、掛かっていた。",
        },
      ],
    })),
  ],
};
