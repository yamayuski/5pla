import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「銭湯のペンキ絵」の演出データ。
 * interact 連鎖、zone 発火、人影 yuya / yuya2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sentou-nuri-e-bgbt",
  title: "銭湯のペンキ絵",
  intro: [
    "閉店後の銭湯。",
    "遠くで、水の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "閉店後の銭湯。壁の絵を、拭いて回る。", duration: 5 },
        { type: "objective", text: "ペンキ絵の富士山を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "efuji", label: "ペンキ絵の富士山を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "efuji" }, volume: 0.6 },
        { type: "subtitle", text: "富士山の麓に、小さな、人影。さっきの絵には、いなかった。", duration: 5 },
        { type: "objective", text: "浴槽を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yokusou", label: "浴槽を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "yokusou" }, volume: 0.6 },
        { type: "subtitle", text: "浴槽の水面に、逆さの富士。その頂に、誰かが、立っている。", duration: 5 },
        { type: "objective", text: "洗い場の鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagami2", label: "洗い場の鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kagami2" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に、後ろの、浴客。振り向くと、いない。鏡にだけ、映る。", duration: 5 },
        { type: "objective", text: "桶の山を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "okeyama", label: "桶の山を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "okeyama" }, volume: 0.6 },
        { type: "subtitle", text: "桶が、一つずつ、ひとりでに、落ちる。絵の方へ、転がって。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "絵の中の湯気が、ゆらり、とこちらへ、流れた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yuya", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "絵の前に、手拭いを被った、浴客。絵の中へ、顔を、ゆっくり、近づけ、笑っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yuya", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yuya", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yuya2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ペンキ絵の富士山が、裂け、中から、濡れた無数の手が、飛び出す。浴客が、湯を撒いて、突進する。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yuya2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yuya2", visible: false },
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
        { type: "lights", group: "nu", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "脱衣所の戸が、凍りついたように、動かない。ペンキ絵が、一歩、前に、迫る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "nu", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yuya2", visible: true },
        { type: "move", target: "yuya2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yuya2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuya2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuya2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "銭湯のペンキ絵",
          text: "「ええ、湯だな」\n翌朝、銭湯の絵の中腹に、あなたそっくりの、小さな人影が、描き足されていた。",
        },
      ],
    })),
  ],
};
