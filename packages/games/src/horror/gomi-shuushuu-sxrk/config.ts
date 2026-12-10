import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ゴミ集積所の分別」の演出データ。
 * 袋 bag → chart → gate2 → mop の interact 連鎖、zone 発火の暗転、人影 tenant / bagman、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gomi-shuushuu-sxrk",
  title: "ゴミ集積所の分別",
  intro: [
    "夜のゴミ集積所。",
    "生ゴミの匂いと、虫の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "夜のゴミ集積所。明日のゴミ出しの、分別を直す。", duration: 5 },
        { type: "objective", text: "燃えないゴミを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bag", label: "燃えないゴミを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bag" }, volume: 0.6 },
        { type: "subtitle", text: "袋が、内側から、小さく、動く。結び目の下に、あなたの部屋番号の、シール。", duration: 5 },
        { type: "objective", text: "分別表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chart", label: "分別表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "chart" }, volume: 0.6 },
        { type: "subtitle", text: "分別表に、見慣れない区分が、一行。「燃えない・戻らない・住人」。", duration: 5 },
        { type: "objective", text: "鉄扉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "gate2", label: "鉄扉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "gate2" }, volume: 0.6 },
        { type: "subtitle", text: "鉄扉の向こうの、回収車の音。出発の合図は、毎晩、あなたの部屋のベルと、同じ。", duration: 5 },
        { type: "objective", text: "掃除用具を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mop", label: "掃除用具を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mop" }, volume: 0.6 },
        { type: "subtitle", text: "モップの先が、赤い水に、浸っている。床の排水口が、まだ、動いている。", duration: 5 },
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
        { type: "subtitle", text: "集積所の電灯が、一度、消え、袋が、一斉に、膨らむ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tenant", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鉄扉の隙間に、住人。ゴミ袋を抱えたまま、中身を、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tenant", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tenant", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bagman", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "袋の山が、人の形に、立ち上がる。口の結び目が、ゆっくり、解けていく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bagman", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bagman", visible: false },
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
        { type: "lights", group: "gomi", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "袋の擦れる音が、四方で、重なる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gomi", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bagman", visible: true },
        { type: "move", target: "bagman", to: [0.0, 0.0, 4.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bagman", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bagman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bagman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ゴミ集積所の分別",
          text: "「燃えない　人」\n翌朝、回収は、いつも通り、終わった。集積所の分別表には、新しい行。「９０２号室　回収済み」。",
        },
      ],
    })),
  ],
};
