import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃校の屋上の貯水タンク」の演出データ。
 * interact 連鎖、zone 発火、人影 seito3 / seito4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoukai-tou-k4gn",
  title: "廃校の屋上の貯水タンク",
  intro: [
    "夜の廃校の屋上。",
    "遠くで、水の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "夜の廃校の屋上。貯水タンクを、点検する。", duration: 5 },
        { type: "objective", text: "貯水タンクを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tank", label: "貯水タンクを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tank" }, volume: 0.6 },
        { type: "subtitle", text: "タンクの水位計が、上がり続ける。昨日の点検簿は、「空」。", duration: 5 },
        { type: "objective", text: "ハッチを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hatch", label: "ハッチを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hatch" }, volume: 0.6 },
        { type: "subtitle", text: "ハッチの縁に、白い指が、掛かっている。内側から、押し上げるように。", duration: 5 },
        { type: "objective", text: "はしごを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hashigo2", label: "はしごを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hashigo2" }, volume: 0.6 },
        { type: "subtitle", text: "はしごの段が、濡れている。足跡は、タンクから、降りてきている。", duration: 5 },
        { type: "objective", text: "給水弁を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kyusui", label: "給水弁を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "kyusui" }, volume: 0.6 },
        { type: "subtitle", text: "給水弁を、閉めても、水音は、止まらない。タンクの中で、誰かが、笑っている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "屋上の風が、止まる。タンクの中から、水を叩く、音が、続く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "フェンスの際に、制服の生徒。濡れた髪から、水が、止まらずに、滴り落ちている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seito3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seito3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "seito4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "タンクが、轟音と共に、破裂する。水と共に、制服の生徒が、数え切れず、流れ出て、迫ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seito4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seito4", visible: false },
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
        { type: "lights", group: "ky", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ハッチが、ゆっくり、持ち上がる。濡れた髪が、縁から、覗く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seito4", visible: true },
        { type: "move", target: "seito4", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seito4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃校の屋上の貯水タンク",
          text: "「みつけた」\n翌朝、廃校の貯水タンクの水は、空だった。底には、あなたの制服の名札が、ぽつんと、沈んでいた。",
        },
      ],
    })),
  ],
};
