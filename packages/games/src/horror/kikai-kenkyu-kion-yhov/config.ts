import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「恒温室の温度記録」の演出データ。
 * 記録計 kirokukei → baiyouki → hakui → kansatsu の interact 連鎖、zone 発火の空調停止、人影 kenkyu / kenkyu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kikai-kenkyu-kion-yhov",
  title: "恒温室の温度記録",
  intro: [
    "大学の恒温室。",
    "遠くで、空調の低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.075, 0.08, 0.085], density: 0.025 },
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
        { type: "subtitle", text: "大学の恒温室。温度記録の紙を、交換する。", duration: 5 },
        { type: "objective", text: "記録計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kirokukei", label: "記録計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kirokukei" }, volume: 0.6 },
        { type: "subtitle", text: "記録の線が、十八度から、三十六度に。あなたが入室した時刻から、上がっている。", duration: 5 },
        { type: "objective", text: "培養器を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "baiyouki", label: "培養器を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "baiyouki" }, volume: 0.6 },
        { type: "subtitle", text: "培養器の中の寒天に、指紋のような、コロニー。数が、あなたの年齢と、同じ。", duration: 5 },
        { type: "objective", text: "白衣を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hakui", label: "白衣を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hakui" }, volume: 0.6 },
        { type: "subtitle", text: "白衣の名札。あなたの名前。ポケットの中のメモ「次の被験者は、記録係」。", duration: 5 },
        { type: "objective", text: "観察窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kansatsu", label: "観察窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kansatsu" }, volume: 0.6 },
        { type: "subtitle", text: "観察窓の向こうの実験台に、あなたが、横たわっている。胸が、上下している。", duration: 5 },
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
        { type: "subtitle", text: "恒温室の空調が、止まる。空気が、ゆっくり、熱を帯びていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kenkyu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "観察窓の向こうの隣室に、白衣の人。顕微鏡を覗いたまま、手だけが、あなたの方へ、小さく、振られている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kenkyu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kenkyu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kenkyu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "観察窓が、内側から、白く曇る。手形が一つずつ、増え、ガラスが、割れ、白衣の人が、這い出る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kenkyu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kenkyu2", visible: false },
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
        { type: "lights", group: "kr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "窓の向こうの白衣が、ドアに、手をかける。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kenkyu2", visible: true },
        { type: "move", target: "kenkyu2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kenkyu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenkyu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenkyu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "恒温室の温度記録",
          text: "「被験者、一名」\n翌朝、恒温室の記録紙は、三十六度で、ぴたりと、止まっていた。その実験の被験者名は、あなただった。",
        },
      ],
    })),
  ],
};
