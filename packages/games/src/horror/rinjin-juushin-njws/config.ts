import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「隣人の足音の階数」の演出データ。
 * interact 連鎖、zone 発火、人影 rinjin / rinjin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rinjin-juushin-njws",
  title: "隣人の足音の階数",
  intro: [
    "深夜のマンション。",
    "エレベーターの、駆動音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "深夜のマンション。エレベーターで、自宅へ、帰る。", duration: 5 },
        { type: "objective", text: "エレベーターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "elevator", label: "エレベーターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "elevator" }, volume: 0.6 },
        { type: "subtitle", text: "階数表示が、存在しない階を、示す。「十三」と、赤く、点滅。", duration: 5 },
        { type: "objective", text: "階数表示を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kaisu", label: "階数表示を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaisu" }, volume: 0.6 },
        { type: "subtitle", text: "郵便受けの名前が、全部、空欄。一つだけ、あなたの名前。", duration: 5 },
        { type: "objective", text: "郵便受けを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "post", label: "郵便受けを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "post" }, volume: 0.6 },
        { type: "subtitle", text: "非常階段の扉の向こうから、足音。一階ごとに、上ってくる音。", duration: 5 },
        { type: "objective", text: "非常階段の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijokai", label: "非常階段の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "hijokai" }, volume: 0.6 },
        { type: "subtitle", text: "廊下の突き当たりの部屋から、テレビの音。あなたの部屋の、いつもの音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "エレベーターが、チン、と、鳴った。ドアが、開く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rinjin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の突き当たりに、部屋着の隣人。ドアを、少しだけ開け、こちらを、覗いている。足音は、背後から、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rinjin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rinjin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rinjin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての部屋のドアが、一斉に開く。無数の隣人が、廊下に、溢れ出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rinjin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rinjin2", visible: false },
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
        { type: "lights", group: "rj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "エレベーターが、閉まり、下りていく。非常階段の扉が、外から、押さえられる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rinjin2", visible: true },
        { type: "move", target: "rinjin2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rinjin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rinjin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rinjin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "隣人の足音の階数",
          text: "「おかえり」\n翌朝、あなたの部屋の隣に、新しい表札。あなたの名前が、あった。",
        },
      ],
    })),
  ],
};
