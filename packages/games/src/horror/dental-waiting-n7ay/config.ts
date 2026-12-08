import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「診察の呼び出し」の演出データ。
 * 発券機 ticket（調べて番号札を取る）、呼出表示 board / board-b / board-c、待合室の人影 pat1〜4、診察室の戸 exam-door と dentist、
 * 入口 front-door、灯り group wait / exam。フック：callBlink。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dental-waiting-n7ay",
  title: "診察の呼び出し",
  intro: [
    "仕事帰り、夜間診察の歯科医院に駆け込んだ。待合室は、思ったより静かだ。",
    "壁の貼り紙。「お名前を呼ばれても、返事をしないでください」。",
  ],
  spawn: { position: [-1.2, 1.6, 1.2], lookAt: [-2.4, 1.0, 0.6] },
  fog: { color: [0.03, 0.035, 0.035], density: 0.012 },
  ambient: { intensity: 0.12, color: [0.9, 1, 0.95] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 45, range: 9, color: [1, 0.97, 0.9] },
  walkSpeed: 0.08,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.25 },
        { type: "subtitle", text: "BGMのオルゴールが、どこかで途切れ途切れに鳴っている。まず、番号札を。", duration: 5 },
        { type: "objective", text: "発券機で番号札を取る（E）" },
      ],
    },
    {
      id: "take-ticket",
      when: { type: "interact", target: "ticket", label: "番号札を取る", maxDistance: 2.2 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "ticket" }, volume: 0.5 },
        { type: "subtitle", text: "「14番」。表示は11番。三人待ちのはずだが、待合室には誰もいない。", duration: 5 },
        { type: "objective", text: "呼ばれるまで待つ" },
      ],
    },
    {
      id: "ticket-auto",
      when: { type: "time", at: 25 },
      unless: ["take-ticket"],
      actions: [{ type: "subtitle", text: "発券機から番号札が勝手に出てきた。「14番」。", duration: 4 }, { type: "objective", text: "呼ばれるまで待つ" }],
    },
    // ---- 小さな異変 ----
    {
      id: "pat1-show",
      when: { type: "time", at: 45 },
      actions: [
        { type: "visible", target: "pat1", visible: true },
        { type: "visible", target: "pat2", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "いつの間にか、椅子に二人、うつむいて座っている。入ってくる音は、しなかった。", duration: 6 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "call-13",
      when: { type: "time", at: 85 },
      actions: [
        { type: "visible", target: "board", visible: false },
        { type: "visible", target: "board-b", visible: true },
        { type: "door", door: "exam-door", state: "open" },
        { type: "sound", sound: "chime", at: [0, 2, 6.9], volume: 0.8 },
        { type: "sound", sound: "creak", at: { node: "exam-door" }, volume: 0.6 },
        { type: "subtitle", text: "「13番の方、どうぞ」。表示が一気に二つ進んだ。診察室の戸が開く。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "pat1-away",
      when: { type: "lookAway", target: "pat1", minAngleDeg: 70 },
      requires: ["pat1-show"],
      actions: [
        { type: "visible", target: "pat1", visible: false },
        { type: "visible", target: "pat3", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "name-call",
      when: { type: "time", at: 140 },
      actions: [
        { type: "door", door: "exam-door", state: "close" },
        { type: "sound", sound: "whisper", at: { node: "exam-door" }, volume: 0.9 },
        { type: "subtitle", text: "診察室から、囁くような声。「……さん。……さん」。自分の名前だ。返事をしてはいけない。", duration: 7 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "call-14",
      when: { type: "time", at: 175 },
      actions: [
        { type: "custom", name: "callBlink" },
        { type: "visible", target: "board-b", visible: false },
        { type: "visible", target: "pat4", visible: true },
        { type: "lights", group: "wait", on: false },
        { type: "subtitle", text: "「14番の方」。三人の患者が、一斉にこちらを向いた。灯りが落ちる。", duration: 6 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "lock",
      when: { type: "time", at: 215 },
      actions: [
        { type: "door", door: "front-door", state: "slam" },
        { type: "door", door: "front-door", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1, 0], volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 5 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "入口の戸が閉まる。患者たちの姿が、闇の中で一人ずつ消えた。診察室だけが、白く灯る。", duration: 7 },
        { type: "lights", group: "exam", on: true },
        { type: "visible", target: "pat1", visible: false },
        { type: "visible", target: "pat2", visible: false },
        { type: "visible", target: "pat3", visible: false },
        { type: "visible", target: "pat4", visible: false },
      ],
    },
    {
      id: "dentist-show",
      when: { type: "after", trigger: "lock", delay: 8 },
      actions: [
        { type: "door", door: "exam-door", state: "open" },
        { type: "visible", target: "dentist", visible: true },
        { type: "sound", sound: "creak", at: { node: "exam-door" }, volume: 0.9 },
        { type: "sound", sound: "breath", at: { node: "dentist" }, volume: 0.8 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "診察室の戸が開く。白衣の人が、マスクの上からこちらを見て、静かに言った。「十四番の方」", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "dentist", maxAngleDeg: 22, maxDistance: 12 },
      requires: ["dentist-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "dentist" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "dentist", visible: true }, { type: "jumpscare", figure: "dentist" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "診察の呼び出し",
          text: "翌朝、閉院した医院の受付に、十四番の番号札が一枚だけ残されていた。\n診察券の名前は、昨日初めて来た患者のものだった。ただ、その患者は誰も、顔を覚えていなかった。",
        },
      ],
    })),
  ],
};
