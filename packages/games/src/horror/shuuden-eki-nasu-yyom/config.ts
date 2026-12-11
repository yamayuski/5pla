import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「終点駅の折り返し清掃」の演出データ。
 * 網棚 amidana → tsurikawa → jouhou → untenmado の interact 連鎖、zone 発火の架空アナウンス、人影 jokyaku / jokyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuuden-eki-nasu-yyom",
  title: "終点駅の折り返し清掃",
  intro: [
    "終点駅の車内。",
    "発車ベルが、ホームで、遠く、鳴り止む。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.06, 0.07, 0.08], density: 0.035 },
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
        { type: "subtitle", text: "終点駅。折り返しの車内を、点検する。", duration: 5 },
        { type: "objective", text: "網棚の荷物を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "amidana", label: "網棚の荷物を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "amidana" }, volume: 0.6 },
        { type: "subtitle", text: "網棚の荷物が、増えている。どの鞄にも、あなたの、定期券入れ。", duration: 5 },
        { type: "objective", text: "吊り革を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsurikawa", label: "吊り革を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "tsurikawa" }, volume: 0.6 },
        { type: "subtitle", text: "吊り革が、一本、増えている。つかまった形に、握りが、へこんでいる。", duration: 5 },
        { type: "objective", text: "車内モニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jouhou", label: "車内モニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "jouhou" }, volume: 0.6 },
        { type: "subtitle", text: "行先案内。「次は　あなた」。停車中のはずの車体が、ゆっくり、動き出す。", duration: 5 },
        { type: "objective", text: "運転室の窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "untenmado", label: "運転室の窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "untenmado" }, volume: 0.6 },
        { type: "subtitle", text: "運転室の窓の向こう。運転席に座る人の、後ろ姿。ハンドルは、あなたの鞄の持ち手。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこにもない駅の名前が、アナウンスされる。全ての吊り革が、一斉に、揺れる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jokyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ロングシートの端に、一人。降りる気配のないまま、停車しているのに、揺れるように、体を、揺らしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jokyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jokyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jokyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "運転室から、制服の何かが、車内の中央を、ゆっくり、歩いてくる。吊り革が、一本ずつ、揺れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jokyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jokyaku2", visible: false },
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
        { type: "lights", group: "sd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "連結部の扉が、一つずつ、開いていく。足音が、続く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jokyaku2", visible: true },
        { type: "move", target: "jokyaku2", to: [0.0, 0.0, 7.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jokyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jokyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jokyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "終点駅の折り返し清掃",
          text: "「次は　あなた」\n翌朝、回送電車の網棚に、あなたの鞄だけが残っていた。行先表示は、どこにも、ない駅を、指していた。",
        },
      ],
    })),
  ],
};
