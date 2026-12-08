import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「検針」の演出データ。
 * 廊下灯 group corr、空室の灯り group vac、メーター看板 m101〜m105（interact）と空室の看板 vacant-sign、扉 vacant、人影 resident / vac-fig。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kenshin-j8vd",
  title: "検針",
  intro: [
    "夜間の電気メーター検針。古い団地の棟を、一人で回る。",
    "どの部屋も、住人はいないと聞いている。",
  ],
  spawn: { position: [0, 1.6, 0.8], lookAt: [0, 1.5, 10] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.014 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.2 },
        { type: "subtitle", text: "電力会社の夜間検針。この棟は、五戸。数字を、順に読むだけ。", duration: 5 },
        { type: "objective", text: "メーターを101から順に確認する" },
      ],
    },
    {
      id: "m101",
      when: { type: "interact", target: "m101", label: "検針する", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "101。1204。正常。", duration: 5 },
      ],
    },
    {
      id: "m102",
      when: { type: "interact", target: "m102", label: "検針する", maxDistance: 3 },
      requires: ["m101"],
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "102。0877。……前回より、数字が、少し、減っている。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "m103",
      when: { type: "interact", target: "m103", label: "検針する", maxDistance: 3 },
      requires: ["m102"],
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.4 },
        { type: "subtitle", text: "103。9901。メーターの針が、ゆっくり、逆に回っている。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
        { type: "visible", target: "resident", visible: true },
      ],
    },
    {
      id: "res-gone",
      when: { type: "lookAway", target: "resident", minAngleDeg: 65 },
      requires: ["m103"],
      actions: [
        { type: "visible", target: "resident", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "廊下の奥に立っていた人が、消えた。……この棟は、全戸、空室のはず。", duration: 5 },
      ],
    },
    {
      id: "m104",
      when: { type: "interact", target: "m104", label: "検針する", maxDistance: 3 },
      requires: ["m103"],
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "lights", group: "corr", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "subtitle", text: "104。0000。停電したようだ。数字だけが、暗闇で、光っている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "m105",
      when: { type: "interact", target: "m105", label: "検針する", maxDistance: 3 },
      requires: ["m104"],
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "subtitle", text: "105。表示は、「????」。針は、あなたの方向に、向かって回る。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "空室の扉を、確認する" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 120 },
      unless: ["m104"],
      actions: [
        { type: "lights", group: "corr", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "buzz", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "廊下の電気が、一斉に、落ちた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "vacant",
      when: { type: "interact", target: "vacant-sign", label: "空室を確認する", maxDistance: 3 },
      requiresAny: ["m105", "auto-dark"],
      unless: SCARES,
      actions: [
        { type: "door", door: "vacant", state: "unlock" },
        { type: "door", door: "vacant", state: "open" },
        { type: "lights", group: "vac", on: true },
        { type: "visible", target: "vac-fig", visible: true },
        { type: "sound", sound: "creak", at: { node: "vacant" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "空室のはずの部屋に、灯りが点いている。流しの前に、人が立っている。", duration: 5 },
      ],
    },
    {
      id: "vacant-auto",
      when: { type: "time", at: 210 },
      unless: ["vacant", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "vacant", state: "unlock" },
        { type: "door", door: "vacant", state: "open" },
        { type: "lights", group: "vac", on: true },
        { type: "visible", target: "vac-fig", visible: true },
        { type: "face", target: "vac-fig" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "空室の扉が、ひとりでに、開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "vac-fig", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["vacant", "vacant-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "vac-fig" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "vac-fig" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "検針",
          text: "翌月の請求書には、無人の棟に、四千二百キロワット時の使用量が、記載されていた。\nメーターは、誰も触れていないのに、毎晩、検針員の名前で、読まれていた。",
        },
      ],
    })),
  ],
};
