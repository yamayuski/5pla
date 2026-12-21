import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「介護施設のナースコール」の演出データ。
 * interact 連鎖、zone 発火、人影 nyusho / nyusho2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaigo-shisetsu-yakin-e10r",
  title: "介護施設のナースコール",
  intro: [
    "夜の介護施設。",
    "遠くで、コール音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の介護施設。夜勤で、見回りをする。", duration: 5 },
        { type: "objective", text: "コール盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "callpanel", label: "コール盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "callpanel" }, volume: 0.6 },
        { type: "subtitle", text: "コール盤は、全室点灯。最後の一室だけ、「あなた」と、表示されている。", duration: 5 },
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
        { type: "sound", sound: "creak", at: { node: "kuruma" }, volume: 0.6 },
        { type: "subtitle", text: "車椅子が、廊下を、ひとりで、進む。座面に、くぼみ。まだ、あたたかい。", duration: 5 },
        { type: "objective", text: "配薬カートを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "cart", label: "配薬カートを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cart" }, volume: 0.6 },
        { type: "subtitle", text: "配薬カートの薬袋。全て、あなたの名前。服用時間は、「今夜」。", duration: 5 },
        { type: "objective", text: "面会記録を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "menkai", label: "面会記録を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "menkai" }, volume: 0.6 },
        { type: "subtitle", text: "面会記録の最終行。「面会者　なし　退室者　なし」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかの部屋で、ナースコールの音が、一つ、鳴る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nyusho", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の奥に、寝間着の老人。車椅子もなく、立ったまま、あなたの名前札を、じっと、読んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nyusho", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nyusho", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nyusho2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全室のドアが、一斉に開く。寝間着の入居者たちが、無言で、あなたを、取り囲む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nyusho2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nyusho2", visible: false },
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
        { type: "lights", group: "kg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "コールの音が、廊下中に、重なって、鳴り響く。出口の自動扉が、開かない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nyusho2", visible: true },
        { type: "move", target: "nyusho2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nyusho2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nyusho2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nyusho2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "介護施設のナースコール",
          text: "「看て、ください」\n翌朝、一室の札が、書き換わっていた。「入居者　あなた」。",
        },
      ],
    })),
  ],
};
