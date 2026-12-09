import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「車中泊の窓」の演出データ。
 * 車内灯 group car、駐車場灯 group lot、窓の跡 mark-1〜3、人影 o1〜o3、暖房 heater。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shachuhaku-ovw5",
  title: "車中泊の窓",
  intro: [
    "雪の道の駅の駐車場で、車中泊をする。",
    "暖房を弱くかけて、朝を待つ。",
  ],
  spawn: { position: [0, 1.1, 1.0], lookAt: [0, 1.1, 4] },
  fog: { color: [0.05, 0.06, 0.08], density: 0.018 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.04,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "雪の道の駅の駐車場で、車中泊。窓が、うっすらと曇りはじめた。", duration: 5 },
        { type: "objective", text: "朝まで車内で過ごす" },
      ],
    },
    {
      id: "m1",
      when: { type: "time", at: 30 },
      actions: [
        { type: "visible", target: "mark-1", visible: true },
        { type: "sound", sound: "whisper", at: { node: "win-front" }, volume: 0.3 },
        { type: "subtitle", text: "曇ったガラスに、指でなぞった跡。……内側から。「あ」。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "heater",
      when: { type: "interact", target: "heater", label: "暖房を確かめる", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "暖房、弱。燃料が、残りわずか。……これで、朝まで持つだろうか。", duration: 5 },
      ],
    },
    {
      id: "m2",
      when: { type: "time", at: 75 },
      actions: [
        { type: "visible", target: "mark-2", visible: true },
        { type: "sound", sound: "whisper", at: { node: "win-front" }, volume: 0.4 },
        { type: "subtitle", text: "二文字目。「と」。……ガラスの外で、雪を踏む音。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "o1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "o1", visible: true },
        { type: "subtitle", text: "車のすぐ外に、人影。雪の中に、裸足で立っている。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "o1-gone",
      when: { type: "lookAway", target: "o1", minAngleDeg: 65 },
      requires: ["o1"],
      actions: [
        { type: "visible", target: "o1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "foot",
      when: { type: "interact", target: "footmark", label: "足跡を見る", maxDistance: 3 },
      requires: ["o1"],
      actions: [
        { type: "subtitle", text: "足跡は、車を、ぐるりと一周している。……ここに着いたとき、雪は、まっさらだった。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "m3",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mark-3", visible: true },
        { type: "lights", group: "car", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "三つ目の跡。「一人」。……暖房が、止まった。車内灯が、消える。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "m3", delay: 4 },
      actions: [
        { type: "lights", group: "car", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "o2", visible: true },
        { type: "visible", target: "o3", visible: true },
        { type: "subtitle", text: "窓の外に、人影が、三つ。車を、囲んでいる。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "エンジンをかける" },
      ],
    },
    {
      id: "engine",
      when: { type: "interact", target: "heater", label: "エンジンをかける", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.9 },
        { type: "visible", target: "o3", visible: true },
        { type: "move", target: "o3", to: [0, 0, 3.4], duration: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "エンジンがかからない。フロントガラスの外側に、白い顔が、ぴたりと張りついた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["engine", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "o3", visible: true },
        { type: "move", target: "o3", to: [0, 0, 3.4], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "o3", maxAngleDeg: 25, maxDistance: 10 },
      requiresAny: ["engine", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "o3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "o3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "車中泊の窓",
          text: "朝、除雪車の運転手が、駐車場の車を、のぞき込んだ。「この車、昨日から、人は乗ってないよ」\nフロントガラスの内側には、三つの文字が、まだ、はっきり残っていた。",
        },
      ],
    })),
  ],
};
