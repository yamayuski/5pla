import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「道標の距離」の演出データ。
 * 人影 hiker / hut、道標 post-1〜4、照明 group lamp。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dohyo-zp2h",
  title: "道標の距離",
  intro: [
    "日没後の下山。ヘッドライトの光が、足元だけを丸く照らす。",
    "道標の数字を信じて、麓へ向かう。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 10] },
  fog: { color: [0.03, 0.04, 0.04], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "whisper", at: "player", volume: 0.15 },
        { type: "subtitle", text: "日没後の下山。ヘッドライトだけが頼りだ。", duration: 5 },
        { type: "objective", text: "道標に従って、麓へ向かう" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "post-1", label: "道標を読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "麓まで 3.2km。……さっき、3.0kmだった気がする。", duration: 4 },
      ],
    },
    {
      id: "hiker",
      when: { type: "time", at: 40 },
      actions: [
        { type: "visible", target: "hiker", visible: true },
        { type: "sound", sound: "step", at: "player", volume: 0.3 },
        { type: "subtitle", text: "前を、登山者が歩いている。背中に、赤いザック。", duration: 4 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "hiker-move",
      when: { type: "lookAway", target: "hiker", minAngleDeg: 50 },
      requires: ["hiker"],
      actions: [
        { type: "move", target: "hiker", to: [0, 0, 22], duration: 8 },
        { type: "sound", sound: "step", at: "behind", volume: 0.3 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "post-2", label: "道標を読む", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "subtitle", text: "麓まで 3.6km。……増えている。同じ方向に歩いているのに。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "fog",
      when: { type: "zone", center: [0, 1.5, 20], radius: 3 },
      actions: [
        { type: "fog", density: 0.07, duration: 5 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "霧が降りてきた。前の登山者の足音だけが、等間隔で聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 95 },
      ],
    },
    {
      id: "p3",
      when: { type: "interact", target: "post-3", label: "道標を読む", maxDistance: 3 },
      requires: ["p2"],
      actions: [
        { type: "subtitle", text: "麓まで 4.4km。矢印の向きが、さっきと逆だ。", duration: 5 },
        { type: "heartbeat", bpm: 105 },
      ],
    },
    {
      id: "lamp-out",
      when: { type: "time", at: 140 },
      actions: [
        { type: "lights", group: "lamp", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "光が揺れて、前を歩く足音が、止まった。", duration: 4 },
        { type: "heartbeat", bpm: 112 },
      ],
    },
    {
      id: "p4",
      when: { type: "interact", target: "post-4", label: "道標を読む", maxDistance: 3 },
      requires: ["p3"],
      actions: [
        { type: "subtitle", text: "麓まで 5.9km。……そして、道標のすぐ向こうに、避難小屋の灯り。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "避難小屋へ向かう" },
      ],
    },
    {
      id: "hut-show",
      when: { type: "zone", center: [0, 1.5, 34], radius: 4 },
      unless: SCARES,
      actions: [
        { type: "visible", target: "hut", visible: true },
        { type: "lights", group: "lamp", on: true },
        { type: "sound", sound: "creak", at: "player", volume: 0.5 },
        { type: "subtitle", text: "小屋の前に、誰かが立っている。……登山者の、赤いザック。", duration: 5 },
        { type: "heartbeat", bpm: 135 },
      ],
    },
    {
      id: "hut-auto",
      when: { type: "time", at: 235 },
      unless: ["hut-show", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "hut", visible: true },
        { type: "sound", sound: "creak", at: "player", volume: 0.5 },
        { type: "heartbeat", bpm: 135 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hut", maxAngleDeg: 25, maxDistance: 18 },
      requiresAny: ["hut-show", "hut-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hut" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hut" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "道標の距離",
          text: "翌朝、登山口の警備員は言った。「今日、下山届は一枚も出ていません」\n赤いザックは、いまも道標のそばの木の枝に掛かっている。",
        },
      ],
    })),
  ],
};
