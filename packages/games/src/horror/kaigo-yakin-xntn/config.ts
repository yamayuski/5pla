import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「介護施設の夜勤ナースコール」の演出データ。
 * コール盤 call3 → meibo5 → wagon → mado11 の interact 連鎖、zone 発火の一斉コール、人影 riyousha / riyousha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaigo-yakin-xntn",
  title: "介護施設の夜勤ナースコール",
  intro: [
    "夜勤の介護施設。",
    "遠くで、ナースコールが、小さく鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.055, 0.05], density: 0.03 },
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
        { type: "subtitle", text: "夜勤の介護施設。ナースコールの履歴を、確認する。", duration: 5 },
        { type: "objective", text: "コール盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "call3", label: "コール盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "call3" }, volume: 0.6 },
        { type: "subtitle", text: "コール盤。点灯しているのは、十二号室。空室のはず。コールは、これで、七回目。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "meibo5", label: "名簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo5" }, volume: 0.6 },
        { type: "subtitle", text: "名簿の十二号室。入居者の欄に、あなたの名前が、鉛筆で、薄く、書かれている。", duration: 5 },
        { type: "objective", text: "薬ワゴンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "wagon", label: "薬ワゴンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "wagon" }, volume: 0.6 },
        { type: "subtitle", text: "薬ワゴンの朝の分に、あなたの名前の袋。袋の中身は、数えきれない、錠剤。", duration: 5 },
        { type: "objective", text: "廊下の窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado11", label: "廊下の窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mado11" }, volume: 0.6 },
        { type: "subtitle", text: "廊下の全てのドアが、一斉に、開く。全てのベッドが、空だ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "館内のナースコールが、全室、同時に鳴る。廊下を、車椅子の軋む音が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "riyousha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "廊下の窓の向こうに、パジャマの老人。壁に手をつき、あなたの方へ、一歩ずつ、近づいてくる。足音は、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "riyousha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "riyousha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "riyousha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓を、内側から、叩く手。ナースコールを握りしめた老婆が、「おいで」と、口だけで、言う。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "riyousha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "riyousha2", visible: false },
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
        { type: "subtitle", text: "廊下の奥から、全ての呼び出し音が、こちらに集まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "riyousha2", visible: true },
        { type: "move", target: "riyousha2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "riyousha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "riyousha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "riyousha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "介護施設の夜勤ナースコール",
          text: "「おいで、おいで」\n翌朝、十二号室のベッドは、使われた跡があった。名札には、あなたの名前が、貼ってあった。",
        },
      ],
    })),
  ],
};
