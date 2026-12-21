import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「塩田小屋の釜焚き」の演出データ。
 * interact 連鎖、zone 発火、人影 shio-kage / shio-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "enden-shio-hamamichi-dro6",
  title: "塩田小屋の釜焚き",
  intro: [
    "夜の塩田。",
    "釜の湯気。",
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
        { type: "subtitle", text: "夜の塩田。釜を、焚き続ける。", duration: 5 },
        { type: "objective", text: "大釜を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kama", label: "大釜を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kama" }, volume: 0.6 },
        { type: "subtitle", text: "塩の山に、足跡が、入っていく。出る足跡が、ない。", duration: 5 },
        { type: "objective", text: "塩の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shio", label: "塩の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shio" }, volume: 0.6 },
        { type: "subtitle", text: "桶の海水が、赤い。舐めると、鉄の味がする、気がする。", duration: 5 },
        { type: "objective", text: "桶を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "oke", label: "桶を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "oke" }, volume: 0.6 },
        { type: "subtitle", text: "帳簿の数字が、全部、同じ。「一人」。", duration: 5 },
        { type: "objective", text: "帳簿を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chouba", label: "帳簿を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "chouba" }, volume: 0.6 },
        { type: "subtitle", text: "釜の蒸気に、人の顔が、浮かぶ。口が、動いている。", duration: 5 },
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
        { type: "subtitle", text: "釜の底で、白い結晶が、きしり、と、鳴った。指の関節の、形をしていた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shio-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "小屋の隅、塩で、白くなった人影。体の輪郭が、塩のように、ぽろぽろ、崩れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shio-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shio-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shio-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "塩の山が、爆ぜる。白い人影が、小屋いっぱいに、立ち上がり、崩れながら、抱きついてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shio-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shio-kage2", visible: false },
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
        { type: "lights", group: "es", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "薪が、湿って、消える。小屋の戸が、塩で、固まる。釜の底から、かりかり、と、爪の音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "es", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shio-kage2", visible: true },
        { type: "move", target: "shio-kage2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shio-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shio-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shio-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "塩田小屋の釜焚き",
          text: "「なめて、みて」\n翌朝、塩田の一角に、人の形に、塩が、盛られていた。あなたの靴だけが、てっぺんに、残っていた。",
        },
      ],
    })),
  ],
};
