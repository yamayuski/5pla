import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜間ナースコール」の演出データ。
 * interact 連鎖、zone 発火、人影 sk2-hito / sk2-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "soudou-kangobyoutou-j5-wdz7",
  title: "夜間ナースコール",
  intro: [
    "深夜の病棟。",
    "遠くの、モニターの、電子音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.5] },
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
        { type: "subtitle", text: "夜勤。ナースコールが、鳴る。", duration: 5 },
        { type: "objective", text: "ナースコール盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "corepanel", label: "ナースコール盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "corepanel" }, volume: 0.6 },
        { type: "subtitle", text: "車椅子が、ひとりでに、こちらへ、近づいている。座面に、窪み。", duration: 5 },
        { type: "objective", text: "車椅子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kuruma", label: "車椅子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kuruma" }, volume: 0.6 },
        { type: "subtitle", text: "点滴スタンドの袋が、赤い。ぽた、ぽた、と、ゆっくり。", duration: 5 },
        { type: "objective", text: "点滴スタンドを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tenteki", label: "点滴スタンドを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tenteki" }, volume: 0.6 },
        { type: "subtitle", text: "病室札が、空室から、あなたの名前に、書き換わる。", duration: 5 },
        { type: "objective", text: "病室札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "satsu", label: "病室札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "satsu" }, volume: 0.6 },
        { type: "subtitle", text: "盤の表示が、「ここ」になる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "表示は「405」。空室のはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sk2-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の先、病衣の人影。点滴スタンドを引いて、ゆっくり、こちらへ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sk2-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sk2-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sk2-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全病室のナースコールが一斉に鳴る。廊下の先の人影が、走り出す。点滴の管が、鞭のように、しなる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sk2-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sk2-hito2", visible: false },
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
        { type: "lights", group: "sk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の防火扉が、降りる。ナースコールの音が、四方から、重なって、鳴り響く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sk2-hito2", visible: true },
        { type: "move", target: "sk2-hito2", to: [0.0, 0.0, 6.75], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sk2-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sk2-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sk2-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜間ナースコール",
          text: "「どうしましたか？」\n翌朝の申し送り。「夜勤者が、病室の患者になっていた」と、記録される。ベッドの名札は、あなたの名前。",
        },
      ],
    })),
  ],
};
