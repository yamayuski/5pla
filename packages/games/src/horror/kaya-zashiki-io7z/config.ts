import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「蚊帳の座敷」の演出データ。
 * 蚊取り線香 coil / 蚊帳 kaya / 風鈴 furin の interact 連鎖、人影 granny / hand、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaya-zashiki-io7z",
  title: "蚊帳の座敷",
  intro: [
    "祖母の家の夏の座敷。",
    "蚊取り線香の煙が、蚊帳の外へ、流れていく。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.0, 6] },
  fog: { color: [0.07, 0.06, 0.05], density: 0.011 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.2 },
        { type: "subtitle", text: "祖母の家の夏の夜。座敷に蚊帳を吊って、布団を敷く。蚊取り線香が、煙を立てている。", duration: 5 },
        { type: "objective", text: "蚊取り線香を確かめる" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "coil", label: "蚊取り線香を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "coil" }, volume: 0.4 },
        { type: "subtitle", text: "線香の灰が、ひとりでに、人の指の形に、崩れた。", duration: 5 },
        { type: "objective", text: "蚊帳に入る" },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "k1",
      when: { type: "interact", target: "kaya", label: "蚊帳に入る", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaya" }, volume: 0.5 },
        { type: "subtitle", text: "蚊帳の中は、蒸し暑い。外から、団扇の、ぱたぱたという音。", duration: 5 },
        { type: "flicker", duration: 0.3 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "g1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "granny", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "縁側に、祖母の影。団扇を、ずっと、同じ速さで、動かしている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "g1-gone",
      when: { type: "lookAway", target: "granny", minAngleDeg: 70 },
      requires: ["g1"],
      actions: [
        { type: "visible", target: "granny", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "f1",
      when: { type: "interact", target: "furin", label: "風鈴を見る", maxDistance: 3 },
      requires: ["k1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "furin" }, volume: 0.6 },
        { type: "subtitle", text: "風がないのに、鳴った。短冊に、あなたの名前と、「おいで」。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "h1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "hand", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "蚊帳の外に、背の高い影。蚊帳の目を、内側へ、指で、押している。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "h1-gone",
      when: { type: "lookAway", target: "hand", minAngleDeg: 70 },
      requires: ["h1"],
      actions: [
        { type: "visible", target: "hand", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "zashiki", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "団扇の音が、止まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "zashiki", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hand", visible: true },
        { type: "move", target: "hand", to: [-1, 0, 6], duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hand", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hand" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hand" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "蚊帳の座敷",
          text: "「蚊帳の外には、出ちゃだめ」\n翌朝、祖母の座敷の蚊帳には、内側から、人の形に押し広げられた、大きな跡が残っていた。",
        },
      ],
    })),
  ],
};
