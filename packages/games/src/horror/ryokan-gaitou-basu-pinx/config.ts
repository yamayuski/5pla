import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山の停留所の最終バス」の演出データ。
 * interact 連鎖、zone 発火、人影 noriba / noriba2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ryokan-gaitou-basu-pinx",
  title: "山の停留所の最終バス",
  intro: [
    "山のバス停。",
    "遠くで、エンジンの音。",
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
        { type: "subtitle", text: "山のバス停。最終バスを、待つ。", duration: 5 },
        { type: "objective", text: "待合小屋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "koya", label: "待合小屋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "koya" }, volume: 0.6 },
        { type: "subtitle", text: "時刻表の最終の行が、一つ、増えている。「二十一時十三分　あなた」。", duration: 5 },
        { type: "objective", text: "時刻表を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jikoku2", label: "時刻表を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "jikoku2" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチに、湿った人の形。座った人の体温だけが、残っている。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bench3", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "bench3" }, volume: 0.6 },
        { type: "subtitle", text: "街灯が、一つ、消える。消えた先の闇で、誰かが、咳をする。", duration: 5 },
        { type: "objective", text: "街灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "gaito", label: "街灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gaito" }, volume: 0.6 },
        { type: "subtitle", text: "小屋の壁に、乗客の落書き。「帰れない」と、爪で、彫られている。", duration: 5 },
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
        { type: "subtitle", text: "遠くで、バスのエンジン音。近づいてこない。ずっと、同じ遠さ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "noriba", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "道の先の暗がりに、傘もささずに立つ人影。バスを、待っている。さっきまで、いなかった。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "noriba", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "noriba", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "noriba2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "霧の中から、バスのヘッドライト。窓という窓に、白い顔。ドアが開き、全員が、同時に、降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "noriba2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "noriba2", visible: false },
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
        { type: "lights", group: "bt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "霧が、濃くなる。道が、消え、バス停の標識だけが、残る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "noriba2", visible: true },
        { type: "move", target: "noriba2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "noriba2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "noriba2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "noriba2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山の停留所の最終バス",
          text: "「ご乗車、ありがとうございます」\n翌朝、バス停の時刻表に、ひとつだけ、手書きの行が増えていた。「二十一時十三分　一名様」。",
        },
      ],
    })),
  ],
};
