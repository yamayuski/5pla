import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「清掃工場のごみピット」の演出データ。
 * interact 連鎖、zone 発火、人影 sagyo9 / sagyo10、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kankyo-gomi-ysnu",
  title: "清掃工場のごみピット",
  intro: [
    "深夜の清掃工場のクレーン室。",
    "遠くで、焼却炉の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "深夜の清掃工場。クレーンを、巡視する。", duration: 5 },
        { type: "objective", text: "クレーン操作卓を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "crane", label: "クレーン操作卓を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "crane" }, volume: 0.6 },
        { type: "subtitle", text: "監視モニターのピット底に、人影。ごみに、半分、埋もれて、手を、上げている。", duration: 5 },
        { type: "objective", text: "ごみピットの窓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "pitmado", label: "ごみピットの窓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "pitmado" }, volume: 0.6 },
        { type: "subtitle", text: "クレーンの爪が、何かを、つかんで、上がってくる。服の袖のようだ。", duration: 5 },
        { type: "objective", text: "監視モニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "monitor3", label: "監視モニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "monitor3" }, volume: 0.6 },
        { type: "subtitle", text: "作業日報の記録。「搬入物　不明　重量　七十二キロ」。", duration: 5 },
        { type: "objective", text: "作業日報を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nippo", label: "作業日報を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "nippo" }, volume: 0.6 },
        { type: "subtitle", text: "ピットの窓から、見下ろす。山の頂に、あなたの靴が、並べられている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "クレーンが、勝手に、唸りを上げて、ピットの底に、降りていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyo9", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ピットの窓の下で、作業員が、ガラスに額を押し当てている。ピットの中から、手を、振っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyo9", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyo9", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyo10", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ピットの窓が、内側から、割れる。ごみの山が、人の形に、立ち上がって、押し寄せてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyo10", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyo10", visible: false },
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
        { type: "lights", group: "kg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "クレーンが、ピットから、ゆっくり、何かを、吊り上げて、戻ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyo10", visible: true },
        { type: "move", target: "sagyo10", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyo10", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyo10" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyo10" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "清掃工場のごみピット",
          text: "「搬入、完了」\n翌朝、清掃工場の搬入記録には、重量七十二キロの不明物が、記載されていた。品名欄は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
