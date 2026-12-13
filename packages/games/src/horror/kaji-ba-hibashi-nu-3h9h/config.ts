import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鍛冶場の火床」の演出データ。
 * interact 連鎖、zone 発火、人影 kaji-oni / kaji-oni2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaji-ba-hibashi-nu-3h9h",
  title: "鍛冶場の火床",
  intro: [
    "夜の鍛冶場。",
    "炭の爆ぜる音。",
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
        { type: "subtitle", text: "夜の鍛冶場。刀を、冷ます。", duration: 5 },
        { type: "objective", text: "火床を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hodo", label: "火床を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hodo" }, volume: 0.6 },
        { type: "subtitle", text: "金床に、新しい打ち跡。槌の跡が、人の手の、大きさ。", duration: 5 },
        { type: "objective", text: "金床を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kanadoko", label: "金床を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kanadoko" }, volume: 0.6 },
        { type: "subtitle", text: "水槽の水が、赤く、にごる。刀を入れた覚えは、ない。", duration: 5 },
        { type: "objective", text: "水槽を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mizubune", label: "水槽を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "mizubune" }, volume: 0.6 },
        { type: "subtitle", text: "刀身に、顔が映る。目を、閉じている。そのまぶたが、ゆっくり、開く。", duration: 5 },
        { type: "objective", text: "刀を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "katana", label: "刀を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "katana" }, volume: 0.6 },
        { type: "subtitle", text: "槌の音が、遠くから。壁の向こうで、誰かが、あなたの背丈の鉄を、打っている。", duration: 5 },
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
        { type: "subtitle", text: "火床の炭が、ぱち、と、はぜた。鞴が、誰も押していないのに、ひと息、吹いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaji-oni", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "火床の奥、炎に照らされた、鍛冶師の影。槌を、振り上げたまま、固まっている。顔が、焼けただれている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaji-oni", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaji-oni", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaji-oni2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "炉の炎が、爆ぜる。鍛冶師の影が、槌を、振り下ろしながら、こちらへ、全速で、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaji-oni2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaji-oni2", visible: false },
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
        { type: "lights", group: "kj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鍛冶場の戸が、熱で、膨らみ、閉まる。炉の火が、勢いを増し、影が、壁いっぱいに、伸びる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaji-oni2", visible: true },
        { type: "move", target: "kaji-oni2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaji-oni2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaji-oni2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaji-oni2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鍛冶場の火床",
          text: "「うちなおし」\n翌朝、鍛冶場の金床に、人の形の、鉄の塊が、あった。叩かれた跡に、あなたの服の模様が、残っていた。",
        },
      ],
    })),
  ],
};
