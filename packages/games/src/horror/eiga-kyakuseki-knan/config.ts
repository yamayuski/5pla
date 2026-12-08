import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「客席の最前列」の演出データ。
 * 照明 group hall/screen、忘れ物 item-1〜3、人影 a1〜a4、扉 entrance、スクリーン screen。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "eiga-kyakuseki-knan",
  title: "客席の最前列",
  intro: [
    "終映後の小さな映画館。忘れ物の回収を任された。",
    "客席は、五列。全員、帰ったはずだ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 10] },
  fog: { color: [0.06, 0.03, 0.03], density: 0.012 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "終映後の客席。忘れ物を、拾って回る。", duration: 5 },
        { type: "objective", text: "客席の忘れ物を回収する" },
      ],
    },
    {
      id: "item1",
      when: { type: "interact", target: "item-1", label: "忘れ物を拾う", maxDistance: 3 },
      actions: [
        { type: "visible", target: "item-1", visible: false },
        { type: "sound", sound: "rattle", at: { node: "item-1" }, volume: 0.4 },
        { type: "subtitle", text: "ハンカチ。前の列に、人影が、一つ座っている。", duration: 5 },
        { type: "visible", target: "a1", visible: true },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "a1", minAngleDeg: 65 },
      requires: ["item1"],
      actions: [
        { type: "visible", target: "a1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "item2",
      when: { type: "interact", target: "item-2", label: "忘れ物を拾う", maxDistance: 3 },
      requires: ["item1"],
      actions: [
        { type: "visible", target: "item-2", visible: false },
        { type: "sound", sound: "rattle", at: { node: "item-2" }, volume: 0.4 },
        { type: "visible", target: "a1", visible: true },
        { type: "visible", target: "a2", visible: true },
        { type: "subtitle", text: "チケットの半券。さっきの列に、また一人。二人とも、前を向いている。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "screen",
      when: { type: "time", at: 110 },
      actions: [
        { type: "lights", group: "screen", on: true },
        { type: "sound", sound: "static", at: { node: "screen" }, volume: 0.5 },
        { type: "subtitle", text: "スクリーンが、白く光った。何も映っていない。……客席の影だけが、浮かんで見える。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "count",
      when: { type: "look", target: "screen", maxAngleDeg: 30, maxDistance: 18 },
      requires: ["screen"],
      actions: [
        { type: "subtitle", text: "スクリーンの光に、客席の後ろ姿が映っている。……二人、三人。数が、合わない。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "move",
      when: { type: "lookAway", target: "a2", minAngleDeg: 65 },
      requires: ["item2"],
      actions: [
        { type: "visible", target: "a3", visible: true },
        { type: "visible", target: "a4", visible: true },
        { type: "move", target: "a1", to: [-1.5, 0, 9.0], duration: 4 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "item3",
      when: { type: "interact", target: "item-3", label: "忘れ物を拾う", maxDistance: 3 },
      requires: ["item2"],
      actions: [
        { type: "visible", target: "item-3", visible: false },
        { type: "sound", sound: "rattle", at: { node: "item-3" }, volume: 0.4 },
        { type: "subtitle", text: "最後の忘れ物。……あなたの、定期入れ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 165 },
      actions: [
        { type: "lights", group: "hall", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "場内の灯りが落ちた。スクリーンの光だけで、客席の人影が、一斉に、振り向く。", duration: 5 },
        { type: "heartbeat", bpm: 115 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "door", door: "entrance", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "entrance" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "入口が、閉まった。客席の全員が、こちらを向いて、座っている。", duration: 5 },
        { type: "heartbeat", bpm: 128 },
        { type: "objective", text: "映写室へ向かう" },
      ],
    },
    {
      id: "proj",
      when: { type: "interact", target: "proj", label: "映写室を見る", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "move", target: "a4", to: [0, 0, 2.5], duration: 0.8 },
        { type: "move", target: "a3", to: [-1, 0, 3.5], duration: 0.8 },
        { type: "sound", sound: "whisper", at: "behind", volume: 1.0 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "映写窓に、客席を見下ろす、自分の顔が、映っていた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["proj", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "a4", to: [0, 0, 2.5], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "a4", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["proj", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "a4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "a4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "客席の最前列",
          text: "翌朝、清掃員が客席を数えると、一席だけ、座面が、ひどく、温かかった。\n座席表の最前列には、あなたの名前が、鉛筆で、書かれていた。",
        },
      ],
    })),
  ],
};
