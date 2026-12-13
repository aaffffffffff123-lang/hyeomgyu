// The coordinates use a 900-unit-wide copy of each original page.
// Each mask covers the printed Korean lettering in all translated editions.
const comicPages = {
  '0002': {
    original: "난 자존감이 너무 낮아... 웁.. 우웩- 그치만 내가 원해서 이런 게 아닌걸!! 우-웩!!!!!",
    height: 900,
    masks: [
      'M25 159h252v29H25z',
      'M289 377h31v17h3v7h-34z',
      'M664 362h49v26h-49z M714 374h9v5h-9z',
      'M24 470h372v26.4H24z',
      'M477.1,584.6 477.1,581.5 478.4,580.2 494.6,572.8 496.5,572.1 499.0,572.1 502.8,572.8 504.6,573.4 507.1,574.6 509.6,576.5 513.4,580.2 515.2,582.8 517.8,587.8 518.4,590.2 518.4,595.9 517.8,597.8 517.1,599.0 509.0,612.8 507.1,614.6 504.0,614.6 480.9,610.9 478.4,608.4z M510.9,614.6 510.9,612.1 512.8,610.2 515.9,610.2 521.5,615.9 540.9,637.1 542.1,639.0 542.1,642.1 540.2,644.0 537.8,644.0 534.0,640.2 514.6,619.0z M538.4,660.9 538.4,657.8 542.1,644.0 544.0,642.1 552.1,636.5 554.6,635.2 560.2,635.2 562.1,635.9 563.4,636.5 584.0,657.1 584.0,660.2 577.8,666.5 556.5,685.9 554.0,687.8 550.9,687.8 549.0,685.9z M560.9,693.4 560.9,689.0 561.5,688.4 582.8,669.0 585.9,666.5 588.4,666.5 589.6,667.8 615.2,695.9 624.6,706.5 624.6,709.6 619.6,714.6 600.9,732.1 596.5,732.1 594.6,730.2 578.4,712.8z'
    ],
    lines: [
      { x:27, y:185, size:29, width:409, en:'My self-esteem is so low…', ja:'自己肯定感が低すぎて…', 'zh-Hans':'我太自卑了……', 'zh-Hant':'我太自卑了……' },
      { x:291, y:398, size:21, width:37, en:'Urp…', ja:'うっ…', 'zh-Hans':'呃…', 'zh-Hant':'呃…' },
      { x:717, y:385, align:'end', size:28, width:80, en:'Hurk—', ja:'オエッ', 'zh-Hans':'呕——', 'zh-Hant':'嘔——' },
      { x:26, y:493, size:29, width:410, en:'I didn’t ask to be like this!!', ja:'好きでこうなったんじゃないのに!!', 'zh-Hans':'我也不想这样的啊！！', 'zh-Hant':'我也不想這樣啊！！' },
      { x:477, y:594, angle:48, size:40, width:183, weight:700, en:'BLEEARGH!!!!!', ja:'オエエェ!!!!!', 'zh-Hans':'呕——哇!!!!!', 'zh-Hant':'嘔——哇!!!!!' }
    ]
  },
  '0022': {
    original: "평소 공감능력이 많이 부족한 것을 걱정하던 나는 어느날 문득 깨달았다 나는 사실 모두 공감하고 있었다는 걸 단지 그냥 그것들을 무시하는 것뿐이었다 귀찮아서 휴 다행",
    height: 900,
    masks: [
      'M24 153h418v35H24z M24 190h177v34H24z',
      'M466 153h399v35H466z M470 190h339v35H470z',
      'M52 465h369v31.5H52z M28 503h261v31.5H28z',
      'M519 468h100v33h-100z'
    ],
    lines: [
      { x:27, y:182, size:27, width:410, en:'I always worried I', ja:'ずっと心配だった。', 'zh-Hans':'我一直担心', 'zh-Hant':'我一直擔心' },
      { x:27, y:216, size:26, width:174, en:'lacked empathy.', ja:'共感力がなくて。', 'zh-Hans':'自己缺乏同理心。', 'zh-Hant':'自己缺乏同理心。' },
      { x:469, y:182, size:27, width:397, en:'Then one day it hit me. I did', ja:'ある日ふと気づいた。私、ちゃんと', 'zh-Hans':'有一天我突然发现，其实', 'zh-Hant':'有一天我突然發現，其實' },
      { x:469, y:216, size:27, width:397, en:'feel what everyone else felt.', ja:'みんなに共感してたんだ。', 'zh-Hans':'大家的感受我都懂。', 'zh-Hant':'大家的感受我都懂。' },
      { x:34, y:492, size:27, width:391, en:'I just ignored all of it.', ja:'ただ無視してただけ。', 'zh-Hans':'我只是假装没看见。', 'zh-Hant':'我只是假裝沒看見。' },
      { x:29, y:530, size:25, width:257, en:'Too much trouble.', ja:'めんどくさくて。', 'zh-Hans':'嫌麻烦。', 'zh-Hant':'嫌麻煩。' },
      { x:504, y:491, size:28, width:245, en:'Phew. What a relief.', ja:'ああ、よかった。', 'zh-Hans':'呼，那就好。', 'zh-Hant':'呼，那就好。' }
    ]
  },
  '0029': {
    original: "퍼즐게임을 좋아한다 맞추고 난 결과물은 아무것도 아니지만 바로 그, 시간을 들여서 사실 넌 아무것도 아니라는 것을 밝혀내는 일이 좋다.",
    height: 713.125,
    masks: [
      'M23 64h229v30H23z',
      'M462 65h418v28H462z',
      'M25 377h337v28H25z M25 407h365v30H25z M25 438h117v31H25z'
    ],
    lines: [
      { x:26, y:91, size:29, width:408, en:'I like puzzle games.', ja:'パズルゲームが好きだ。', 'zh-Hans':'我喜欢解谜游戏。', 'zh-Hant':'我喜歡益智遊戲。' },
      { x:463, y:91, size:27, width:412, en:'The finished puzzle is nothing much.', ja:'解き終えても、大したものは残らない。', 'zh-Hans':'解完之后，结果也没什么了不起。', 'zh-Hant':'解完之後，結果也沒什麼了不起。' },
      { x:26, y:403, size:28, width:407, en:'That’s what I like. Taking the time', ja:'時間をかけて、お前なんて', 'zh-Hans':'我喜欢的正是这个。花时间', 'zh-Hant':'我喜歡的正是這點。花時間' },
      { x:26, y:436, size:28, width:407, en:'to prove that you, in fact,', ja:'本当はなんでもないんだって', 'zh-Hans':'去证明，原来你', 'zh-Hant':'去證明，原來你' },
      { x:26, y:468, size:28, width:407, en:'amount to nothing.', ja:'明らかにするのが好きだ。', 'zh-Hans':'什么都不是。', 'zh-Hant':'什麼都不是。' }
    ]
  }
};
