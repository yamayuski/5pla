import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旅館の内線電話」の演出データ。
 * interact 連鎖、zone 発火、人影 ri-hito / ri-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ryoukan-i-c5-7l7o",
  title: "旅館の内線電話",
  intro: [
    "夜の温泉旅館。",
    "柱時計、遠い湯の音。",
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
        { type: "subtitle", text: "チェックインの夜。内線電話を、確かめる。", duration: 5 },
        { type: "objective", text: "内線電話を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "naisen", label: "内線電話を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "naisen" }, volume: 0.6 },
        { type: "subtitle", text: "内線電話が、鳴り、切れる。", duration: 5 },
        { type: "objective", text: "布団を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "futon", label: "布団を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "futon" }, volume: 0.6 },
        { type: "subtitle", text: "布団が、誰かの形に、膨らむ。", duration: 5 },
        { type: "objective", text: "床の間を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tokonoma", label: "床の間を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tokonoma" }, volume: 0.6 },
        { type: "subtitle", text: "床の間の掛け軸が、揺れる。", duration: 5 },
        { type: "objective", text: "浴衣掛けを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yukata", label: "浴衣掛けを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "yukata" }, volume: 0.6 },
        { type: "subtitle", text: "廊下を、スリッパが、通る。", duration: 5 },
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
        { type: "subtitle", text: "着信履歴。十二番、十二番、十二番。十二番は、この部屋。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ri-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥。浴衣の人影が、電話の受話器を、耳に、当てたまま、ゆっくり、近づく。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ri-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ri-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ri-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全客室の電話が、一斉に、鳴り、受話器を、握った人影が、廊下を、駆けてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ri-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ri-hito2", visible: false },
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
        { type: "lights", group: "ri", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "客室の戸が、内側から、閉まる。旅館の灯りが、廊下の端から、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ri", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ri-hito2", visible: true },
        { type: "move", target: "ri-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ri-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ri-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ri-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旅館の内線電話",
          text: "「お客様、おそれいります」\n翌朝、女将が、宿帳を、確かめる。あなたの名が、従業員欄に、昔から、ある。",
        },
      ],
    })),
  ],
};
