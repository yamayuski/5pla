import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「絵馬掛所の願い事」の演出データ。
 * 絵馬の壁 ema → juyo → saisen → goshin の interact 連鎖、zone 発火の擦れ音、人影 miko / negai、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jinja-ema-shoumon-jtgj",
  title: "絵馬掛所の願い事",
  intro: [
    "初詣の準備の神社。",
    "遠くで、鈴の、一度だけ鳴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.04, 0.035], density: 0.04 },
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
        { type: "subtitle", text: "初詣の準備。神社の絵馬掛所に、絵馬を、掛け直す。", duration: 5 },
        { type: "objective", text: "絵馬の壁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ema", label: "絵馬の壁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "ema" }, volume: 0.6 },
        { type: "subtitle", text: "絵馬の願い事。「あの人が、帰ってきますように」。筆跡が、あなたの字に、似ている。", duration: 5 },
        { type: "objective", text: "授与所の帳面を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "juyo", label: "授与所の帳面を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "juyo" }, volume: 0.6 },
        { type: "subtitle", text: "授与の帳面。最後の一枚。納め人の欄に、あなたの名前。願い事は、「叶えて」。", duration: 5 },
        { type: "objective", text: "賽銭箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "saisen", label: "賽銭箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "saisen" }, volume: 0.6 },
        { type: "subtitle", text: "賽銭箱から、硬貨ではなく、爪が、落ちる音。蓋が、内側から、持ち上がる。", duration: 5 },
        { type: "objective", text: "御神木の窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "goshin", label: "御神木の窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "goshin" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の御神木に、無数の絵馬が、吊るされ、全てが、小屋の方へ、揺れている。", duration: 5 },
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
        { type: "subtitle", text: "境内の風が止む。絵馬の擦れる音が、小屋の四方から、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "miko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の隅に、巫女。絵馬を、一枚ずつ、裏返している。裏には、全て、血の染み。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "miko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "miko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "negai", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "絵馬の壁から、願いを書かれた絵馬の束が、人の形に、立ち上がる。数百の願いが、一斉に、囁く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "negai", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "negai", visible: false },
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
        { type: "lights", group: "je", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "絵馬の擦れる音が、背後で、人の形になる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "je", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "negai", visible: true },
        { type: "move", target: "negai", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "negai", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "negai" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "negai" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "絵馬掛所の願い事",
          text: "「願い、叶えました」\n翌朝、絵馬掛所の一番高い場所に、新しい絵馬が、一枚。願い事は、「出られますように」。筆跡は、あなたのものだった。",
        },
      ],
    })),
  ],
};
