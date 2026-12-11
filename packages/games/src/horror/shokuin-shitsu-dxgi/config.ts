import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「小学校の職員室の宿直」の演出データ。
 * interact 連鎖、zone 発火、人影 sensei / sensei2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokuin-shitsu-dxgi",
  title: "小学校の職員室の宿直",
  intro: [
    "小学校の無人の職員室。",
    "遠くで、校内の時計の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "小学校の職員室。宿直で、残る。", duration: 5 },
        { type: "objective", text: "職員室の電話を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "denwa9", label: "職員室の電話を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "denwa9" }, volume: 0.6 },
        { type: "subtitle", text: "電話が鳴る。出ると、子どもの声が、「先生、今日、休みます」と、言う。名前は、あなた。", duration: 5 },
        { type: "objective", text: "連絡網を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "renrakumou", label: "連絡網を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "renrakumou" }, volume: 0.6 },
        { type: "subtitle", text: "連絡網の矢印が、全て、あなたの名前に、集まっている。", duration: 5 },
        { type: "objective", text: "出席簿を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shusseki", label: "出席簿を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shusseki" }, volume: 0.6 },
        { type: "subtitle", text: "出席簿に、今日の日付。出席に、丸。あなたの欄だけ、「欠席　帰宅せず」。", duration: 5 },
        { type: "objective", text: "先生の机を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsukue3", label: "先生の机を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tsukue3" }, volume: 0.6 },
        { type: "subtitle", text: "先生の机の引き出しから、チョークの、折れる音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "校内放送のチャイムが、一度、鳴る。誰も押していないのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sensei", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の運動場に、先生の影。出席を、とるように、一人ずつ、名前を、呼びながら、近づいてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sensei", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sensei", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sensei2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての出席簿が、一斉にめくれる。黒板に、名前が、無数、書き込まれていく。呼ばれた生徒たちが、一斉に、返事をする。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sensei2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sensei2", visible: false },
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
        { type: "lights", group: "sks", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "廊下の向こうから、出席をとる、先生の声が、近づいてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sks", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sensei2", visible: true },
        { type: "move", target: "sensei2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sensei2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sensei2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "小学校の職員室の宿直",
          text: "「出席、とります」\n翌日、小学校の出席簿の最後に、あなたの名前が追記されていた。返事の欄に、細く、「はい」と、書かれていた。",
        },
      ],
    })),
  ],
};
