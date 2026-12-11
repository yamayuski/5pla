import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「団地の集会所の自治会」の演出データ。
 * 議事録 gijiroku → zabuton → yuwakashi → keijiban の interact 連鎖、zone 発火の拍手、人影 kaichou / shusseki、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "danchi-shukaijo-kchc",
  title: "団地の集会所の自治会",
  intro: [
    "団地の集会所。",
    "外の廊下で、サンダルの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.04, 0.04, 0.035], density: 0.03 },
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
        { type: "subtitle", text: "団地の集会所。自治会の議事録を、取る。", duration: 5 },
        { type: "objective", text: "議事録を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gijiroku", label: "議事録を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gijiroku" }, volume: 0.6 },
        { type: "subtitle", text: "議事録の出席者欄。十二名のはずが、三十名。末尾に、あなたの署名がある。", duration: 5 },
        { type: "objective", text: "座布団を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "zabuton", label: "座布団を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "座布団の列に、人型の窪み。どれも、まだ、温かい。向きは、全て、あなたへ。", duration: 5 },
        { type: "objective", text: "湯沸かし器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yuwakashi", label: "湯沸かし器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "yuwakashi" }, volume: 0.6 },
        { type: "subtitle", text: "湯沸かし器が、沸く。湯呑みが、人数分、並んでいる。あなたの分も。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keijiban", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keijiban" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板の議題。「新入居者の歓迎」。写真は、あなたの、後ろ姿。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "集会所に、拍手が、起こる。座布団の列から、一斉に、衣擦れの音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaichou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "部屋の隅に、会長の席。黒い影が、座っている。議事録の読み上げに、合わせて、頷いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaichou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaichou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shusseki", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "座布団の列から、顔のない出席者が、立ち上がる。全員が、あなたを、議題に、挙げている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shusseki", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shusseki", visible: false },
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
        { type: "lights", group: "ds", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出席者の足音が、あなたの席を、囲む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ds", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shusseki", visible: true },
        { type: "move", target: "shusseki", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shusseki", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shusseki" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shusseki" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "団地の集会所の自治会",
          text: "「異議なし」\n翌朝、団地の掲示板に、新しい入居者の名前が貼り出されていた。号室は、空き部屋のはずの、四〇四号室だった。",
        },
      ],
    })),
  ],
};
