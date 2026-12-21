import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「動物病院の入院室」の演出データ。
 * interact 連鎖、zone 発火、人影 jui / jui2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "doubutsu-byouin-nyuin-s526",
  title: "動物病院の入院室",
  intro: [
    "夜の動物病院。",
    "ケージの奥で、鼻を鳴らす音。",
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
        { type: "subtitle", text: "夜間当直の動物病院。入院室を、見回る。", duration: 5 },
        { type: "objective", text: "ケージの列を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cage", label: "ケージの列を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cage" }, volume: 0.6 },
        { type: "subtitle", text: "ケージの名札が、「ポチ」から、人の名前に、書き換わっている。字は、見覚えのある筆跡。", duration: 5 },
        { type: "objective", text: "カルテを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "karute2", label: "カルテを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "karute2" }, volume: 0.6 },
        { type: "subtitle", text: "カルテの今夜の患者は、一匹。種別の欄に、「ヒト」と、記入。", duration: 5 },
        { type: "objective", text: "点滴台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tenteki", label: "点滴台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tenteki" }, volume: 0.6 },
        { type: "subtitle", text: "点滴台の薬液が、ぽたり、と落ちる。管の先は、誰にも、繋がっていない。", duration: 5 },
        { type: "objective", text: "診察台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shinsatsu", label: "診察台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "shinsatsu" }, volume: 0.6 },
        { type: "subtitle", text: "診察台の上に、人の形の濡れ跡。毛が、びっしり、貼りついている。", duration: 5 },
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
        { type: "subtitle", text: "ケージの奥で、何かが、体を丸めた。呼吸が、犬のものではない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jui", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "診察台の脇に、白衣の人影。ケージの中の何かに、聴診器を当て、頷いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jui", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jui", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jui2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのケージが、一斉に開く。人の手足が、ケージの中から、這い出してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jui2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jui2", visible: false },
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
        { type: "lights", group: "db", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "全てのケージの名札が、あなたの名前になる。鍵の外れる音が、連なる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "db", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jui2", visible: true },
        { type: "move", target: "jui2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jui2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jui2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jui2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "動物病院の入院室",
          text: "「次の方、どうぞ」\n翌朝、入院室のケージに、一つ、空きがなかった。新しい名札には、あなたの名前と、「経過観察」の文字。",
        },
      ],
    })),
  ],
};
