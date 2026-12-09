import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ベビーベッドの数」の演出データ。
 * 室内灯 group nur、ベッド札 tag1〜7（tag7は最初非表示、interact）、台帳 ledger、人影 nurse / stand7。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shinseiji-u2k1",
  title: "ベビーベッドの数",
  intro: [
    "産院の夜勤。新生児室の見回りをしている。",
    "今夜の入院は六人。ベッドの数を、確かめておく。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.04, 0.05], density: 0.012 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "夜勤。新生児室の見回り。台帳では、今夜は六人。", duration: 5 },
        { type: "objective", text: "ベッドの数を確認する" },
      ],
    },
    {
      id: "ledger",
      when: { type: "look", target: "ledger", maxAngleDeg: 35, maxDistance: 8 },
      actions: [
        { type: "subtitle", text: "本日六名。ベッドも、六つ。……のはず。", duration: 5 },
      ],
    },
    {
      id: "tag7",
      when: { type: "time", at: 40 },
      actions: [
        { type: "visible", target: "tag7", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "ベッドが、七つある。七つ目の札だけ、名前がない。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "look7",
      when: { type: "look", target: "tag7", maxAngleDeg: 30, maxDistance: 14 },
      requires: ["tag7"],
      actions: [
        { type: "subtitle", text: "七つ目のベッドの毛布が、小さく上下している。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "cry",
      when: { type: "time", at: 90 },
      actions: [
        { type: "sound", sound: "giggle", at: "player", volume: 0.4 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかで、赤ちゃんの声。六人はみな、眠っているのに。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
        { type: "lights", group: "nur", on: false },
        { type: "flicker", duration: 0.6 },
      ],
    },
    {
      id: "cry-on",
      when: { type: "after", trigger: "cry", delay: 3 },
      actions: [
        { type: "lights", group: "nur", on: true },
        { type: "visible", target: "nurse", visible: true },
        { type: "subtitle", text: "窓際に、看護師が立っている。同じ夜勤の人は、いないはずだ。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "nurse-gone",
      when: { type: "lookAway", target: "nurse", minAngleDeg: 65 },
      requires: ["cry-on"],
      actions: [
        { type: "visible", target: "nurse", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "shut",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "nur", on: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.9 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "入口の扉が、内側から閉まった。ベッドの毛布が、ひとつずつ、めくれていく。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "七つ目のベッドを確かめる" },
      ],
    },
    {
      id: "check7",
      when: { type: "interact", target: "tag7", label: "七つ目のベッドを確かめる", maxDistance: 3 },
      requires: ["shut"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "stand7", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.7 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "毛布の中は、空っぽ。……すぐ隣に、小さな人が立っている。", duration: 5 },
      ],
    },
    {
      id: "check7-auto",
      when: { type: "after", trigger: "shut", delay: 34 },
      unless: ["check7", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "stand7", visible: true },
        { type: "face", target: "stand7" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "七つ目のベッドの横に、小さな人が立っている。もう、こちらを向いている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "stand7", maxAngleDeg: 22, maxDistance: 10 },
      requiresAny: ["check7", "check7-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stand7" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stand7" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ベビーベッドの数",
          text: "朝の引き継ぎで、台帳は六名のままだった。\n七つ目のベッドの下からは、先月分の名札が、見つかった。",
        },
      ],
    })),
  ],
};
