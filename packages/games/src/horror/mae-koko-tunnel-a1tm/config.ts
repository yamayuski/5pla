import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「高速バスの運転席」の演出データ。
 * 運転席 unten2 → jokyaku → naimon → stopbtn の interact 連鎖、zone 発火のアナウンス、人影 jokyaku1 / jokyaku2b、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "mae-koko-tunnel-a1tm",
  title: "高速バスの運転席",
  intro: [
    "夜行の高速バスの休憩中。",
    "遠くで、トンネルの風の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.03, 0.035, 0.05], density: 0.04 },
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
        { type: "subtitle", text: "夜行の高速バスの休憩中。運転席を、点検する。", duration: 5 },
        { type: "objective", text: "運転席を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "unten2", label: "運転席を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "unten2" }, volume: 0.6 },
        { type: "subtitle", text: "運転席の運行記録。出発地の欄は、空欄。行先の欄は、「あなたの家」。", duration: 5 },
        { type: "objective", text: "乗客名簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jokyaku", label: "乗客名簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jokyaku" }, volume: 0.6 },
        { type: "subtitle", text: "乗客名簿。定員を、八名、超過している。全員の氏名が、あなたの、名前。", duration: 5 },
        { type: "objective", text: "車内モニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "naimon", label: "車内モニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "naimon" }, volume: 0.6 },
        { type: "subtitle", text: "車内モニターの映像。運転席に、あなたが座り、運転している。バスは、止まっている。", duration: 5 },
        { type: "objective", text: "停車ボタンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stopbtn", label: "停車ボタンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "stopbtn" }, volume: 0.6 },
        { type: "subtitle", text: "停車ボタンが、全席で、同時に、点く。バスが、ゆっくり、加速を、始める。", duration: 5 },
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
        { type: "subtitle", text: "車内アナウンスが、鳴る。「次は、終点。お降りの方は、お知らせください」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jokyaku1", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座席の最後列に、乗客が、一人。窓に、顔をつけて、外を、見ている。外は、トンネルの壁。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jokyaku1", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jokyaku1", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jokyaku2b", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "車内の全ての座席から、乗客が、同時に、立ち上がり、あなたの方を、向く。顔は、運転手の、あなた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jokyaku2b", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jokyaku2b", visible: false },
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
        { type: "lights", group: "hb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "座席の全ての乗客の首が、ゆっくり、回る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jokyaku2b", visible: true },
        { type: "move", target: "jokyaku2b", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jokyaku2b", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jokyaku2b" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jokyaku2b" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "高速バスの運転席",
          text: "「終点です」\n翌朝、バスの車庫に、空のバスが停まっていた。運転席のシートには、あなたの上着が、掛けられたままだった。",
        },
      ],
    })),
  ],
};
