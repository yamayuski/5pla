import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「城跡の資料館の鎧」の演出データ。
 * ケース katchu → komonjo → moke → kagi3 の interact 連鎖、zone 発火の陣太鼓、人影 ashigaru / musha、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shiro-ato-shiryou-htle",
  title: "城跡の資料館の鎧",
  intro: [
    "閉館後の城跡資料館。",
    "遠くで、陣太鼓の幻聴。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.045, 0.04, 0.035], density: 0.035 },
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
        { type: "subtitle", text: "閉館後の城跡資料館。展示品の施錠を、確認する。", duration: 5 },
        { type: "objective", text: "甲冑のケースを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "katchu", label: "甲冑のケースを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "katchu" }, volume: 0.6 },
        { type: "subtitle", text: "甲冑のケースが、一つ、空。ガラスの内側に、白い息の跡が、残っている。", duration: 5 },
        { type: "objective", text: "古文書を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "komonjo", label: "古文書を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "komonjo" }, volume: 0.6 },
        { type: "subtitle", text: "古文書の読み下し。「夜陰に、城へ入る者、一人。必ず、討て」。入る者の名が、あなた。", duration: 5 },
        { type: "objective", text: "模型を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "moke", label: "模型を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "moke" }, volume: 0.6 },
        { type: "subtitle", text: "城の模型の天守に、赤い灯り。模型の本丸に、あなたの、人形が、立っている。", duration: 5 },
        { type: "objective", text: "鍵を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kagi3", label: "鍵を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "kagi3" }, volume: 0.6 },
        { type: "subtitle", text: "展示室の鍵が、勝手に、回る。外から、足軽の、鬨の声が、聞こえる。", duration: 5 },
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
        { type: "subtitle", text: "展示室の全てのケースが、同時に、ひび割れる。陣太鼓が、遠くで、鳴り始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ashigaru", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "展示室の隅に、足軽の影。槍を構えたまま、あなたの背中を、ずっと、追っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ashigaru", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ashigaru", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "musha", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "空いた甲冑のケースから、鎧武者が、ぎしぎしと歩み出る。兜の下の闇の中に、赤い目。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "musha", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "musha", visible: false },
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
        { type: "lights", group: "sr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鎧の擦れる音が、展示室を、満たす。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "musha", visible: true },
        { type: "move", target: "musha", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "musha", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "musha" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "musha" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "城跡の資料館の鎧",
          text: "「討ち取ったり」\n翌朝、資料館の甲冑のケースが、一つ増えていた。中の鎧の袖には、あなたの上着の、切れ端が、挟まっていた。",
        },
      ],
    })),
  ],
};
