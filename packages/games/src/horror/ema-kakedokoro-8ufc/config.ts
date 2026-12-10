import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「絵馬掛所の名前」の演出データ。
 * 絵馬 ema → saisen → chozu → suzu の interact 連鎖、zone 発火の囁き、人影 miko / kami、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ema-kakedokoro-8ufc",
  title: "絵馬掛所の名前",
  intro: [
    "夜明け前の神社。",
    "湿った砂利の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.025 },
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
        { type: "subtitle", text: "夜明け前の神社。古い絵馬を、下ろして回る。", duration: 5 },
        { type: "objective", text: "絵馬を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ema", label: "絵馬を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ema" }, volume: 0.6 },
        { type: "subtitle", text: "絵馬の願い事が、全て、同じ。「あの人が戻りませんように」。あなたの字で。", duration: 5 },
        { type: "objective", text: "賽銭箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "saisen", label: "賽銭箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "saisen" }, volume: 0.6 },
        { type: "subtitle", text: "賽銭箱の中で、小銭が、数えられている。一枚、足りない、と呟く声。", duration: 5 },
        { type: "objective", text: "手水を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chozu", label: "手水を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chozu" }, volume: 0.6 },
        { type: "subtitle", text: "手水に映る絵馬掛所。あなたの後ろの列に、参拝客が、並んでいる。", duration: 5 },
        { type: "objective", text: "鈴を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "suzu", label: "鈴を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "suzu" }, volume: 0.6 },
        { type: "subtitle", text: "鈴が、誰も触れていないのに、鳴る。鳴るたび、絵馬が、一枚、裏返る。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "絵馬の裏側から、囁き。提灯の灯りが、一つずつ、消えていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "miko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "絵馬掛所の脇に、白い着物の女。顔を絵馬で隠して、じっと、立っている。", duration: 4 },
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
        { type: "visible", target: "kami", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鈴の下から、顔のない参拝客。二礼二拍手の、音だけを、鳴らして、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kami", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kami", visible: false },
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
        { type: "lights", group: "em", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "拍手の音が、背後で、二回、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "em", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kami", visible: true },
        { type: "move", target: "kami", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kami", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kami" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kami" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "絵馬掛所の名前",
          text: "「願いは叶いました」\n翌朝、絵馬掛所に、新しい絵馬が一枚、掛かっていた。裏に、あなたの名前と、「戻りませんように」。",
        },
      ],
    })),
  ],
};
