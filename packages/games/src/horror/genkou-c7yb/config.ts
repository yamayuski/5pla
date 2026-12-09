import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「原稿」の演出データ。
 * スタジオ灯 group studio / back、プロンプター prompt0〜3（切り替え）、読み上げの看板 read（interact）、人影 floor1 / floor2 / anchor。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "genkou-c7yb",
  title: "原稿",
  intro: [
    "テレビ局の深夜ニュース。当番のキャスターは、あなた一人。",
    "プロンプターの原稿を、読み上げる。",
  ],
  spawn: { position: [0, 1.6, 6.5], lookAt: [0, 1.4, 2] },
  fog: { color: [0.02, 0.03, 0.05], density: 0.006 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.25 },
        { type: "subtitle", text: "深夜のニュース番組。原稿を、読み上げる当番。", duration: 5 },
        { type: "objective", text: "カメラの前で、プロンプターの原稿を読み上げる" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "read", label: "原稿を読み上げる", maxDistance: 3 },
      unless: ["r2"],
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "「本日のニュースです。市内の橋の工事は、来月まで」……読み終えると、原稿が、次の行に、変わった。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "auto-r",
      when: { type: "time", at: 40 },
      unless: ["r1"],
      actions: [
        { type: "visible", target: "prompt0", visible: false },
        { type: "visible", target: "prompt1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "プロンプターの文字が、勝手に、動き出した。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "show1",
      when: { type: "after", trigger: "r1", delay: 1.0 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "prompt0", visible: false },
        { type: "visible", target: "prompt1", visible: true },
        { type: "subtitle", text: "原稿「今、スタジオには、あなたしか、いません」", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "f1-on",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "floor1", visible: true },
        { type: "subtitle", text: "スタジオの隅に、スタッフが立っている。誰も、今夜は、いないはず。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "f1-gone",
      when: { type: "lookAway", target: "floor1", minAngleDeg: 65 },
      requires: ["f1-on"],
      actions: [
        { type: "visible", target: "floor1", visible: false },
        { type: "visible", target: "floor2", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "r2",
      when: { type: "interact", target: "read", label: "原稿を読み上げる", maxDistance: 3 },
      requires: ["show1"],
      actions: [
        { type: "visible", target: "prompt1", visible: false },
        { type: "visible", target: "prompt2", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "「あなたの、すぐ後ろに、もう一人。カメラには、映っていません」……読み上げた声に、重なる声が、ある。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "studio", on: false },
        { type: "visible", target: "prompt2", visible: false },
        { type: "visible", target: "prompt3", visible: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "スタジオの照明が、落ちた。プロンプターだけが、光る。「あなたは、今から、振り向きます」", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "原稿を読み上げる" },
      ],
    },
    {
      id: "r3",
      when: { type: "interact", target: "read", label: "最後の原稿を読み上げる", maxDistance: 3 },
      requires: ["dark"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "prompt3", visible: false },
        { type: "visible", target: "promptx", visible: true },
        { type: "lights", group: "studio", on: true },
        { type: "flicker", duration: 0.4 },
        { type: "visible", target: "anchor", visible: true },
        { type: "face", target: "anchor" },
        { type: "sound", sound: "whisper", at: { node: "anchor" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "明かりが戻った。カメラの前に、キャスターの席に、座っていたはずの、あなたが、立っている。", duration: 5 },
      ],
    },
    {
      id: "r3-auto",
      when: { type: "after", trigger: "dark", delay: 34 },
      unless: ["r3", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "studio", on: true },
        { type: "flicker", duration: 0.4 },
        { type: "visible", target: "anchor", visible: true },
        { type: "face", target: "anchor" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "カメラの前に、誰かが立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "anchor", maxAngleDeg: 22, maxDistance: 10 },
      requiresAny: ["r3", "r3-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "anchor" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "anchor" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "原稿",
          text: "翌日、局の放送記録に、その夜の「ニュース」は、存在しなかった。\n録画された映像には、無人のキャスター席と、読み上げる声だけが、残っていた。",
        },
      ],
    })),
  ],
};
