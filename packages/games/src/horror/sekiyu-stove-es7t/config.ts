import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「職員室のストーブ」の演出データ。
 * 照明 group staff/hall/office、ストーブ stove-1〜3、人影 teacher1〜2 / head、扉 staff-door / office-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sekiyu-stove-es7t",
  title: "職員室のストーブ",
  intro: [
    "雪の夜の学校。宿直で、石油ストーブの灯油を足して回る。",
    "職員室には、誰もいないはずだ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 9] },
  fog: { color: [0.05, 0.05, 0.05], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "雪の夜の学校。宿直の仕事は、職員室のストーブの灯油を足すこと。", duration: 5 },
        { type: "objective", text: "ストーブ三台の給油ランプを確認する" },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stove-1", label: "給油する", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "drip", at: { node: "stove-1" }, volume: 0.4 },
        { type: "subtitle", text: "一台目に給油。……誰もいない机の椅子が、ストーブの方に、わずかに回った。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "t1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "teacher1", visible: true },
        { type: "subtitle", text: "机に、先生が座っている。仕事に没頭している。……宿直は、あなた一人のはず。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "t1-gone",
      when: { type: "lookAway", target: "teacher1", minAngleDeg: 65 },
      requires: ["t1"],
      actions: [
        { type: "visible", target: "teacher1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "stove-2", label: "給油する", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "stove-2" }, volume: 0.4 },
        { type: "visible", target: "teacher1", visible: true },
        { type: "visible", target: "teacher2", visible: true },
        { type: "subtitle", text: "二台目。椅子が二脚、ストーブへ向いている。座っている先生が、二人。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stove-3", label: "給油する", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "stove-3" }, volume: 0.4 },
        { type: "subtitle", text: "三台目。……全部の椅子が、こちらに、向きを変えた。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "staff", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "ストーブの火が、いっせいに、消えた。静寂の中、廊下から、足音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "staff", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "door", door: "staff-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "staff-door" }, volume: 0.8 },
        { type: "visible", target: "teacher1", visible: true },
        { type: "visible", target: "teacher2", visible: true },
        { type: "subtitle", text: "職員室の戸が、閉まった。先生たちの席が、全部、こちらを向いている。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "廊下の奥、校長室を確かめる" },
      ],
    },
    {
      id: "unlock",
      when: { type: "time", at: 190 },
      requires: ["dark-on"],
      actions: [
        { type: "door", door: "office-door", state: "unlock" },
        { type: "sound", sound: "creak", at: { node: "office-door" }, volume: 0.7 },
        { type: "subtitle", text: "校長室の鍵が、外れた。", duration: 3 },
      ],
    },
    {
      id: "office",
      when: { type: "interact", target: "office-sign", label: "校長室を開ける", maxDistance: 3 },
      requires: ["unlock"],
      unless: SCARES,
      actions: [
        { type: "door", door: "office-door", state: "open" },
        { type: "lights", group: "office", on: true },
        { type: "visible", target: "head", visible: true },
        { type: "move", target: "head", to: [0, 0, 27.5], duration: 1.0 },
        { type: "sound", sound: "slam", at: { node: "office-door" }, volume: 0.9 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "校長室から、校長が、ゆっくり、こちらへ歩いてくる。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "unlock", delay: 34 },
      unless: ["office", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "office-door", state: "open" },
        { type: "lights", group: "office", on: true },
        { type: "visible", target: "head", visible: true },
        { type: "move", target: "head", to: [0, 0, 27.5], duration: 1.5 },
        { type: "sound", sound: "creak", at: { node: "office-door" }, volume: 0.9 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "head", maxAngleDeg: 25, maxDistance: 18 },
      requiresAny: ["office", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "head" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "head" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "職員室のストーブ",
          text: "翌朝、先生たちが出勤すると、職員室のストーブは、すべて、消えていた。\n椅子は、全部、ストーブに向いて、並んでいた。校長室の椅子だけが、温かかった。",
        },
      ],
    })),
  ],
};
