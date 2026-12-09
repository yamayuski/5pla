import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「守衛の心得」の演出データ。
 * 照明 group post/gate/yard、心得 rule-1〜5、人影 g1 / visitor、扉 gate-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuei-kokoroe-nfii",
  title: "守衛の心得",
  intro: [
    "夜間の守衛の仕事。心得に従って、見回りをする。",
    "心得は、五つ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 6] },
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
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "夜間の守衛室。壁に、心得が、五つ貼られている。", duration: 5 },
        { type: "objective", text: "心得を読んで、巡回する" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "rule-1", label: "一つ目を読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "『巡回は二時間おき』。……了解した。", duration: 5 },
      ],
    },
    {
      id: "r2",
      when: { type: "interact", target: "rule-2", label: "二つ目を読む", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "subtitle", text: "『来訪者には身分証を』。……文字が、さっきより、強い筆圧だ。", duration: 4 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "knock",
      when: { type: "time", at: 60 },
      actions: [
        { type: "sound", sound: "knock", at: { node: "gate-door" }, volume: 0.6 },
        { type: "subtitle", text: "コン、コン。通用口に、来訪者。", duration: 3 },
      ],
    },
    {
      id: "r3",
      when: { type: "interact", target: "rule-3", label: "三つ目を読む", maxDistance: 3 },
      requires: ["r2"],
      actions: [
        { type: "subtitle", text: "『午前二時以降の足音には、返事をしないこと』。……廊下に、足音。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "steps",
      when: { type: "time", at: 100 },
      actions: [
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "ガチャ、ガチャ。足音が、守衛室のすぐ外を通る。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "answer",
      when: { type: "interact", target: "log", label: "入館記録を見る", maxDistance: 3 },
      requires: ["r3"],
      actions: [
        { type: "subtitle", text: "０名。……けれど、さっきの足音の分だけ、記録欄が、にじんでいる。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "r4",
      when: { type: "interact", target: "rule-4", label: "四つ目を読む", maxDistance: 3 },
      requires: ["r3"],
      actions: [
        { type: "subtitle", text: "『ゲートは、内側から開けないこと』。……文字が、ぐにゃりと、歪んだ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "drone", level: 0.25 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "post", on: false },
        { type: "lights", group: "gate", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "subtitle", text: "灯りが消えた。ゲートの外から、名前を、呼ぶ声がする。", duration: 5 },
        { type: "heartbeat", bpm: 115 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "post", on: true },
        { type: "lights", group: "gate", on: true },
        { type: "lights", group: "yard", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "g1", visible: true },
        { type: "visible", target: "visitor", visible: true },
        { type: "subtitle", text: "ゲートの向こうの構内に、人が、二人。こちらを向いて、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 128 },
        { type: "objective", text: "心得　五つ目を読む" },
      ],
    },
    {
      id: "r5",
      when: { type: "interact", target: "rule-5", label: "五つ目を読む", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "door", door: "gate-door", state: "unlock" },
        { type: "door", door: "gate-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "gate-door" }, volume: 0.9 },
        { type: "move", target: "visitor", to: [0, 0, 13], duration: 1.0 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "『五、返事を、してしまったあなたは、もう』。ゲートが、内側から、開いた。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["r5", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "gate-door", state: "unlock" },
        { type: "door", door: "gate-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "gate-door" }, volume: 0.9 },
        { type: "move", target: "visitor", to: [0, 0, 13], duration: 1.5 },
        { type: "heartbeat", bpm: 145 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "visitor", maxAngleDeg: 25, maxDistance: 18 },
      requiresAny: ["r5", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "visitor" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "visitor" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "守衛の心得",
          text: "翌朝、前任の守衛の記録には、同じ心得が書き残されていた。\n五つ目だけは、あなたの筆跡で「返事をしてしまった」と、書き足されていた。",
        },
      ],
    })),
  ],
};
