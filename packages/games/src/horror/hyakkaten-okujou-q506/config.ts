import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃止になる屋上遊園地」の演出データ。
 * interact 連鎖、zone 発火、人影 kodomo3 / kodomo4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hyakkaten-okujou-q506",
  title: "廃止になる屋上遊園地",
  intro: [
    "閉園前夜の屋上遊園地。",
    "遠くで、遊具の電子音。",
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
        { type: "subtitle", text: "閉鎖前夜の百貨店屋上。遊具を、点検する。", duration: 5 },
        { type: "objective", text: "コイン式パンダを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "panda", label: "コイン式パンダを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "panda" }, volume: 0.6 },
        { type: "subtitle", text: "パンダのコイン投入口が、満杯。最後の一枚は、あなたの子供の頃の、お小遣いの硬貨。", duration: 5 },
        { type: "objective", text: "小さな観覧車を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kanransha", label: "小さな観覧車を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kanransha" }, volume: 0.6 },
        { type: "subtitle", text: "観覧車の灯りが、点滅して、勝手に、回り出す。ゴンドラは、全て、無人。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "benchi4", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "benchi4" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの座面に、子どもの靴が、一足。きちんと、揃えられている。", duration: 5 },
        { type: "objective", text: "鳥かごを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "torikago", label: "鳥かごを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "torikago" }, volume: 0.6 },
        { type: "subtitle", text: "鳥かごの中が、空。それなのに、鳥の羽音が、あなたの、背後に。", duration: 5 },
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
        { type: "subtitle", text: "遊具の電子音が、一斉に鳴る。誰も、コインを、入れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kodomo3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "観覧車の小さなゴンドラに、乗った子どもの影。一周するたびに、降りてこない。手を振っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kodomo3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kodomo3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kodomo4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "観覧車の全てのゴンドラの扉が、同時に開く。中の無数の子どもが、笑い声と共に、あなたに、駆け寄る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kodomo4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kodomo4", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "遊具の音が、ばらばらに、鳴り止まない。笑い声が、混じる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kodomo4", visible: true },
        { type: "move", target: "kodomo4", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kodomo4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kodomo4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃止になる屋上遊園地",
          text: "「もういっかい、のろう」\n翌年、解体された屋上の跡から、小さな靴が、数十足、並んで、見つかった。一足だけ、大人の靴が混じっていた。",
        },
      ],
    })),
  ],
};
