import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「砂防ダムの点検通路」の演出データ。
 * interact 連鎖、zone 発火、人影 doro-h / doro-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sabou-dam-tenken-z5dl",
  title: "砂防ダムの点検通路",
  intro: [
    "豪雨後の砂防ダム。",
    "水の、ごうごうという音。",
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
        { type: "subtitle", text: "豪雨の夜の砂防ダム。堤体を、点検する。", duration: 5 },
        { type: "objective", text: "水位計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suii2", label: "水位計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "suii2" }, volume: 0.6 },
        { type: "subtitle", text: "水位計の水位が、堤体の高さを、超えている。ダムは、とうに、決壊しているはず。", duration: 5 },
        { type: "objective", text: "排水孔を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haisui2", label: "排水孔を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "haisui2" }, volume: 0.6 },
        { type: "subtitle", text: "排水孔の奥から、爪で壁を、掻く音。数が、増えていく。", duration: 5 },
        { type: "objective", text: "点検灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tenkentou", label: "点検灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tenkentou" }, volume: 0.6 },
        { type: "subtitle", text: "点検灯の光が、通路に、人の影を、映す。影は、こちらを、向いて、数が、一つ、多い。", duration: 5 },
        { type: "objective", text: "手すりを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tesuri", label: "手すりを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tesuri" }, volume: 0.6 },
        { type: "subtitle", text: "手すりに、泥の手形。外側から、掴んだように。五本の指が、全部、折れている。", duration: 5 },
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
        { type: "subtitle", text: "通路の奥の排水孔から、ごぼ、ごぼ、と、水音が、這い上がってくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "doro-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の先に、泥まみれの人影。壁に、手をつき、ずるずると、這うように、近づいてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "doro-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "doro-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "doro-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "排水孔から、泥水が、噴き出す。泥の中から、無数の腕が、通路の天井まで、立ち上がり、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "doro-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "doro-h2", visible: false },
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
        { type: "lights", group: "sb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通路の鉄扉が、泥水の圧で、軋み、閉まる。足元の泥が、膝まで、上がってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "doro-h2", visible: true },
        { type: "move", target: "doro-h2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "doro-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "doro-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "doro-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "砂防ダムの点検通路",
          text: "「やっと、みつけた」\n翌朝、砂防ダムの点検記録には、一人分の足跡が、堤体の外へ、続いていた。引きずった、跡と共に。",
        },
      ],
    })),
  ],
};
