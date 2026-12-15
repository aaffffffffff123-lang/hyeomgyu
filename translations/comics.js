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
  },
  "0040": {height:900,mask:"masks/0040.png",
    original:"우산을 써 나쁜사람 나쁜사람 우산 나쁜사람",
    lines:[
    {"x":29,"y":185,"width":393,"size":29,"en":"Use an umbrella.","ja":"傘をさしなよ","zh-Hans":"打把伞吧","zh-Hant":"撐把傘吧"},
    {"x":224,"y":288,"width":121,"size":26,"align":"middle","weight":700,"angle":-3,"en":"BAD GUY","ja":"悪い人","zh-Hans":"坏人","zh-Hant":"壞人"},
    {"x":468,"y":188,"width":394,"size":30,"en":"The Bad Guy Umbrella","ja":"悪い人の傘","zh-Hans":"坏人伞","zh-Hant":"壞人傘"}
  ]},
  "0072": {height:900,mask:"masks/0072.png",
    original:"그럼 문자가 등장하고서 사람의 의식을 파편들의 다발로 재구조화한 덕분에 탈문자를 하지 않는 이상 우린 서로를 그저 파편들로써 인식한다는 그래서 인간은 서로 합쳐지는 게 아니라 맞물릴 뿐이고 스스로도 분열된 상태로 허공을 떠돈다는",
    lines:[
    {"x":27,"y":174,"width":408,"size":24,"en":"So, since the invention of writing broke\nhuman consciousness down into\nbundles of fragments,","ja":"じゃあ、文字が登場して人間の意識を\n断片の束に組み替えてしまった\nおかげで","zh-Hans":"这么说来，文字出现以后，\n人的意识被重组为一束束碎片，","zh-Hant":"這麼說來，文字出現以後，\n人的意識被重組為一束束碎片，"},
    {"x":466,"y":176,"width":410,"size":25,"en":"unless we move beyond writing,\nwe can only see each other in fragments…","ja":"文字から抜け出さない限り、僕らは\nお互いを断片としてしか認識できないと","zh-Hans":"只要不摆脱文字，我们眼里的彼此\n就永远只是些碎片……","zh-Hant":"只要不擺脫文字，我們眼中的彼此\n就永遠只是些碎片……"},
    {"x":27,"y":487,"width":408,"size":25,"en":"So we never merge into one.\nWe just interlock,","ja":"だから人と人はひとつにはなれず、\nただ噛み合うだけで","zh-Hans":"所以人与人并不能融为一体，\n只能互相咬合，","zh-Hant":"所以人與人並不能融為一體，\n只能互相咬合，"},
    {"x":465,"y":487,"width":410,"size":25,"en":"and each of us drifts through the void,\nstill in pieces…","ja":"自分自身もバラバラのまま\n宙を漂っていると","zh-Hans":"而自己也四分五裂地\n漂浮在半空中……","zh-Hant":"而自己也四分五裂地\n漂浮在半空中……"}
  ]},
  "0110": {height:900,mask:"masks/0110.png",
    original:"그거 아세요? 여러분이 지금껏 꼰대의 잔소리로 치부했던 것들은 사실 여러분과 소통하려는 그분들 나름의 노력이었다는 것을?????? 단지 방식이 조금 서투를 뿐, 그 나이 먹도록 아직도 터득하지 못한 것뿐이라는 것을??????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????",
    lines:[
    {"x":28,"y":183,"width":409,"size":26,"en":"Did you know? All that nagging you’ve\nbeen brushing off as some old fart’s rant","ja":"知ってました？　皆さんが今まで\n老害の説教だと片づけてきたものが","zh-Hans":"你知道吗？那些一直被你们当成\n老家伙唠叨的话，","zh-Hant":"你知道嗎？那些一直被你們當成\n老屁股嘮叨的話，"},
    {"x":466,"y":183,"width":409,"size":26,"en":"was actually their way of trying\nto connect with you??????","ja":"実はあの人たちなりの、皆さんと\n分かり合おうとする努力だったって？？？？？？","zh-Hans":"其实是他们在用自己的方式\n努力跟你们沟通？？？？？？","zh-Hant":"其實是他們在用自己的方式\n努力跟你們溝通？？？？？？"},
    {"x":28,"y":493,"width":404,"size":26,"en":"They’re just a little clumsy about it,","ja":"ただ、ちょっとやり方が下手なだけで、","zh-Hans":"只不过方式稍微笨拙了点，","zh-Hant":"只不過方式稍微笨拙了點，"},
    {"x":466,"y":493,"width":410,"size":26,"en":"and they still haven’t figured it out\nat their age???????????","ja":"あの歳になってもまだやり方を\n覚えてないだけだって???????????","zh-Hans":"只不过活到这把年纪了，\n还没学会而已???????????","zh-Hant":"只不過活到這把年紀了，\n還沒學會而已???????????"}
  ]},
  "0115": {height:900,mask:"masks/0115.png",
    original:"사람들이 날 싫어한다는 생각 때문에 우울한 건 왜일까 니가 좆 건방져가지고 사람들이 당연히 널 싫어하지 말아야 한다고 생각해서 와.. 오히려 그렇게 생각하니까 맘이 편해지네 위로 받는 것 같아 고마워 그럼 방금 그 말 취소할게 구라였어",
    lines:[
    {"x":26,"y":180,"width":411,"size":25,"en":"Why do I get so depressed at the thought\nthat people don’t like me?","ja":"人に嫌われてるって思うと\n落ち込むのはなんでだろう","zh-Hans":"为什么一想到别人讨厌我，\n我就这么难过呢","zh-Hant":"為什麼一想到別人討厭我，\n我就這麼難過呢"},
    {"x":465,"y":180,"width":412,"size":24,"en":"’Cause you’re so fucking full of yourself\nyou think nobody has any business disliking you.","ja":"お前がクソ生意気で、人に嫌われないのが\n当たり前だと思ってるから","zh-Hans":"因为你他妈太把自己当回事了，\n觉得别人理所当然不该讨厌你","zh-Hant":"因為你他媽太把自己當一回事了，\n覺得別人理所當然不該討厭你"},
    {"x":26,"y":490,"width":409,"size":24,"en":"Wow… I actually feel better thinking of it\nthat way. That was comforting. Thanks.","ja":"わあ…そう考えたら逆に気が楽になった。\nなんか慰められた気分。ありがとう","zh-Hans":"哇……这么一想反倒轻松了。\n感觉被安慰到了，谢谢","zh-Hant":"哇……這樣想反而輕鬆多了。\n感覺有被安慰到，謝謝"},
    {"x":876,"y":490,"width":410,"size":24,"align":"end","en":"Then I take it back. I was lying.","ja":"じゃあ今の取り消すわ。嘘だから","zh-Hans":"那我收回刚才的话。骗你的","zh-Hant":"那我收回剛才的話。騙你的"}
  ]},
  "0132": {height:963.125,mask:"masks/0132.png",
    original:"끄흑... 컥.!. 큽.. 크, 흑.,!!! 야 그래도 한번 바닥을 치면 진짜 내편과 가짜를 걸러낼 수 있대. 넌 진짜인가 봐ㅎ 좋은 점이 하나 있었네.. 그냥 일상에서는 못 걸러내고? 그래서 니가 바닥을 치는 건가봐 농.담.ㅋ.",
    lines:[
    {"x":33,"y":52,"width":400,"size":24,"en":"Snnff… Ack.!. Hrk.. Nn, ngh.,!!!","ja":"ぐすっ…げほっ。！。うっ‥ ぐ、ひっ。､！！！","zh-Hans":"呜呜…咳.！.唔.. 呜，呃.，！！！","zh-Hant":"嗚嗚…咳.！.唔.. 嗚，呃.，！！！"},
    {"x":26,"y":361,"width":412,"size":24,"en":"Hey, they say when you hit rock bottom\nyou find out who’s really on your side.\nGuess you are, heh. One good thing, huh..","ja":"でもさ、どん底に落ちると本当の味方と\n偽物を見分けられるんだって。お前は\n本物みたいだな、へへ。いいこともあったな‥","zh-Hans":"不过听说跌到谷底，才分得清谁是真心\n站在你这边的，谁是装的。看来你是真心的，\n嘿嘿。倒也有件好事嘛……","zh-Hant":"不過聽說跌到谷底，才分得清誰是真心\n挺你的，誰是裝的。看來你是真心的，\n嘿嘿。倒也有件好事嘛……"},
    {"x":876,"y":360,"width":406,"size":25,"align":"end","en":"You can’t tell on a normal day?","ja":"普段は見分けつかないの？","zh-Hans":"你平时就分不清吗？","zh-Hant":"你平常就分不出來嗎？"},
    {"x":440,"y":673,"width":412,"size":25,"align":"end","en":"Guess that’s why you hit rock bottom.","ja":"だからお前、どん底に落ちるんだな","zh-Hans":"难怪你会跌到谷底","zh-Hant":"難怪你會跌到谷底"},
    {"x":874,"y":674,"width":98,"size":21,"align":"end","en":"J.K. lol.","ja":"冗・談・笑","zh-Hans":"开.玩.笑.哈.","zh-Hant":"開.玩.笑.哈."}
  ]},
  "0154": {height:900,mask:"masks/0154.png",
    original:"자존감 수업 스스로에게 칭찬을 많이 해주세요 그 정도 살아보니까 이제 아시겠죠? 남들이 당신에게 해줄 칭찬은 없다는 것을 자기 자존감은 자기가 알아서 챙기시되.. 단, 몰래 하세요 당신의 칭찬 포인트는 너무 쉬운 약점이 됩니다",
    lines:[
    {"x":233,"y":213,"width":405,"size":60,"align":"middle","weight":700,"en":"Self-Esteem 101","ja":"自尊心の授業","zh-Hans":"自尊课","zh-Hant":"自尊課"},
    {"x":26,"y":261,"width":416,"size":27,"en":"Give yourself lots of compliments","ja":"自分をいっぱい褒めてあげましょう","zh-Hans":"请多夸夸自己","zh-Hant":"請多誇誇自己"},
    {"x":464,"y":177,"width":411,"size":26,"en":"You’ve lived long enough to know by now,\nhaven’t you? Nobody else has anything\nnice to say about you.","ja":"それだけ生きてきたんですから、もう\nおわかりですね？　他の人にはあなたを\n褒めるところなんてないんです","zh-Hans":"活了这么久，您也该知道了吧？\n在别人眼里，您根本没什么\n值得夸的地方","zh-Hant":"活了這麼久，您也該知道了吧？\n在別人眼裡，您根本沒什麼\n值得誇的地方"},
    {"x":34,"y":491,"width":399,"size":25,"en":"Your self-esteem is yours to look after..\nJust make sure you do it in secret.","ja":"自尊心は各自でどうにかしてください‥\nただし、こっそりと","zh-Hans":"自己的自尊心请自己照顾好……\n不过，请偷偷来","zh-Hant":"自己的自尊心請自己照顧好……\n不過，請偷偷來"},
    {"x":469,"y":491,"width":404,"size":26,"en":"What you praise yourself for makes\nsuch an easy target.","ja":"何を褒めたか知られると、そこが\n格好のつけ入る隙になります","zh-Hans":"您夸自己哪一点，别人就最容易\n拿哪一点来攻击您","zh-Hant":"您誇自己哪一點，別人就最容易\n拿哪一點來攻擊您"}
  ]},
  "0201": {height:968.125,mask:"masks/0201.png",
    original:"삶의 의미를 가지는 것은 사는 데 있어 가장 중요한 부분이죠. 혹시 이 자리에 자신이 왜 사는지 모르겠다는 분들이 계시다면 손 한번 들어볼까요? 우우~~ 우우~~ 우우~~ 우우~~ 우우~~ 우우~~ 우우~~",
    lines:[
    {"x":30,"y":64,"width":404,"size":27,"en":"The most important thing in life\nis to have a reason to live.","ja":"生きる上で一番大事なのは、\n生きる意味を持つことですよね。","zh-Hans":"人生中最重要的，\n就是活得有意义。","zh-Hant":"人生中最重要的，\n就是活得有意義。"},
    {"x":470,"y":65,"width":405,"size":27,"en":"Now, if any of you here have no idea\nwhat you’re living for, could you\nraise your hand?","ja":"さて、この中に自分が何のために\n生きているのかわからないという方が\nいたら、手を挙げてみましょうか？","zh-Hans":"在座的各位，如果有谁不知道\n自己为什么而活，\n能不能举一下手？","zh-Hant":"在座的各位，如果有誰不知道\n自己為什麼而活，\n可不可以舉一下手？"},
    {"x":568,"y":379,"width":119,"size":29,"en":"Booo~~","ja":"ブーッ","zh-Hans":"嘘～～","zh-Hant":"噓～～"},
    {"x":32,"y":705,"width":183,"size":55,"en":"Booo~~","ja":"ブーッ","zh-Hans":"嘘～～","zh-Hant":"噓～～"},
    {"x":202,"y":753,"width":129,"size":39,"en":"Booo~~","ja":"ブーッ","zh-Hans":"嘘～～","zh-Hant":"噓～～"},
    {"x":132,"y":828,"width":141,"size":43,"en":"Booo~~","ja":"ブーッ","zh-Hans":"嘘～～","zh-Hant":"噓～～"},
    {"x":474,"y":706,"width":143,"size":43,"en":"Booo~~","ja":"ブーッ","zh-Hans":"嘘～～","zh-Hant":"噓～～"},
    {"x":731,"y":726,"width":140,"size":43,"en":"Booo~~","ja":"ブーッ","zh-Hans":"嘘～～","zh-Hant":"噓～～"},
    {"x":490,"y":864,"width":143,"size":43,"en":"Booo~~","ja":"ブーッ","zh-Hans":"嘘～～","zh-Hant":"噓～～"}
  ]},
  "0246": {height:900,mask:"masks/0246.png",
    original:"지금 머리에 힘주면서 돈벌러 다니는 것도 트라우마 비슷하게 남게 될까 생각해봤는데 퇴근하고 폭식할게 쫌만 참아 씨발아 엄청나게 낙천적인 생각이었다 그건 그냥 내 인생이 되겠지 죽으면 삶의 경험이 트라우마로 남을 테니까 그때 고민해보자",
    lines:[
    {"x":26,"y":185,"width":411,"size":24,"en":"I wondered if straining my brain to earn\na living like this might leave me with some\ntrauma.","ja":"今こうやって頭に力入れて金を稼ぎに\n行ってるのもトラウマみたいに残るのか\n考えた","zh-Hans":"我在想，现在每天这么绷紧脑子去挣钱，\n会不会也留下什么心理阴影\n之类的","zh-Hant":"我在想，現在每天這樣繃緊腦子去賺錢，\n會不會也留下什麼心理陰影\n之類的"},
    {"x":363,"y":325,"width":121,"size":21,"align":"middle","en":"I’ll binge\nafter work.\nHang in there,\nasshole.","ja":"仕事の後で\nドカ食いする\nからもう少し\n耐えろクソが","zh-Hans":"下班就去\n暴吃一顿\n再忍忍吧\n你个混蛋","zh-Hant":"下班就去\n暴吃一頓\n再忍忍吧\n你個混蛋"},
    {"x":465,"y":187,"width":407,"size":25,"en":"That was wildly optimistic of me.","ja":"ずいぶん楽観的な考えだった","zh-Hans":"这想法也太乐观了","zh-Hant":"這想法也太樂觀了"},
    {"x":26,"y":497,"width":408,"size":25,"en":"It’ll just be my life.","ja":"それがそのまま俺の人生になるんだろう","zh-Hans":"那大概就成了我的人生","zh-Hant":"那大概就成了我的人生"},
    {"x":465,"y":496,"width":408,"size":25,"en":"Once I’m dead, the experience of being\nalive will be traumatic. I’ll worry about it then.","ja":"死んだら生きてたことがトラウマに\nなるだろうから、その時に悩もう","zh-Hans":"等我死了，活过这一遭就会成为心理阴影，\n到时候再烦恼吧","zh-Hant":"等我死了，活過這一遭就會成為心理陰影，\n到時候再來煩惱吧"}
  ]},
  "0321": {height:953.75,mask:"masks/0321.png",
    original:"살아야 하는 이유를 도저히 모르겠어 왜 살고 싶어? 이유는 뭐하게 맞아. 바로 그 의문이 살아야 하는 이유였던 거야. 그걸로 충분했던 거야. 이유는 여태껏 내 맘 속에 존재했던 거야!!! 그리하여 의문이 해소된 친구는 죽었다",
    lines:[
    {"x":27,"y":48,"width":410,"size":25,"en":"I just can’t see any reason to live.","ja":"どうして生きなきゃいけないのか、さっぱりだ","zh-Hans":"我实在想不通为什么要活着","zh-Hant":"我實在想不通為什麼要活著"},
    {"x":432,"y":96,"width":93,"size":23,"align":"end","en":"Why?","ja":"なんで","zh-Hans":"怎么","zh-Hant":"怎麼"},
    {"x":875,"y":50,"width":408,"size":25,"align":"end","en":"You wanna live? What do you need a reason for?","ja":"生きたいの？　理由なんか何に使うの","zh-Hans":"你想活？要理由干吗","zh-Hant":"你想活？要理由幹嘛"},
    {"x":467,"y":361,"width":406,"size":24,"en":"That’s it. That very question was my\nreason to live. That was all it took.","ja":"そうか。その疑問こそが生きる理由\nだったんだ。それだけでよかったんだ。","zh-Hans":"对了。这个疑问本身就是我活着的理由。\n有它就够了。","zh-Hant":"對了。這個疑問本身就是我活著的理由。\n有它就夠了。"},
    {"x":27,"y":676,"width":403,"size":33,"en":"The reason was in my heart\nall along!!!","ja":"理由はずっと僕の心の中に\nあったんだ！！！","zh-Hans":"原来理由一直都在\n我心里！！！","zh-Hant":"原來理由一直都在\n我心裡！！！"},
    {"x":466,"y":670,"width":410,"size":24,"en":"And so, his question answered, my friend died.","ja":"かくして疑問が解けた友は死んだ","zh-Hans":"于是，解开了疑惑的朋友死了","zh-Hant":"於是，解開疑惑的朋友死了"}
  ]},
  "0363": {height:1041.875,mask:"masks/0363.png",
    original:"케이크스퀘어에서 돈 뽑으려고 ATM을 찾아가는데 *케이크스퀘어: 종합동인행사 엄청 긴 줄이 있어서 제일 뒷 사람에게 물어봤다 저기 이거 ATM 줄인가요? 아마도요?",
    lines:[
    {"x":30,"y":88,"width":407,"size":25,"en":"I was looking for an ATM at Cake Square*\nto get some cash.","ja":"ケーキスクエア*でお金を下ろそうと\nATMを探してたら","zh-Hans":"我在 Cake Square* 想取点钱，\n正找着 ATM 呢","zh-Hant":"我在 Cake Square* 想領點錢，\n正在找 ATM"},
    {"x":437,"y":324,"width":196,"size":18,"align":"end","en":"*Cake Square is a\nfan convention.","ja":"*ケーキスクエアは\n総合同人イベント","zh-Hans":"*Cake Square 是\n综合同人展","zh-Hant":"*Cake Square 是\n綜合同人誌展售會"},
    {"x":466,"y":87,"width":407,"size":23,"en":"There was this huge line, so I asked\nthe person at the back.","ja":"ものすごい行列があったので、一番後ろの\n人に聞いてみた","zh-Hans":"看到有人排了老长的队，我就问了\n排在最后的人","zh-Hant":"看到有人排了好長的隊伍，我就問了\n排在最後面的人"},
    {"x":698,"y":149,"width":142,"size":20,"en":"Is this the line\nfor the ATM?","ja":"あの、これ\nATMの列ですか？","zh-Hans":"请问这是在\n排队取钱吗？","zh-Hant":"請問這是在\n排隊領錢嗎？"},
    {"x":811,"y":404,"width":125,"size":26,"align":"middle","en":"Probably?","ja":"たぶん？","zh-Hans":"大概吧？","zh-Hant":"應該吧？"}
  ]},
  "0390": {height:900,mask:"masks/0390.png",
    original:"강철멘탈의 소유자들은 세상이 불공평하다는 것을 이미 알고 있지 쿠. 쿡.. 때문에 환경을 탓하거나 자기연민에 빠져 시간을 낭비하지 않.는.다.구. 분노할 이유, 슬퍼할 이유 따위는 만들지 않아 이유없는 분노와 슬픔만 남는 것이다",
    lines:[
    {"x":28,"y":176,"width":408,"size":26,"en":"People with nerves of steel already know\nthe world’s unfair.\nHeh. Heh..","ja":"鋼のメンタルの持ち主は、世の中が\n不公平だってとっくに知ってるんだよ。\nクッ。ククッ‥","zh-Hans":"心理素质过硬的人早就知道，\n这个世界不公平。\n呵。呵呵……","zh-Hant":"心理素質夠硬的人早就知道，\n這個世界不公平。\n呵。呵呵……"},
    {"x":467,"y":176,"width":406,"size":25,"en":"So they don’t waste time blaming their\ncircumstances or feeling sorry for themselves.\nThey. Just. Don’t.","ja":"だから環境のせいにしたり、自己憐憫に\n浸ったりして時間を無駄にすることは\nな・い・ん・だ・よ。","zh-Hans":"所以他们不会浪费时间去埋怨环境，\n也不会自怨自艾。\n就。是。不。会。","zh-Hant":"所以他們不會浪費時間去埋怨環境，\n也不會自怨自艾。\n就。是。不。會。"},
    {"x":29,"y":486,"width":406,"size":25,"en":"They don’t give themselves reasons\nto be angry or sad.","ja":"怒る理由も悲しむ理由も\nわざわざ作らない","zh-Hans":"他们不给自己找生气的理由，\n也不找伤心的理由","zh-Hant":"他們不給自己找生氣的理由，\n也不找傷心的理由"},
    {"x":468,"y":486,"width":406,"size":25,"en":"All that’s left is anger and sadness\nfor no reason.","ja":"あとに残るのは理由のない怒りと\n悲しみだけだ","zh-Hans":"于是剩下的只有无缘无故的\n愤怒和悲伤","zh-Hant":"於是剩下的只有無緣無故的\n憤怒和悲傷"}
  ]},
  "0450": {height:736.25,mask:"masks/0450.png",
    original:"이름을 붙이는 순간 파괴되는 부분이 있다 이름 때문에 자라나지 못하는 부분도 전 원래 이렇게 생기지 않았습니다 편의상 이런 모습을 띠고 있지만 저에겐 저만 가진 다른 많은 면들이 있구요 지금은 다 괴사했습니다 끊임없이 변명해야 한다",
    lines:[
    {"x":26,"y":87,"width":411,"size":23,"en":"The instant you name something, part of it is lost.","ja":"名前をつけた瞬間に壊れる部分がある","zh-Hans":"有些部分，在被命名的瞬间就被毁了","zh-Hant":"有些部分，在被命名的瞬間就被毀了"},
    {"x":469,"y":89,"width":404,"size":23,"en":"Other parts never get to grow because of the name.","ja":"その名前のせいで育たない部分もある","zh-Hans":"还有些部分，因为这个名字再也长不出来","zh-Hant":"還有些部分，因為這個名字再也長不出來"},
    {"x":28,"y":396,"width":408,"size":23,"en":"I didn’t always look like this. I only take this\nshape for convenience. There are lots of other\nsides to me that are mine alone.","ja":"もともとこんな形じゃないんです。便宜上\nこういう姿をしていますが、私にしかない\n別の面もたくさんありまして","zh-Hans":"我本来不长这样。只是为了方便才用这副\n模样，其实我还有很多别的面，\n都是我独有的","zh-Hant":"我本來不長這樣。只是為了方便才用這副\n模樣，其實我還有很多別的面，\n都是我獨有的"},
    {"x":468,"y":398,"width":407,"size":24,"en":"They’ve all gone necrotic now.","ja":"今はもう全部壊死しました","zh-Hans":"现在都已经坏死了","zh-Hant":"現在都已經壞死了"},
    {"x":873,"y":651,"width":395,"size":23,"align":"end","en":"You have to keep explaining yourself.","ja":"絶えず弁解し続けなければならない","zh-Hans":"得不停地为自己辩解","zh-Hant":"得不停地為自己辯解"}
  ]},
  "0482": {height:900,mask:"masks/0482.png",
    original:"애착이론이란 뭔가요? 일반민중의 사회에 대한 불만을 각 가족 구성원 간의 분노로 치환시키는 지배기술 중 하나입니다. 사회 대신 부모를 미워하라? 우와 이건 마치 논스톱 민원행정 서비스처럼 편리하잖아? 해답은 ♥가족♥이다. 공익광고협의회",
    lines:[
    {"x":39,"y":188,"width":316,"size":27,"en":"What’s attachment theory?","ja":"愛着理論って何ですか？","zh-Hans":"什么是依恋理论？","zh-Hant":"什麼是依附理論？"},
    {"x":470,"y":186,"width":238,"size":22,"en":"It’s a way of ruling people\nby turning their frustration\nwith society into anger\ndirected at one another\nwithin each family.","ja":"民衆が社会に抱く不満を\nそれぞれの家庭内で\n家族同士の怒りに\nすり替える支配の手法の\n一つです。","zh-Hans":"这是一种统治手段，\n把普通民众对社会的\n不满，转化为各个\n家庭成员之间对彼此\n的愤怒。","zh-Hant":"這是一種統治手段，\n把一般民眾對社會的\n不滿，轉化為各個\n家庭成員之間對彼此\n的憤怒。"},
    {"x":26,"y":486,"width":408,"size":23,"en":"Hate my parents instead of society? Wow!\nIt’s as handy as a one-stop government\nservice desk!","ja":"社会じゃなくて親を恨めって？　わあ、\n行政手続きのワンストップ窓口みたいに\n便利だね！","zh-Hans":"把对社会的恨转到爸妈身上？哇，\n这简直跟一站式政务服务一样\n方便嘛！","zh-Hant":"把對社會的恨轉到爸媽身上？哇，\n這簡直跟一站式便民服務一樣\n方便耶！"},
    {"x":669,"y":584,"width":403,"size":28,"align":"middle","en":"♥Family♥ is the answer.","ja":"答えは♥家族♥だ。","zh-Hans":"答案就是♥家庭♥。","zh-Hant":"答案就是♥家庭♥。"},
    {"x":627,"y":628,"width":240,"size":18,"en":"Public Service Ad Council","ja":"公益広告協議会","zh-Hans":"公益广告协议会","zh-Hant":"公益廣告協議會"}
  ]},
  "0515": {height:952.5,mask:"masks/0515.png",
    original:"유용함은 인간을 억압한다. 문학은 쓸모있는 것이 아니기 때문에 인간을 억압하지 않으며 억압이 인간에게 얼마나 부정적으로 작용하는지 보여준다 끄덕 끄덕 이것이 바로 쓸모없는 문학이 쓸모있는 이유다. 죽어! 죽어! 죽어! 죽어!",
    lines:[
    {"x":26,"y":51,"width":408,"size":26,"en":"Usefulness oppresses us.","ja":"有用性は人間を抑圧する。","zh-Hans":"有用性压迫着人。","zh-Hant":"有用性壓迫著人。"},
    {"x":465,"y":50,"width":411,"size":24,"en":"Literature, being useless, does not oppress\nus. It shows us just how harmful oppression\nis to human beings.","ja":"文学は役に立たないからこそ人間を\n抑圧せず、抑圧が人間にどれほどの\n悪影響を及ぼすかを示してくれる","zh-Hans":"文学正因为无用，所以不会压迫人，\n还能让我们看到压迫会给人带来\n多么恶劣的影响","zh-Hant":"文學正因為無用，所以不會壓迫人，\n還能讓我們看到壓迫會給人帶來\n多麼惡劣的影響"},
    {"x":688,"y":168,"width":39,"size":18,"align":"middle","angle":5,"en":"nod\nnod","ja":"コク\nコク","zh-Hans":"点头\n点头","zh-Hant":"點頭\n點頭"},
    {"x":27,"y":356,"width":409,"size":22,"en":"That’s what makes useless literature\nuseful.","ja":"だからこそ、役に立たない文学が\n役に立つ。","zh-Hans":"这正是无用的文学之所以有用的\n原因。","zh-Hant":"這正是無用的文學之所以有用的\n原因。"},
    {"x":38,"y":675,"width":185,"size":26,"en":"Die! Die!","ja":"死ね！ 死ね！","zh-Hans":"去死！去死！","zh-Hant":"去死！去死！"},
    {"x":678,"y":672,"width":192,"size":27,"align":"middle","en":"Die! Die!","ja":"死ね！ 死ね！","zh-Hans":"去死！去死！","zh-Hant":"去死！去死！"}
  ]},
  "0543": {height:900,mask:"masks/0543.png",
    original:"내 만화를 곧이곧대로 받아들이지 않았으면 좋겠다 ㅋㅋ 팩ㅋ폭ㅋ 항상 부정적인 얘기만 하고 있지만 내가 진짜 하고 싶은 말은 세상이 이렇게 좆같아도 그럼에도 불구하고 희망을 잃지 말자는 것이다 힘들지만 힘내자! 아니면 죽든지",
    lines:[
    {"x":26,"y":178,"width":409,"size":26,"en":"I wish people wouldn’t take my comics\nso literally.","ja":"僕の漫画をあまり額面どおりに\n受け取らないでほしい","zh-Hans":"希望大家别把我的漫画\n全当真","zh-Hant":"希望大家別把我的漫畫\n全當真"},
    {"x":340,"y":269,"width":94,"size":21,"angle":3,"en":"lol\nFACTS lmao","ja":"草\n正論すぎｗ","zh-Hans":"哈哈\n太真实了笑死","zh-Hant":"哈哈\n太中肯了笑死"},
    {"x":464,"y":178,"width":411,"size":26,"en":"I know I’m always saying negative stuff,\nbut what I really want to say is","ja":"いつもネガティブなことばかり\n言ってるけど、本当に言いたいのは","zh-Hans":"虽然我成天都在说些消极的话，\n但我真正想说的是","zh-Hant":"雖然我整天都在說些消極的話，\n但我真正想說的是"},
    {"x":29,"y":486,"width":408,"size":26,"en":"even if the world is this fucking awful,\nlet’s not lose hope.","ja":"世の中がこんなにクソみたいでも、\nそれでも希望は捨てずにいようってことだ","zh-Hans":"就算这世界这么操蛋，\n咱们也别放弃希望","zh-Hant":"就算這世界這麼他媽的爛，\n我們也別放棄希望"},
    {"x":328,"y":593,"width":275,"size":24,"align":"end","en":"It’s tough, but hang in there!","ja":"つらいけど頑張ろう！","zh-Hans":"再难也要加油！","zh-Hant":"再難也要加油！"},
    {"x":465,"y":486,"width":215,"size":27,"en":"Or die, I guess.","ja":"嫌なら死ねば","zh-Hans":"要不就去死呗","zh-Hant":"不然就去死啊"}
  ]},
  "0556": {height:900,mask:"masks/0556.png",
    original:"만화가 그림의 나열인 것은, 기억은 연속성이 있는 파편이기 때문이고 네모 칸은 무작위적인 레이어의 중첩에서 드러나는 윤곽 외에는 버려지는 이미지의 폭력적인 선별, 곧 단편적인 이미지로 압축되어 전시되는 현대인의 일상을 상징합니다ㅎ",
    lines:[
    {"x":26,"y":172,"width":412,"size":24,"en":"Comics are a sequence of pictures because\nmemory is made up of fragments that form\na continuum.","ja":"漫画が絵の連なりなのは、記憶が\n連続性をもつ断片だからであり、","zh-Hans":"漫画之所以是一连串的图画，\n是因为记忆是有连续性的碎片，","zh-Hant":"漫畫之所以是一連串的圖畫，\n是因為記憶是有連續性的碎片，"},
    {"x":465,"y":173,"width":410,"size":23,"en":"The rectangular panel symbolizes the brutal\nselection that keeps only the outline","ja":"四角いコマは、無作為に重なり合う\nレイヤーから浮かび上がる輪郭","zh-Hans":"而方格象征着一种粗暴的筛选，\n只留下图层随机叠加时浮现的轮廓，","zh-Hant":"而方格象徵著一種粗暴的篩選，\n只留下圖層隨機疊加時浮現的輪廓，"},
    {"x":26,"y":484,"width":411,"size":23,"en":"that emerges from randomly overlapping\nlayers, discarding every other image.","ja":"以外のイメージをすべて切り捨てる\n暴力的な選別、","zh-Hans":"其余的图像一律丢弃，","zh-Hant":"其餘的圖像一律丟棄，"},
    {"x":464,"y":484,"width":411,"size":23,"en":"In other words, modern life, compressed into\nisolated images and put on display. Heh.","ja":"すなわち、断片的なイメージに圧縮され\n展示される現代人の日常を象徴します（笑）","zh-Hans":"也就是现代人的日常，被压缩成\n零碎的图像，展示出来。呵","zh-Hant":"也就是現代人的日常，被壓縮成\n零碎的圖像，展示出來。呵"}
  ]},
  "0561": {height:900,mask:"masks/0561.png",
    original:"어때? 약간 힘줘서 써봤는데 ㅎ 흠... 너 막 죽고 싶은 맘이 들고 그런 거야? 하핳 아니 아니 그건 내포작가라는 작품세계 내에 위치하면서 거리와 어조를 작품과 실제 나를 아니 씨발아 니가 뒤지고 싶냐고 이딴걸 쓰게",
    lines:[
    {"x":29,"y":186,"width":408,"size":26,"en":"Well? I put some effort into this one, heh.","ja":"どう？　ちょっと力入れて書いたんだ（笑）","zh-Hans":"怎么样？我还挺下功夫写的，嘿嘿","zh-Hant":"怎樣？這次我寫得滿用心的，嘿嘿"},
    {"x":254,"y":367,"width":184,"size":24,"en":"Hmm… Do you,\nlike, wanna die\nor something?","ja":"ふーん…お前って\n死にたいとか\n思ったりすんの？","zh-Hans":"嗯……你是有点\n想死什么的\n吗？","zh-Hant":"嗯……你是有點\n想死之類的\n嗎？"},
    {"x":465,"y":184,"width":410,"size":25,"en":"Haha, no, no, that’s the “implied author.”","ja":"ははっ、違う違う。「内包された作者」って","zh-Hans":"哈哈，不是不是，那叫“隐含作者”","zh-Hant":"哈哈，不是不是，那叫「隱含作者」"},
    {"x":466,"y":214,"width":408,"size":21,"en":"Within the work, the distance and tone between","ja":"作品世界の中に位置しつつ、距離と語調を","zh-Hans":"存在于作品的世界里，通过距离和语调把","zh-Hant":"存在於作品的世界裡，透過距離和語調把"},
    {"x":676,"y":315,"width":161,"size":20,"en":"the text and the real me—","ja":"作品と現実の僕を","zh-Hans":"作品和现实中的我——","zh-Hant":"作品和現實中的我——"},
    {"x":27,"y":493,"width":409,"size":26,"en":"No, fuckhead. I mean, you got a death wish,\nwriting this shit?","ja":"違えよクソが。こんなもん書くなんて\n殺されてえのかって","zh-Hans":"不是，我他妈问你写这种破玩意儿，\n是不是找死","zh-Hant":"不是，我他媽是問你寫這種狗屁，\n是不是找死"}
  ]},
  "0569": {height:678.90411,mask:"masks/0569.png",
    original:"칭찬은 고래도 춤추게 한다 야 너 이번 작업 좋더라 뭐? (평소 좋다고 하는 건 개좆구린 허접 좆밥들뿐인 안목 찔빱 좆구림탐지기 같은 새끼가 내 작업이 좋다고 했다?) 너 이번 작업 좋더라 => 너 좆구리다 ? 뒤졌씨발",
    lines:[
    {"x":881,"y":36,"width":844,"size":32,"align":"end","en":"Even a Whale Will Dance for Praise","ja":"褒めればクジラも踊り出す","zh-Hans":"夸几句，连鲸鱼都会跳舞","zh-Hant":"誇幾句，連鯨魚都會跳舞"},
    {"x":24,"y":83,"width":412,"size":27,"en":"Hey, I liked your new piece.","ja":"なあ、今回の作品よかったよ","zh-Hans":"哎，你这次的作品不错啊","zh-Hant":"欸，你這次的作品不錯耶"},
    {"x":435,"y":331,"width":120,"size":28,"align":"end","en":"What?","ja":"は？","zh-Hans":"啥？","zh-Hant":"蛤？"},
    {"x":466,"y":81,"width":407,"size":24,"en":"(This fucker only ever likes absolute dogshit\nby talentless hacks. A walking crap detector\nwith the taste of a fucking moron.\nAnd he liked my work?)","ja":"（いつもクソダサい雑魚どもの駄作しか\n褒めない、見る目ゼロのクソダサ探知機\nみたいなこいつが、俺の作品を\nいいって言った？）","zh-Hans":"（这傻逼平时夸的全是些烂得要死的\n废物点心，眼光差得他妈的活像个\n垃圾探测器，他居然说我的作品\n不错？）","zh-Hant":"（這傢伙平常喜歡的全是些爛到靠北的\n廢咖，眼光有夠鳥，根本他媽的\n爛貨探測器，竟然說我的作品\n不錯？）"},
    {"x":57,"y":403,"width":377,"size":32,"en":"I liked your new piece.\n=> You fucking suck.","ja":"今回の作品よかったよ\n⇒ お前クソダサい","zh-Hans":"你这次的作品不错啊\n⇒ 你他妈烂透了","zh-Hant":"你這次的作品不錯耶\n⇒ 你他媽爛透了"},
    {"x":665,"y":419,"width":385,"size":48,"align":"middle","weight":700,"en":"YOU’RE FUCKIN’ DEAD","ja":"ぶっ殺すクソが","zh-Hans":"你他妈死定了","zh-Hant":"你他媽死定了"}
  ]},
  "0576": {height:900,mask:"masks/0576.png",
    original:"내 새 작업 어때 그는 사실 작업으로써, 겉으로 힙한 예술가의 이면에 존재하는 존나구림을 드러내고자 한 것이었다 이성적 인간이라는 표면 아래에 있는 광기, 성과 폭력, 야만의 얼굴에 집중하고자 했던 바타이유의 초현실주의를 계승한 것이다",
    lines:[
    {"x":29,"y":175,"width":408,"size":26,"en":"What do you think of my new piece?","ja":"俺の新作どう？","zh-Hans":"我这新作怎么样","zh-Hant":"我這次的新作怎樣"},
    {"x":28,"y":484,"width":409,"size":24,"en":"His true intent in making this piece was to\nexpose the sheer fucking lameness lurking\nbeneath the artist’s hip exterior.","ja":"実は彼はこの作品を通じて、表向きは\nイケてるアーティストの裏に潜む\nクソダサさを暴こうとしていたのだ","zh-Hans":"其实他想通过这件作品，揭露艺术家\n表面很潮，骨子里却他妈土得掉渣\n这一事实","zh-Hant":"其實他是想透過這件作品，揭露藝術家\n表面很潮，骨子裡卻他媽俗到爆\n這件事"},
    {"x":466,"y":484,"width":410,"size":23,"en":"He was carrying on Bataille’s surrealism,\nwhich sought to bring into focus the madness,\nsex, violence and savagery beneath the\nveneer of human reason.","ja":"理性的な人間という表面の下に潜む\n狂気、性と暴力、野蛮の顔に目を向けた\nバタイユのシュルレアリスムを\n継承したのだ","zh-Hans":"他继承了巴塔耶的超现实主义，\n将目光投向人类理性表象下的疯狂、\n性与暴力，还有野蛮的面孔","zh-Hant":"他繼承了巴塔耶的超現實主義，\n將目光投向人類理性表象下的瘋狂、\n性與暴力，還有野蠻的面孔"}
  ]},
  "0624": {height:900,mask:"masks/0624.png",
    original:"저는 모든 기호와 그것들의 재현 능력을 믿습니다! 비록 언어란 결코 명료하지 못한 것이지만!! 바로 그 명료하지 못한 부분이 핵심이라고 믿습니다!! 상대의 반응이 그저 내 외침의 공허한 메아리일 뿐이 아니라는 것을 믿습니다!!!",
    lines:[
    {"x":27,"y":173,"width":408,"size":24,"en":"I believe in all signs and in their power\nto represent things!","ja":"私はあらゆる記号と、その再現の力を\n信じています！","zh-Hans":"我相信一切符号，\n相信它们再现事物的能力！","zh-Hant":"我相信一切符號，\n相信它們再現事物的能力！"},
    {"x":466,"y":173,"width":410,"size":24,"en":"Language can never be entirely clear!!\nBut I believe it’s precisely the unclear part\nthat matters most!!","ja":"言葉は決して明瞭にはなりえない！！\nでも、その明瞭でない部分こそが\n核心だと信じています！！","zh-Hans":"语言永远说不清楚！！\n但我相信，正是那说不清的部分\n才是关键！！","zh-Hant":"語言永遠說不清楚！！\n但我相信，正是那說不清的部分\n才是關鍵！！"},
    {"x":28,"y":484,"width":407,"size":24,"en":"I believe the response I get is more than\njust the hollow echo of my own cry!!!","ja":"相手の反応が、ただ僕の叫びが虚しく\nこだましただけのものではないと\n信じています！！！","zh-Hans":"我相信对方的回应不只是\n我自己呐喊的空洞回声！！！","zh-Hant":"我相信對方的回應不只是\n我自己吶喊的空洞回音！！！"}
  ]},
  "0628": {height:900,mask:"masks/0628.png",
    original:"자기 자리에서 조용히 빛나는 것들이 좋았던 건데 어느새 매일같이 광장에 뛰쳐나와 벌거벗은 채로 달려다닌다 아!!!!!! 아!!!!!!!!!!!!!!!!!!!!!! 하긴 옛날옛날엔 큰 돌에도 절을 했다잖아 인간도 특별함을 가질 수 있던 시절이 있었지",
    lines:[
    {"x":28,"y":180,"width":406,"size":25,"en":"I used to like things that quietly shone\nright where they were.","ja":"自分のいる場所で静かに光ってるものが\n好きだったはずなのに","zh-Hans":"我原本喜欢的是那些在自己的位置上\n静静发光的事物","zh-Hant":"我原本喜歡的是那些在自己的位置上\n靜靜發光的事物"},
    {"x":465,"y":178,"width":407,"size":23,"en":"Somehow I’ve ended up running out into the\nsquare every day and tearing around naked.","ja":"いつの間にか毎日広場に飛び出しては\n真っ裸で走り回ってる","zh-Hans":"不知不觉间，我每天都冲到广场上，\n光着身子到处跑","zh-Hant":"不知不覺間，我每天都衝到廣場上，\n光著身子到處跑"},
    {"x":577,"y":313,"width":67,"size":22,"en":"AH!!!!!!","ja":"あ!!!!!!","zh-Hans":"啊!!!!!!","zh-Hant":"啊!!!!!!"},
    {"x":799,"y":334,"width":94,"size":23,"align":"middle","en":"AH!!!!!!!!!\n!!!!!!!!!!!!!","ja":"あ!!!!!!!!!\n!!!!!!!!!!!!!","zh-Hans":"啊!!!!!!!!!\n!!!!!!!!!!!!!","zh-Hant":"啊!!!!!!!!!\n!!!!!!!!!!!!!"},
    {"x":27,"y":490,"width":410,"size":23,"en":"Well, they say people used to bow down\neven to big rocks.","ja":"まあ、大昔は大きな石にまで\n頭を下げてたっていうしな","zh-Hans":"也是，听说很久以前，人们连块大石头\n都要跪拜","zh-Hant":"也是，聽說很久以前，人們連塊大石頭\n都要跪拜"},
    {"x":466,"y":490,"width":409,"size":24,"en":"There was a time when even a human being\ncould be special.","ja":"人間だって特別でいられた時代が\nあったんだよな","zh-Hans":"也曾有那么一个时代，\n连人都能是特别的","zh-Hant":"也曾有那麼一個時代，\n連人都能是特別的"}
  ]},
  "0629": {height:900,mask:"masks/0629.png",
    original:"진정 미치면, 간절히 열망하면 될 줄로 믿습니다. 예술! 내가 하는 건 현실도피가 아니다 예술이다 내가 하는 건 현실도피가 아니다 예술이다 내가 하는 건 현실도피가 아니다 예술이다",
    lines:[
    {"x":29,"y":180,"width":407,"size":24,"en":"I believe I can do it if I’m crazy enough,\nif I want it badly enough. ART!","ja":"本気で狂えば、心から望めば、\nきっとできると信じてます。芸術！","zh-Hans":"我相信，只要真的为它痴狂，\n真心渴望，就能成。艺术！","zh-Hant":"我相信，只要真的為它痴狂，\n真心渴望，就能成。藝術！"},
    {"x":464,"y":178,"width":413,"size":23,"en":"I’m not escaping reality I’m making art\nI’m not escaping reality I’m making art\nI’m not escaping reality I’m making art","ja":"僕がやってるのは現実逃避じゃない芸術だ\n僕がやってるのは現実逃避じゃない芸術だ\n僕がやってるのは現実逃避じゃない芸術だ","zh-Hans":"我做的不是逃避现实是艺术\n我做的不是逃避现实是艺术\n我做的不是逃避现实是艺术","zh-Hant":"我做的不是逃避現實是藝術\n我做的不是逃避現實是藝術\n我做的不是逃避現實是藝術"}
  ]},
  "0633": {height:900,mask:"masks/0633.png",
    original:"남에게 폐 끼치는 것만 아니면 재능 없어도 하고 싶은 거 하는 건 좋은 취미 아닌가요? 네 맞습니다! 아주 좋은 취미죠~! 질문자분의 취미는 뭔가요? 글쓰기입니다 직접 쓴 글을 다른 사람에게 보여준 적 있나요? 네 탕",
    lines:[
    {"x":28,"y":179,"width":408,"size":23,"en":"Even if you’ve got no talent, isn’t doing\nwhat you like a good hobby as long as\nyou don’t bother anyone?","ja":"人に迷惑さえかけなければ、才能がなくても\n好きなことをするのって、いい趣味だと\n思いませんか？","zh-Hans":"只要不给别人添麻烦，就算没天赋，\n做自己喜欢的事不也是个挺好的\n爱好吗？","zh-Hant":"只要不給別人添麻煩，就算沒天分，\n做自己喜歡的事不也是個很好的\n興趣嗎？"},
    {"x":467,"y":179,"width":408,"size":24,"en":"Absolutely! A wonderful hobby~!\nWhat’s yours?","ja":"その通り！　とってもいい趣味ですね～！\nあなたの趣味は？","zh-Hans":"没错！非常好的爱好～！\n那你的爱好是什么呢？","zh-Hant":"沒錯！很棒的興趣～！\n那你的興趣是什麼呢？"},
    {"x":471,"y":434,"width":208,"size":25,"en":"Writing.","ja":"文章を書くことです","zh-Hans":"写作","zh-Hant":"寫作"},
    {"x":28,"y":488,"width":405,"size":23,"en":"Ever shown anyone anything you’ve\nwritten?","ja":"自分で書いたものを人に見せたことは\nありますか？","zh-Hans":"你把自己写的东西给别人看过吗？","zh-Hant":"你有把自己寫的東西給別人看過嗎？"},
    {"x":710,"y":501,"width":75,"size":25,"align":"end","en":"Yes.","ja":"はい","zh-Hans":"有","zh-Hant":"有"},
    {"x":795,"y":551,"width":154,"size":72,"align":"middle","weight":900,"en":"BANG","ja":"バン","zh-Hans":"砰","zh-Hant":"砰"}
  ]},
  "0693": {height:724.375,mask:"masks/0693.png",
    original:"나 자존감이 너무 낮은 거 같아 아무것도 할 수가 없어... 아냐 너 자존감 진짜 엄청 높아 내가 너였으면 지금까지 자살 오십 번은 하고 오십 번 다 죽었어 쟤는 왜 살지? 이 생각 99784646464번 한다니까 꺄- 부끄럿~!",
    lines:[
    {"x":30,"y":92,"width":406,"size":27,"en":"I think my self-esteem’s too low.\nI can’t do anything…","ja":"私、自己肯定感が低すぎるみたい。\n何もできないよ…","zh-Hans":"我觉得我的自尊心太低了，\n什么都干不了……","zh-Hant":"我覺得我的自我評價太低了，\n什麼都做不了……"},
    {"x":468,"y":94,"width":407,"size":26,"en":"Nah, your self-esteem’s through the roof.","ja":"いや、お前の自己肯定感はめちゃくちゃ高いよ","zh-Hans":"哪有，你自尊心高得离谱","zh-Hant":"哪有，你的自我評價高得不得了"},
    {"x":31,"y":404,"width":404,"size":25,"en":"If I were you I’d have killed myself fifty\ntimes by now and died all fifty times.","ja":"私がお前だったら今までに五十回は\n自殺して、五十回とも死んでるよ","zh-Hans":"我要是你，早就自杀五十次了，\n五十次全死了","zh-Hant":"我要是你，早就自殺五十次了，\n五十次全死了"},
    {"x":436,"y":615,"width":367,"size":25,"align":"end","en":"“Why’s that one still alive?”\nI’ve thought that 99784646464 times.","ja":"「あいつなんで生きてんだろ」って\n99784646464回は思ってるんだから","zh-Hans":"“这家伙怎么还活着？”\n我都想过99784646464次了","zh-Hant":"「這傢伙怎麼還活著？」\n我都想過99784646464次了"},
    {"x":844,"y":417,"width":345,"size":39,"align":"end","en":"Eek! I’m blushing~!","ja":"きゃー照れちゃう～！","zh-Hans":"呀～人家都害羞了～！","zh-Hant":"呀～人家都害羞了～！"}
  ]},
  "0706": {height:900,mask:"masks/0706.png",
    original:"악!!!ㅋㄱㅋㄱㄱㅋㄱㄱㄱㅋㅋㄱㅋㄱㄱㅋㄱㄱㄱㅋㅋ ㅋㅋ 아이고야.. (너희들은 내가 보여주는 밝고 쾌활한 겉모습만 알고 그 뒤에 숨은 어둡고 음침하고 상처받은 본모습은 절대 알 수 없겠지...) (사람들은 알까 알고 싶지도 않아 시발아",
    lines:[
    {"x":30,"y":188,"width":404,"size":30,"en":"ACK!!! HAHAHAHAHAHA\nAHAHAHAHAHAHAHA","ja":"ぎゃっ！！！あはははははは\nはははははははははは","zh-Hans":"啊！！！哈哈哈哈哈哈哈哈哈\n哈哈哈哈哈哈哈哈哈哈","zh-Hant":"啊！！！哈哈哈哈哈哈哈哈哈\n哈哈哈哈哈哈哈哈哈哈"},
    {"x":473,"y":191,"width":384,"size":30,"en":"Haha, oh man..","ja":"ははっ、あーあ‥","zh-Hans":"哈哈，哎哟……","zh-Hant":"哈哈，哎唷……"},
    {"x":27,"y":495,"width":407,"size":25,"en":"(All you guys know is the bright, cheerful\nside I show you. You’ll never know the real\nme hidden behind it, dark and gloomy\nand hurt…)","ja":"（みんなは僕が見せてる明るく陽気な\n上辺しか知らない。その裏に隠れた、\n暗くて陰気で傷ついた本当の僕なんて\n絶対にわからないんだろうな…）","zh-Hans":"（你们只知道我表现出来的阳光开朗的\n一面，永远不会知道藏在后面那个\n阴暗、阴沉、受过伤的\n真正的我吧……）","zh-Hant":"（你們只知道我表現出來的陽光開朗的\n一面，永遠不會知道藏在背後那個\n陰暗、陰沉、受過傷的\n真正的我吧……）"},
    {"x":464,"y":494,"width":185,"size":23,"en":"(Do people know…","ja":"（みんな知ってるかな","zh-Hans":"（大家知道吗","zh-Hant":"（大家知道嗎"},
    {"x":779,"y":503,"width":192,"size":26,"align":"middle","en":"I don’t even wanna\nknow, asshole.","ja":"知りたくもねえよ\nクソが","zh-Hans":"老子压根儿就\n不想知道，傻逼","zh-Hant":"我他媽根本就\n不想知道啦，白痴"}
  ]},
  "0712": {height:900,mask:"masks/0712.png",
    original:"와 나 존나 개좆밥 다 됐네 시발 야 그래도 나보다 훨씬 나은데 시발 존나 당연한 말로 위로하지 마 뒤지기 싫으면 지금 마치 내가 너보다 잘하는 게 무슨 대단한 일인 것처럼 얘기하고 있어 씨발아 좆밥의 위로는 필요없으니 꺼져줄래?",
    lines:[
    {"x":26,"y":187,"width":410,"size":26,"en":"Wow. I’ve turned into a total fucking loser.","ja":"うわ、俺もうクソ雑魚じゃん。クソッ","zh-Hans":"操，我他妈都成菜鸡了","zh-Hant":"幹，我他媽變得有夠廢"},
    {"x":466,"y":190,"width":408,"size":25,"en":"Hey, you’re still way better than me.","ja":"でもさ、俺よりずっと上手いじゃん","zh-Hans":"哎，你还是比我强多了啊","zh-Hant":"欸，你還是比我強多了啊"},
    {"x":26,"y":498,"width":410,"size":25,"en":"Don’t try to cheer me up by stating the\nfucking obvious unless you wanna die.","ja":"クソ当たり前のことで慰めんなよ。\n死にたくなきゃな","zh-Hans":"不想死就别他妈拿这种\n废话安慰我","zh-Hant":"不想死就別他媽拿這種\n廢話安慰我"},
    {"x":466,"y":498,"width":405,"size":25,"en":"You make it sound like being better than\nyou is some big fucking achievement,\nasshole.","ja":"お前より俺のほうが上手いのが\nさもすごいことみたいに\n言いやがってクソが","zh-Hans":"你他妈说得好像比你强\n是什么了不起的事似的，\n傻逼","zh-Hant":"你他媽講得好像比你強\n是什麼了不起的事一樣，\n白痴"},
    {"x":466,"y":713,"width":174,"size":23,"en":"Spare me the pep talk,\nloser. Now fuck off.","ja":"雑魚の慰めはいいよ\n消えてくれる？","zh-Hans":"我不需要菜鸡安慰，\n你能滚吗？","zh-Hant":"我不需要廢咖安慰，\n可以滾嗎？"}
  ]},
  "1095": {height:900,mask:"masks/1095.png",
    original:"뭔가가 침식해들어간다기보단 나를 설득할 변명거리가 떨어진 거 같은데 변명하기 싫다거나 그래서 하지 않는다거나 콩 가끔 도대체 저 사람의 변명은 뭘까 싶으니까 스스로에게 더 이상 할 말이 없으면 안 되나",
    lines:[
    {"x":26,"y":177,"width":410,"size":23,"en":"It’s less that something’s eating away at me\nand more that I’m out of excuses I can believe.","ja":"何かに蝕まれてるっていうよりは、自分を\n納得させる言い訳が尽きた気がする","zh-Hans":"与其说是有什么在侵蚀我，不如说是\n我好像找不到能说服自己的借口了","zh-Hant":"與其說是有什麼在侵蝕我，不如說是\n我好像找不到能說服自己的藉口了"},
    {"x":465,"y":179,"width":411,"size":24,"en":"It’s not that I hate making excuses\nand so I’ve stopped, or anything.","ja":"言い訳をしたくないとか、\nだからしないとか","zh-Hans":"也不是不想找借口，\n所以就不找了之类的","zh-Hant":"也不是不想找藉口，\n所以就不找了之類的"},
    {"x":816,"y":254,"width":56,"size":20,"en":"bonk","ja":"コツ","zh-Hans":"咚","zh-Hant":"叩"},
    {"x":27,"y":488,"width":407,"size":24,"en":"Sometimes I do wonder what on earth\nthat person’s excuse is.","ja":"だって時々、あの人の言い訳はいったい\n何なんだろうって思うから","zh-Hans":"因为有时候我会想，\n那个人给自己找的借口到底是什么","zh-Hant":"因為有時候我會想，\n那個人給自己找的藉口到底是什麼"},
    {"x":469,"y":489,"width":401,"size":23,"en":"Is it so bad to have nothing left to say\nto myself?","ja":"もう自分に言うことが何もないんじゃ\nだめなのかな","zh-Hans":"我就不能对自己再也无话可说了吗","zh-Hant":"我就不能對自己再也無話可說了嗎"}
  ]},
  "1098": {height:900,mask:"masks/1098.png",
    original:"나를 갉아먹는 관계를 지속하려는 의미 없는 짓은 그만해야지 <거울> 나를 사랑해주는 사람에게나 잘하자! 그러나 그런 사람이 쫌이라도 있었으면 애초에 내가 그런 소모적 관계유지를 위한 노력을 안 했겠지 이씨발롬아!!!",
    lines:[
    {"x":25,"y":175,"width":412,"size":24,"en":"I’m done wasting my time trying to hold on\nto relationships that eat away at me.","ja":"自分をすり減らす関係を続けようなんて\n無意味なことはもうやめよう","zh-Hans":"算了，别再费劲维持消耗自己的关系了，\n一点意义都没有","zh-Hant":"算了，別再費力維持消耗自己的關係了，\n一點意義都沒有"},
    {"x":381,"y":232,"width":102,"size":20,"align":"end","en":"<Mirror>","ja":"〈鏡〉","zh-Hans":"〈镜子〉","zh-Hant":"〈鏡子〉"},
    {"x":464,"y":176,"width":410,"size":24,"en":"I’ll be good to the people who love me!","ja":"自分を愛してくれる人を大事にしよう！","zh-Hans":"还是对爱我的人好点吧！","zh-Hant":"還是對愛我的人好一點吧！"},
    {"x":24,"y":485,"width":414,"size":23,"en":"But if I’d had even one person like that,\nI wouldn’t have tried so hard to keep those\ndraining relationships going in the first place.","ja":"でもそんな人が少しでもいたら、そもそも\nあんな消耗する関係を維持しようと\n頑張ったりしなかったよな","zh-Hans":"可哪怕有一个这样的人，\n我一开始就不会那么拼命去维持\n那些消耗自己的关系了吧","zh-Hant":"可是哪怕有一個這樣的人，\n我一開始就不會那麼拚命去維持\n那些消耗自己的關係了吧"},
    {"x":751,"y":493,"width":236,"size":32,"align":"middle","en":"YOU FUCKER!!!","ja":"このクソ野郎！！！","zh-Hans":"你他妈的！！！","zh-Hant":"你他媽的！！！"}
  ]},
  "1134": {height:900,mask:"masks/1134.png",
    original:"경계가 불안정할수록 체액을 삐질삐질 흘려 누가 “세계를 정확하게 보지 못하는 존재가 모든 것을 ‘운동 상태’에 있는 것으로 파악하는 존재보다 생존에 더 유리하다”라고 했듯이 생존한 나에겐 내가 남긴 굳은 흔적만 나니깐",
    lines:[
    {"x":27,"y":175,"width":409,"size":25,"en":"The less stable my boundaries are,","ja":"境界が不安定になればなるほど","zh-Hans":"边界越不稳定，","zh-Hant":"邊界越不穩定，"},
    {"x":466,"y":175,"width":267,"size":25,"en":"the more body fluid I leak.","ja":"体液がじわじわとにじみ出る","zh-Hans":"体液就越是一点点往外渗","zh-Hant":"體液就越是一點一點往外滲"},
    {"x":27,"y":487,"width":409,"size":23,"en":"As someone once said, “A being that sees\nthe world inaccurately has a better chance\nof survival than one that perceives everything\nas being ‘in motion.’”","ja":"誰かが「世界を正確に見られない存在の\nほうが、すべてを『運動状態』にあると\n捉える存在よりも生存に有利だ」と\n言っていたように","zh-Hans":"就像有人说过的，“看不清世界真貌的\n存在，比把一切都看作处于‘运动状态’\n的存在更容易生存下来。”","zh-Hant":"就像有人說過的，「無法準確看待世界的\n存在，比把一切都視為處於『運動狀態』\n的存在更容易生存下來。」"},
    {"x":465,"y":486,"width":410,"size":24,"en":"Because to me, the survivor, I’m nothing but\nthe hardened traces I’ve left behind.","ja":"生き残った私にとっては、私が残して\n固まった痕跡だけが私なんだから","zh-Hans":"因为对活下来的我而言，只有我留下的\n那些凝固的痕迹才是我","zh-Hant":"因為對活下來的我而言，只有我留下的\n那些凝固的痕跡才是我"}
  ]},
  "1165": {height:900,mask:"masks/1165.png",
    original:"뇌 속 자아의 둥지 안에는 뻐꾸기 새끼가 한 마리 있는데요 불쌍이 '불쌍한 나'는 아주아주 위험한 기생자아입니다 자신이 조금이라도 불쌍하게 느껴진다면 그 즉시 스스로를 패세요 대처법은 오직 그것뿐입니다",
    lines:[
    {"x":30,"y":189,"width":405,"size":25,"en":"There’s a cuckoo chick in the nest of selves\ninside your brain.","ja":"脳の中にある自我の巣には、カッコウの\nひなが一羽いるんです","zh-Hans":"在你脑子里那个装着各种自我的巢里，\n有一只小杜鹃","zh-Hant":"在你腦中那個住著各種自我的巢裡，\n有一隻小杜鵑"},
    {"x":466,"y":189,"width":404,"size":26,"en":"Poor Little Me","ja":"かわいそちゃん","zh-Hans":"小可怜","zh-Hant":"小可憐"},
    {"x":30,"y":502,"width":403,"size":25,"en":"“Poor Me” is a very, very dangerous\nparasitic self.","ja":"「かわいそうな私」はとてもとても\n危険な寄生自我です","zh-Hans":"“可怜的我”是一个非常非常危险的\n寄生型自我","zh-Hant":"「可憐的我」是一個非常非常危險的\n寄生型自我"},
    {"x":466,"y":502,"width":410,"size":25,"en":"If you feel even a little sorry for yourself,\nbeat yourself up immediately. It’s the only\nway to deal with it.","ja":"少しでも自分がかわいそうだと思ったら、\nすぐさま自分をぶん殴ってください。\n対処法はそれしかありません","zh-Hans":"只要觉得自己有那么一点点可怜，\n就请立刻揍自己一顿。\n这是唯一的应对办法","zh-Hant":"只要覺得自己有那麼一點點可憐，\n就請立刻揍自己一頓。\n這是唯一的應對方法"}
  ]},
  "1228": {height:900,mask:"masks/1228.png",
    original:"종심소욕불유구(從心所欲不踰矩) 아비투스를 통한 주입이 극에 달하여 지배구조와 혼연일체가 되어 구조 그 자체가 되어버린 괴물 그가 하는 모든 행동이 계급 재생산이다",
    lines:[
    {"x":26,"y":186,"width":409,"size":23,"en":"Follow your heart without overstepping the bounds.","ja":"心の欲する所に従えども矩を踰えず","zh-Hans":"从心所欲，不逾矩","zh-Hant":"從心所欲，不踰矩"},
    {"x":466,"y":188,"width":409,"size":24,"en":"When conditioning through habitus reaches its peak,","ja":"ハビトゥスによる刷り込みが極に達し","zh-Hans":"当通过惯习进行的灌输达到极致，","zh-Hant":"當透過慣習進行的灌輸達到極致，"},
    {"x":27,"y":496,"width":412,"size":23,"en":"a monster emerges, so completely at one with\nthe structure of domination that he’s become\nthe structure itself.","ja":"支配構造と渾然一体となり、\n構造そのものになってしまった怪物","zh-Hans":"一个怪物与统治结构融为一体，\n成了结构本身","zh-Hant":"一個怪物與支配結構融為一體，\n成了結構本身"},
    {"x":466,"y":498,"width":409,"size":24,"en":"Everything he does reproduces the class system.","ja":"彼のすべての行動が階級の再生産だ","zh-Hans":"他的一举一动都是阶级再生产","zh-Hant":"他的一舉一動都是階級再生產"}
  ]},
  "1234": {height:900,mask:"masks/1234.png",
    original:"인간이 신 없이 종교적일 수 있는 방법 사랑 사랑 토정비결, 사주팔자, 별자리 운세 시크릿, 해빙 같은 책 읽기 그리고 마지막으로 긍정적으로 생각하기♧",
    lines:[
    {"x":27,"y":179,"width":406,"size":24,"en":"How to be religious without a god","ja":"神なしで人が宗教的になれる方法","zh-Hans":"人如何能不信神却有宗教般的虔诚","zh-Hant":"人如何能不信神卻有宗教般的虔誠"},
    {"x":468,"y":180,"width":401,"size":26,"en":"Love","ja":"愛","zh-Hans":"爱","zh-Hant":"愛"},
    {"x":683,"y":312,"width":154,"size":75,"align":"middle","en":"Love","ja":"愛","zh-Hans":"爱","zh-Hant":"愛"},
    {"x":27,"y":492,"width":407,"size":24,"en":"Tojeong’s Almanac, Four Pillars, horoscopes","ja":"土亭秘訣、四柱推命、星占い","zh-Hans":"土亭秘诀、四柱八字、星座运势","zh-Hant":"土亭祕訣、四柱八字、星座運勢"},
    {"x":466,"y":491,"width":298,"size":23,"en":"Read The Secret, The Having, etc.","ja":"『ザ・シークレット』や\n『ザ・ハビング』などを読む","zh-Hans":"读《秘密》《拥有》等书","zh-Hant":"讀《秘密》《擁有》等書"},
    {"x":877,"y":748,"width":414,"size":22,"align":"end","en":"And last of all, think positive ♧","ja":"そして最後に、ポジティブに考えること♧","zh-Hans":"最后，积极思考♧","zh-Hant":"最後，正向思考♧"}
  ]},
  "1250": {height:900,mask:"masks/1250.png",
    original:"만남이 깊어지면 사랑과 그리움이 생긴다 사랑과 그리움에는 고통이 따르는 법 사랑으로부터 근심걱정이 생기는 줄 알고 회피애착유형처럼 혼자서 가라 <숫따니빠타(Sutta-nipata)> ‘회피애착유형의 경'",
    lines:[
    {"x":34,"y":178,"width":401,"size":23,"en":"As bonds deepen, love and longing arise.","ja":"交わりが深まれば、愛と恋慕が生まれる","zh-Hans":"交往渐深，便生爱恋与思念","zh-Hant":"交往漸深，便生愛戀與思念"},
    {"x":463,"y":180,"width":404,"size":24,"en":"With love and longing comes suffering.","ja":"愛と恋慕には苦しみが伴うもの","zh-Hans":"爱恋与思念，必有痛苦相随","zh-Hant":"愛戀與思念，必有痛苦相隨"},
    {"x":33,"y":484,"width":401,"size":24,"en":"Knowing that worry springs from love,","ja":"愛より憂いが生ずると知り","zh-Hans":"既知忧虑由爱而生，","zh-Hant":"既知憂慮由愛而生，"},
    {"x":464,"y":481,"width":401,"size":23,"en":"walk alone like someone with an avoidant\nattachment style.","ja":"回避型愛着スタイルの人のように\nひとり歩め","zh-Hans":"就像回避型依恋者那样，独自前行吧","zh-Hant":"就像逃避型依附者那樣，獨自前行吧"},
    {"x":875,"y":775,"width":844,"size":25,"align":"end","en":"Sutta-nipata, “The Discourse on Avoidant Attachment”","ja":"『スッタニパータ（Sutta-nipata）』「回避型愛着の経」","zh-Hans":"《经集》（Sutta-nipata）〈回避型依恋经〉","zh-Hant":"《經集》（Sutta-nipata）〈逃避型依附經〉"}
  ]},
  "1262": {height:900,mask:"masks/1262.png",
    original:"옛날 사람들의 무지로 벌어졌던 황당 해프닝 1위 신분제 폐지 돈 때문에 다른 인생을 사는 건 당연한 세상의 이치라고 생각하는데 신분 때문에 다른 인생 사는 건 당연하게 생각 못 해서 괜히 사람들 죽임ㅋㅋ 노비제도 지구는 돈다",
    lines:[
    {"x":35,"y":185,"width":402,"size":23,"en":"History’s #1 absurd blunder born of ignorance:\nabolishing hereditary status.","ja":"昔の人の無知が招いた珍事件第１位\n身分制度の廃止","zh-Hans":"古人因无知闹出的荒唐事第一名\n废除等级制度","zh-Hant":"古人因無知鬧出的荒唐事第一名\n廢除身分制度"},
    {"x":465,"y":187,"width":402,"size":24,"en":"They took it for granted that people lived\ndifferent lives because of money,","ja":"金のせいで人生が違うのは世の中の\n当然の摂理だと思ってるのに","zh-Hans":"他们觉得因为钱多钱少而过着不同的\n人生，是天经地义的事，","zh-Hant":"他們覺得因為錢多錢少而過著不同的\n人生，是天經地義的事，"},
    {"x":35,"y":489,"width":401,"size":23,"en":"but couldn’t accept the same thing about birth,\nso they went and killed people for nothing.\nlol","ja":"身分のせいで人生が違うのは当たり前と\n思えなくて、無駄に人を殺したんだってｗ","zh-Hans":"却不觉得出身不同就该过不同的人生，\n结果白白杀了人哈哈","zh-Hant":"卻不覺得出身不同就該過不同的人生，\n結果白白殺了人哈哈"},
    {"x":253,"y":600,"width":39,"size":15,"align":"middle","angle":-20,"weight":700,"en":"SLAVE","ja":"奴\n婢","zh-Hans":"奴\n婢","zh-Hant":"奴\n婢"},
    {"x":266,"y":674,"width":44,"size":15,"align":"middle","angle":6,"weight":700,"en":"SYSTEM","ja":"制\n度","zh-Hans":"制\n度","zh-Hant":"制\n度"},
    {"x":465,"y":488,"width":401,"size":26,"en":"The Earth moves.","ja":"地球は回っている","zh-Hans":"地球在转","zh-Hant":"地球在轉"}
  ]},
  "1267": {height:900,mask:"masks/1267.png",
    original:"그거 알아? 정상인들은 죽고 싶다는 생각을 하지 않는대 헐~ 정상인들은 죽고 싶다는 생각을 하지 않는다고? 너 진짜 존나 쌉빻았구나 사람을 정상과 비정상으로 나누다니 사람은 죽고 싶다고 생각해도 돼! 보건복지부 MINISTRY OF HEALTH & WELFARE",
    lines:[
    {"x":35,"y":194,"width":402,"size":24,"en":"Did you know? Apparently normal people\nnever think “I want to die.”","ja":"知ってる？　普通の人って死にたいとか\n思わないんだって","zh-Hans":"你知道吗？听说正常人\n不会有想死的念头","zh-Hant":"你知道嗎？聽說正常人\n不會有想死的念頭"},
    {"x":465,"y":194,"width":402,"size":24,"en":"Whoa~ Normal people never think\n“I want to die”?","ja":"え～、普通の人って死にたいとか\n思わないの？","zh-Hans":"哇～正常人不会有\n想死的念头？","zh-Hant":"哇～正常人不會有\n想死的念頭？"},
    {"x":35,"y":499,"width":401,"size":23,"en":"You’re so fucking messed up, sorting people\ninto normal and abnormal like that.","ja":"お前、考え方がクソほど腐ってんな。\n人を普通と異常に分けるなんて","zh-Hans":"你这人思想真他妈烂透了，居然把人\n分成正常和不正常","zh-Hant":"你這觀念真的他媽爛透了，居然把人\n分成正常跟不正常"},
    {"x":867,"y":501,"width":397,"size":25,"align":"end","en":"People are allowed to think “I want to die”!","ja":"死にたいって思ったっていいんだよ！","zh-Hans":"人可以有想死的念头！","zh-Hant":"人可以有想死的念頭！"},
    {"x":786,"y":807,"width":172,"size":19,"align":"middle","weight":700,"en":"Ministry of Health & Welfare","ja":"保健福祉部","zh-Hans":"保健福祉部","zh-Hant":"保健福祉部"}
  ]},
  "1273": {height:900,mask:"masks/1273.png",
    original:"어릴 때는 거미줄을 보며 언제 헐릴지도 모르는 곳에 살아서 안쓰럽다고 생각했다 잠깐의 정적 위에 얇게 내려앉은 먼지 같은 나약한 삶을 하지만 그걸 보면서 하나님은 꼴값 떤다고 생각했겠지 니나 거미나 이개씨빨로미",
    lines:[
    {"x":35,"y":193,"width":401,"size":24,"en":"As a kid, I’d see a spiderweb and pity the\nspider for living in a home that could be\ntorn down at any moment.","ja":"子供の頃、クモの巣を見ると、いつ壊されるか\nわからない所に住んでてかわいそうだと\n思ってた","zh-Hans":"小时候看到蜘蛛网，总觉得蜘蛛真可怜，\n住的地方随时可能被拆掉","zh-Hant":"小時候看到蜘蛛網，總覺得蜘蛛好可憐，\n住的地方隨時可能被拆掉"},
    {"x":465,"y":192,"width":401,"size":24,"en":"Such a fragile life, like a thin film of dust\nsettled on a moment of stillness.","ja":"ほんのひとときの静寂にうっすらと\n積もったほこりのような、か弱い命を","zh-Hans":"那样脆弱的生命，像一瞬寂静之上\n轻轻落下的薄尘","zh-Hant":"那樣脆弱的生命，像一瞬寂靜之上\n輕輕落下的薄塵"},
    {"x":35,"y":497,"width":401,"size":24,"en":"But God must’ve looked down at me\nand thought, “Get a load of this guy.”","ja":"でもそれを見た神様は、何様のつもりだって\n思っただろうな","zh-Hans":"可上帝看着我，大概在想：\n“瞧你那德行。”","zh-Hant":"可是上帝看著我，大概在想：\n「瞧你那副德性。」"},
    {"x":441,"y":552,"width":59,"size":18,"align":"end","en":"Same\ngoes\nfor you.","ja":"お前も\nクモも\n一緒だ","zh-Hans":"你跟\n蜘蛛都\n一样","zh-Hant":"你跟\n蜘蛛都\n一樣"},
    {"x":465,"y":494,"width":398,"size":26,"en":"You muthafucker.","ja":"こんのクソやろうが","zh-Hans":"你个狗日的","zh-Hant":"你這個死混帳"}
  ]},
  "1414": {height:900,mask:"masks/1414.png",
    original:"왜 사는지 모르겠음 그럴 때 사는 게 진짜 사는 거지 삶의 목적이 느껴진다면 그거는 가짜 심지어 그 외의 것들은 수단으로 생각하고 있는 굉장히 위험한 상태라고 할 수 있다 이러저러하니까 살아야지... 케... 케. 케.. 케...",
    lines:[
    {"x":33,"y":190,"width":403,"size":26,"en":"Dunno what I’m living for.","ja":"何のために生きてるのかわからん","zh-Hans":"不知道自己为什么活着","zh-Hant":"不知道自己為什麼活著"},
    {"x":465,"y":189,"width":400,"size":25,"en":"That’s when you’re really living.","ja":"そういう時こそ本当に生きてるんだよ","zh-Hans":"这时候才算真的活着","zh-Hant":"這時候才算真的活著"},
    {"x":33,"y":494,"width":405,"size":24,"en":"If you feel a sense of purpose in life, it’s fake.","ja":"生きる目的を感じたら、それは偽物","zh-Hans":"要是觉得人生有目标，那就是假的","zh-Hant":"要是覺得人生有目標，那就是假的"},
    {"x":464,"y":492,"width":403,"size":23,"en":"In fact, you’re in a very dangerous state.\nYou see everything else as a mere means\nto that end.","ja":"それどころか、他のすべてを手段としか\n考えていない、極めて危険な状態だと\n言える","zh-Hans":"甚至可以说，你把除此之外的一切都当成了\n手段，处在极其危险的\n状态中","zh-Hant":"甚至可以說，你把除此之外的一切都當成了\n手段，處於極度危險的\n狀態中"},
    {"x":863,"y":574,"width":171,"size":22,"align":"end","en":"I’ve got this and that\nto live for…","ja":"あれがこうだから\n生きなきゃ…","zh-Hans":"因为这样那样，\n得活下去……","zh-Hant":"因為這樣那樣，\n得活下去……"},
    {"x":862,"y":639,"width":106,"size":22,"align":"end","en":"Keh… Keh.\nKeh.. Keh…","ja":"ケッ… ケッ。\nケッ‥ ケッ…","zh-Hans":"嘿…嘿。\n嘿..嘿…","zh-Hant":"嘿…嘿。\n嘿..嘿…"}
  ]},
  "1444": {height:900,mask:"masks/1444.png",
    original:"현대 사회의 급증하는 우울증과 낮은 출산율의 원인 높은 사회적 기준과 눈치 문화 반면 성소수자를 처벌하고 장애인은 감금했지만 사회적 기준이 덜 엄격하고 남들 눈치는 덜 봤던 옛날 사람들 현대 사회? 쯧. 쯧. 피식-",
    lines:[
    {"x":34,"y":181,"width":403,"size":24,"en":"Why depression is soaring and birth rates\nare so low in modern society","ja":"現代社会でうつ病が急増し、\n出生率が低い原因","zh-Hans":"现代社会抑郁症激增、\n出生率低的原因","zh-Hant":"現代社會憂鬱症激增、\n出生率低落的原因"},
    {"x":464,"y":181,"width":402,"size":24,"en":"High social expectations and a culture of\nworrying what people think","ja":"社会が求める水準の高さと、\n人の顔色をうかがう文化","zh-Hans":"过高的社会标准和\n看人脸色的文化","zh-Hant":"過高的社會標準和\n看人臉色的文化"},
    {"x":34,"y":483,"width":402,"size":23,"en":"Meanwhile, folks back in the day punished\nsexual minorities and locked up disabled people,\nbut had less rigid standards and worried less\nabout what others thought.","ja":"一方、性的少数者を罰し障害者を監禁しては\nいたが、社会の基準は今ほど厳しくなく、\n人の目も今ほど気にしなかった昔の人々","zh-Hans":"反观从前的人们，虽然惩罚性少数群体、\n囚禁残障人士，但社会标准没那么严格，\n也不那么在意别人的眼光","zh-Hant":"反觀以前的人們，雖然懲罰性少數族群、\n囚禁身心障礙者，但社會標準沒那麼嚴格，\n也沒那麼在意別人的眼光"},
    {"x":466,"y":498,"width":155,"size":27,"en":"Modern society?","ja":"現代社会？","zh-Hans":"现代社会？","zh-Hant":"現代社會？"},
    {"x":549,"y":597,"width":83,"size":23,"align":"middle","en":"Tsk. Tsk.","ja":"チッ、チッ","zh-Hans":"啧。啧。","zh-Hant":"嘖。嘖。"},
    {"x":710,"y":631,"width":103,"size":21,"en":"heh–","ja":"フッ","zh-Hans":"嗤—","zh-Hant":"嗤—"}
  ]}
};
