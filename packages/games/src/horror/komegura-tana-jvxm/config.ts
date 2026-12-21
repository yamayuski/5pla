import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「農協の米蔵の棚卸し」の演出データ。
 * interact 連鎖、zone 発火、人影 hyakusho / hyakusho2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "komegura-tana-jvxm",
  title: "農協の米蔵の棚卸し",
  intro: [
    "夜の米蔵。",
    "遠くで、鼠の走る音。",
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
        { type: "subtitle", text: "夜の米蔵。米袋を、数えて帳簿に合わせる。", duration: 5 },
        { type: "objective", text: "米袋の山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kome1", label: "米袋の山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kome1" }, volume: 0.6 },
        { type: "subtitle", text: "数え直す。三百二十一袋。帳簿は、三百二十。余った一袋は、温かい。", duration: 5 },
        { type: "objective", text: "検量機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hakari", label: "検量機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hakari" }, volume: 0.6 },
        { type: "subtitle", text: "検量機の針が、三十キロを超えて、止まる。袋の中身は、米の重さでは、ない。", duration: 5 },
        { type: "objective", text: "帳簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "chobo2", label: "帳簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "chobo2" }, volume: 0.6 },
        { type: "subtitle", text: "帳簿の欄外。「三百二十二、三百二十三」と、数が増えていく。鉛筆の字が、まだ、濡れている。", duration: 5 },
        { type: "objective", text: "籾摺り機を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "momi", label: "籾摺り機を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "momi" }, volume: 0.6 },
        { type: "subtitle", text: "籾摺り機が、勝手に、回り出す。吐き出される籾殻に、髪の毛が、混じる。", duration: 5 },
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
        { type: "subtitle", text: "米蔵の梁が、軋む。袋の山の奥で、さらさらと、米の崩れる音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hyakusho", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "米袋の山の陰に、野良着の老人。袋に耳を当てて、中の音を、聞いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hyakusho", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hyakusho", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hyakusho2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "積まれた米袋が、一斉に裂ける。流れ出す米粒の中から、無数の白い手が、伸びてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hyakusho2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hyakusho2", visible: false },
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
        { type: "lights", group: "km", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "積み上がった米袋が、出口までの通路を、一袋ずつ、塞いでいく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "km", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hyakusho2", visible: true },
        { type: "move", target: "hyakusho2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hyakusho2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hyakusho2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hyakusho2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "農協の米蔵の棚卸し",
          text: "「ひとつ、足りねえ」\n翌朝、棚卸しの数は、ぴたりと合っていた。袋の数が、一つ減って。",
        },
      ],
    })),
  ],
};
