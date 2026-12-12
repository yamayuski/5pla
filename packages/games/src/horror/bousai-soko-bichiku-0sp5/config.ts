import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防災倉庫の備蓄点検」の演出データ。
 * interact 連鎖、zone 発火、人影 hinansha / hinansha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bousai-soko-bichiku-0sp5",
  title: "防災倉庫の備蓄点検",
  intro: [
    "夜の防災倉庫。",
    "発電機の、低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の防災倉庫。備蓄を、点検する。", duration: 5 },
        { type: "objective", text: "非常食を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hijoushoku", label: "非常食を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hijoushoku" }, volume: 0.6 },
        { type: "subtitle", text: "非常食の箱が、開いている。数が、合わない。空き箱が、人の数だけ、並んでいる。", duration: 5 },
        { type: "objective", text: "毛布の山を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "moufu", label: "毛布の山を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "moufu" }, volume: 0.6 },
        { type: "subtitle", text: "毛布の山が、わずかに、上下している。下で、誰かが、寝ている。", duration: 5 },
        { type: "objective", text: "発電機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hatsuden", label: "発電機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "hatsuden" }, volume: 0.6 },
        { type: "subtitle", text: "発電機が、ひとりでに、掛かる。燃料は、空のはず。", duration: 5 },
        { type: "objective", text: "点検表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tenken3", label: "点検表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tenken3" }, volume: 0.6 },
        { type: "subtitle", text: "点検表の「避難者数」欄。「現在　三十一名」。全員、手書きの名前は、あなたの苗字。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "倉庫の奥で、乾いた缶が、こつん、と、転がる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hinansha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "毛布の山の陰に、膝を抱えた避難者の人影。毛布を、頭から被り、小さく、震えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hinansha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hinansha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hinansha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "毛布の山が、一斉に、動く。被っていた毛布が、全て、剥がれ、無数の人影が、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hinansha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hinansha2", visible: false },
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
        { type: "lights", group: "bs2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "倉庫のシャッターが、内側の何かに、押され、ゆっくり、閉まる。発電機の音が、大きくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bs2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hinansha2", visible: true },
        { type: "move", target: "hinansha2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hinansha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinansha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinansha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防災倉庫の備蓄点検",
          text: "「たすけて、ください」\n翌朝、防災倉庫の備蓄は、一人分、減っていた。毛布の山に、あなたの寝息が、残っていた。",
        },
      ],
    })),
  ],
};
