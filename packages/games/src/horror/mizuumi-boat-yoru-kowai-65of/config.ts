import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「貸しボートの係留」の演出データ。
 * interact 連鎖、zone 発火、人影 kyakuB / kyakuB2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mizuumi-boat-yoru-kowai-65of",
  title: "貸しボートの係留",
  intro: [
    "夜の湖畔の乗り場。",
    "遠くで、水の揺れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜の湖。貸しボートを、係留する。", duration: 5 },
        { type: "objective", text: "桟橋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sanbashi", label: "桟橋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sanbashi" }, volume: 0.6 },
        { type: "subtitle", text: "ボートの数を数える。台帳より、一艘、多い。座席が、濡れている。", duration: 5 },
        { type: "objective", text: "貸しボートを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "boat", label: "貸しボートを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "boat" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の貸出欄。最後の行。「今夜　一名　未返却」。名前は、あなた。", duration: 5 },
        { type: "objective", text: "台帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "daichoB", label: "台帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "daichoB" }, volume: 0.6 },
        { type: "subtitle", text: "救命胴衣が、一つ、足りない。桟橋の端に、濡れた足跡が、続いている。", duration: 5 },
        { type: "objective", text: "救命胴衣を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jacket", label: "救命胴衣を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "jacket" }, volume: 0.6 },
        { type: "subtitle", text: "湖の底から、オールを、漕ぐ音。ゆっくり、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "湖面が、ちゃぷ、と鳴る。誰も、漕いでいないボートが、揺れた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyakuB", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "桟橋の先に、濡れた人影。ボートに、背を向けて、座り、オールを、静かに、漕ぐ動作を、している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyakuB", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyakuB", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyakuB2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "湖面が、一気に、盛り上がる。全てのボートの上に、濡れた人影が、立ち上がり、一斉に、こちらを、向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyakuB2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyakuB2", visible: false },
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
        { type: "lights", group: "bo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "桟橋の杭が、軋む。ボートの綱が、一本ずつ、ほどける。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyakuB2", visible: true },
        { type: "move", target: "kyakuB2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyakuB2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyakuB2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyakuB2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "貸しボートの係留",
          text: "「そろそろ、お返しください」\n翌朝、貸しボート乗り場に、ボートが、一艘、増えていた。座席に、あなたの上着が、濡れたまま、掛けられていた。",
        },
      ],
    })),
  ],
};
