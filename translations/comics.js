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
  "0040": {height:900,mask:"masks/0040.png",precompose:true,
    original:"우산을 써 나쁜사람 나쁜사람 우산 나쁜사람",
    transcript:{"en":"Use an umbrella. BAD GUY The Bad Guy Umbrella BAD GUY","ja":"傘をさしなよ 悪い人 悪い人の傘 悪い人","zh-Hans":"打把伞吧 坏人 坏人伞 坏人","zh-Hant":"撐把傘吧 壞人 壞人傘 壞人"},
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
    {"x":466,"y":713,"width":174,"size":23,"en":"No pep talks, loser.\nCould you fuck off?","ja":"雑魚の慰めはいいよ\n消えてくれる？","zh-Hans":"我不需要菜鸡安慰，\n你能滚吗？","zh-Hant":"我不需要廢咖安慰，\n可以滾嗎？"}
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
  ]},
  "0007": {height:731.50685,mask:"masks/0007.png",
    original:"우왕 너 정말 대단하다~ 허허... 아니야 아냐 너 정말 대단하다구~ 허허... 아니라니깐 치... 그럼 내 안목이 별로라는 거니? 막 존나 개좆구리고 씨발 좆창이라는 거니? (그래... 이 씨발아...) 안목만 빻은 사람은 없.다.",
    lines:[
    {"x":24,"y":103,"width":402,"size":28,"en":"Woooow, you’re amazing~","ja":"わあ、ほんとすごいね～","zh-Hans":"哇，你好厉害呀～","zh-Hant":"哇，你好厲害喔～"},
    {"x":437,"y":357,"width":227,"size":26,"align":"end","en":"Heh… Nah.","ja":"はは…そんなことないよ","zh-Hans":"哈哈……没有啦","zh-Hant":"哈哈……沒有啦"},
    {"x":465,"y":103,"width":409,"size":27,"en":"No, really, you’re amazing~","ja":"いや、ほんとにすごいって～","zh-Hans":"不，你真的很厉害～","zh-Hant":"不是啦，你真的很厲害耶～"},
    {"x":878,"y":358,"width":267,"size":26,"align":"end","en":"Heh… I’m telling you, I’m not.","ja":"はは…違うってば","zh-Hans":"哈哈……都说了没有啦","zh-Hant":"哈哈……就說沒有了嘛"},
    {"x":23,"y":414,"width":414,"size":24,"en":"Tch… So you’re saying I have bad taste?","ja":"ちぇっ…じゃあ私、見る目ないってこと？","zh-Hans":"切……你是说我眼光不好？","zh-Hant":"嘖……所以你是說我眼光不好？"},
    {"x":23,"y":642,"width":250,"size":23,"en":"Like, my taste is absolute,\ntotal fucking dogshit?","ja":"もうクソほど見る目ゼロで\nセンスもズタボロってこと？","zh-Hans":"说我他妈的眼光烂到家了，\n简直就是一坨狗屎？","zh-Hant":"說我他媽的眼光爛透了，\n品味跟屎一樣？"},
    {"x":670,"y":428,"width":407,"size":43,"align":"middle","en":"(Yeah… you asshole…)","ja":"（そうだよ…クソが…）","zh-Hans":"（对啊……你个傻逼……）","zh-Hant":"（對啦……你這個白痴……）"},
    {"x":886,"y":718,"width":818,"size":32,"align":"end","en":"When someone’s taste sucks, it’s NEVER. JUST. THEIR TASTE.","ja":"見る目だけが腐ってる人間なんて、い・な・い。","zh-Hans":"眼光烂的人，绝。不。只。是。眼光烂。","zh-Hant":"眼光爛的人，絕。對。不。只。是。眼光爛。"}
  ]},
  "0066": {height:900,mask:"masks/0066.png",
    original:"\"다 잘될거야\"의 또 다른 변주일 뿐이지 관심없긴 마찬가진데 현실적인 조언은 무슨 이미 좆도 모르면서도 다 잘될거라고 말해주고 있는 거잖아 똑같이 관심이 조금이라도 있다면 아무 말도 못 해주지 조금만 건드려도 무너질 만큼 좆밥인 걸 아니까",
    lines:[
    {"x":28,"y":172,"width":409,"size":24,"en":"“Practical advice,” my ass. It’s just another\nway of saying “It’ll all work out.” You care\njust as little.","ja":"「なんとかなるよ」の言い方を変えただけだろ。\nどっちみち興味もないくせに、何が\n現実的なアドバイスだよ","zh-Hans":"什么狗屁“实际建议”，不就是换个说法讲\n“一切都会好起来的”吗？还不是一样\n漠不关心","zh-Hant":"什麼鬼「實際建議」，不就是換個說法講\n「一切都會好起來的」嗎？還不是一樣\n漠不關心"},
    {"x":465,"y":172,"width":410,"size":25,"en":"You still don’t know shit and you’re still\ntelling them it’ll all work out.","ja":"何もわかっちゃいないのに、結局同じように\nなんとかなるって言ってやってるじゃん","zh-Hans":"你照样屁都不懂，照样告诉人家\n一切都会好起来的","zh-Hant":"你一樣屁都不懂，一樣跟人家說\n一切都會好起來"},
    {"x":27,"y":481,"width":412,"size":25,"en":"If you cared even a little, you wouldn’t\nbe able to say a word.","ja":"少しでも関心があれば、何も\n言ってやれないよ","zh-Hans":"但凡你有一点在乎，\n就会一句话也说不出来","zh-Hant":"你只要有那麼一點在乎，\n就會一句話也說不出口"},
    {"x":466,"y":481,"width":410,"size":25,"en":"You’d know they’re a fucking weakling\nwho’d crumble at the slightest touch.","ja":"ちょっとつついただけで崩れるくらい\nクソ雑魚だってわかるから","zh-Hans":"因为知道这人他妈的就是个弱鸡，\n轻轻一碰就垮了","zh-Hant":"因為知道這人他媽的就是個弱雞，\n稍微碰一下就垮了"}
  ]},
  "0073": {height:900,mask:"masks/0073.png",precompose:true,
    original:"사랑을 받아들이는 건 굉장히 힘들지. 칭찬을 들었을 때 맘속에 떠오르는 반박들이 있잖아 어 아닌데... 난 사실 이런데... 그게 아니고 운이 좋았던 건데... 그냥 고마워. 라고 하고 끝내 변명하지 않아도 돼 쓸데없이 그럴 때만 논리왕 되지 말고",
    lines:[
    {"x":26,"y":176,"width":408,"size":26,"en":"It’s hard to let yourself be loved. You know\nhow someone pays you a compliment and\nall these rebuttals pop into your head?","ja":"愛されるのを受け入れるってすごく難しいよね。\n褒められると頭の中に次々と\n反論が浮かんでくるじゃん","zh-Hans":"接受别人的爱很难吧。有人夸你的时候，\n心里不是会冒出一大堆\n反驳的话吗","zh-Hant":"接受別人的愛很難吧。有人誇你的時候，\n心裡不是會冒出一大堆\n反駁的話嗎"},
    {"x":466,"y":176,"width":410,"size":26,"en":"Uh, no… I’m actually more like…\nNo, that was just luck…","ja":"え、違うんだけど…本当の僕はこうで…\nそうじゃなくて運がよかっただけで…","zh-Hans":"呃，不是的……其实我这人……\n不是那样，我就是运气好……","zh-Hant":"呃，沒有啦……其實我這個人……\n不是那樣，我只是運氣好……"},
    {"x":30,"y":489,"width":406,"size":25,"en":"Just say “Thanks.” End of story.\nNo need to explain yourself.","ja":"「ありがとう」で終わりにしなよ。\n言い訳なんてしなくていいんだよ","zh-Hans":"说句“谢谢”就完了。\n不用解释","zh-Hant":"說聲「謝謝」就好了。\n不用解釋"},
    {"x":467,"y":488,"width":407,"size":25,"en":"Or pick that one moment\nto turn into a debate champ.","ja":"そういう時だけ無駄に論破王に\nならないでさ","zh-Hans":"别偏偏这时候才突然变成\n辩论冠军啊","zh-Hant":"別偏偏這時候才突然變成\n辯論冠軍啊"}
  ]},
  "0082": {height:900,mask:"masks/0082.png",
    original:"세상엔 읽을 책 볼 영화 들을 음악 들이 너무 많고 뭐부터 시작해야 할지 모르겠죠 그럴 땐 자기 취향을 예쁘게 전시하는 사람을 하나 고르고 그 사람이 추천하는 것들을 전부 거릅니다 이걸 반복하세요 이것만으로 내 청춘의 절반은 지킬 수 있습니다 렬루",
    lines:[
    {"x":25,"y":174,"width":412,"size":23,"en":"So many books to read, movies to see, songs\nto hear. No idea where to start, right?","ja":"読みたい本、観たい映画、聴きたい音楽が\n多すぎて、何から手をつけるか迷いますよね","zh-Hans":"世上有那么多书要读、电影要看、音乐要听，\n不知道从哪儿开始吧","zh-Hant":"世上有那麼多書要讀、電影要看、音樂要聽，\n不知道從哪開始吧"},
    {"x":463,"y":175,"width":415,"size":23,"en":"Find someone who puts their good taste on\nbeautiful display. Everything they recommend…","ja":"そんな時は自分の趣味をおしゃれに披露してる\n人を一人選び、その人のおすすめを","zh-Hans":"这时就找个把自己的品味展示得漂漂亮亮的\n人，凡是这个人推荐的东西","zh-Hant":"這時就找個把自己的品味展示得漂漂亮亮的\n人，凡是這個人推薦的東西"},
    {"x":26,"y":488,"width":410,"size":25,"en":"Skip it. All of it. Repeat.","ja":"全部スルーします。これを繰り返してください","zh-Hans":"一律跳过。重复以上步骤","zh-Hant":"一律跳過。重複以上步驟"},
    {"x":466,"y":488,"width":407,"size":24,"en":"That alone can save half your youth.\nFor real tho.","ja":"それだけで青春の半分は守れます。\nマジで","zh-Hans":"光这么做就能保住一半的青春。\n真的不骗你","zh-Hant":"光這樣就能保住一半的青春。\n認真不騙"}
  ]},
  "0103": {height:900,mask:"masks/0103.png",
    original:"솔직한 나! 탕 꾸밈없는 나! 탕 모두 죽어>_< 탕.. 탕 탕 탕..",
    lines:[
    {"x":32,"y":186,"width":400,"size":33,"en":"The honest me!","ja":"正直な私！","zh-Hans":"诚实的我！","zh-Hant":"誠實的我！"},
    {"x":869,"y":207,"width":241,"size":66,"align":"end","weight":700,"en":"BANG","ja":"バン","zh-Hans":"砰","zh-Hant":"砰"},
    {"x":36,"y":490,"width":179,"size":29,"en":"The real me!","ja":"飾らない私！","zh-Hans":"不做作的我！","zh-Hant":"不做作的我！"},
    {"x":258,"y":499,"width":109,"size":42,"align":"middle","angle":-24,"weight":700,"en":"BANG","ja":"バン","zh-Hans":"砰","zh-Hant":"砰"},
    {"x":467,"y":498,"width":399,"size":39,"en":"Die, all of you >_<","ja":"みんな死ね >_<","zh-Hans":"全都去死 >_<","zh-Hant":"通通去死 >_<"},
    {"x":477,"y":602,"width":127,"size":27,"en":"bang.. bang","ja":"パン‥ パン","zh-Hans":"砰.. 砰","zh-Hant":"砰.. 砰"},
    {"x":497,"y":650,"width":90,"size":28,"en":"bang","ja":"パン","zh-Hans":"砰","zh-Hant":"砰"},
    {"x":519,"y":699,"width":75,"size":28,"en":"bang..","ja":"パン‥","zh-Hans":"砰..","zh-Hant":"砰.."}
  ]},
  "0125": {height:900,mask:"masks/0125.png",
    original:"용서가 뭐냐 그런 건 나약한 자들이나 받는 것 용서를 구하기보다 죄책감을 극복하는 것이 더 쉽다 인생을 살면서 스스로에게 설명해야 하는 일은 그것 말고도 수없이 많은데 그 정도 합리화도 하지 못하면서 앞으로의 험난한 인생은 어떻게 살아가려는가",
    lines:[
    {"x":27,"y":170,"width":410,"size":26,"en":"Forgiveness? What’s that?\nOnly the weak need to be forgiven.","ja":"許しだと？\n許してもらうのは弱い奴だけだ","zh-Hans":"原谅是什么？\n只有弱者才需要别人原谅","zh-Hant":"原諒是什麼？\n只有弱者才需要別人原諒"},
    {"x":466,"y":170,"width":407,"size":25,"en":"Getting over the guilt is easier\nthan asking for forgiveness.","ja":"許しを請うより罪悪感を\n乗り越えるほうが簡単だ","zh-Hans":"克服罪恶感比求别人原谅\n容易多了","zh-Hant":"克服罪惡感比求別人原諒\n容易多了"},
    {"x":27,"y":480,"width":408,"size":25,"en":"You’ll spend your life explaining countless\nother things to yourself.","ja":"生きていれば自分に言い聞かせて\n納得しなきゃならないことなんて\n他にもいくらでもあるのに","zh-Hans":"人这一辈子，还有数不清的事\n得给自己一个交代","zh-Hant":"人這一輩子，還有數不清的事\n得給自己一個交代"},
    {"x":466,"y":480,"width":407,"size":25,"en":"If you can’t even rationalize that much,\nhow will you survive all the hardships of\nwhat’s ahead?","ja":"それくらいの自己正当化もできずに\nこの先の厳しい人生をどうやって\n生きていくつもりだ","zh-Hans":"连这点事都没法替自己找个借口，\n往后的苦日子你打算怎么过？","zh-Hant":"連這點事都沒辦法替自己找個藉口，\n往後的苦日子你打算怎麼過？"}
  ]},
  "0136": {height:900,mask:"masks/0136.png",
    original:"열심히 노력했더니 시간이 지날수록 내 결점을 가지고 괴롭히는 사람이 줄었어 맞아 그 사람들도 시간이 지나면서 나이를 먹고 사회화가 됐을 테니까. 이제 그런 것에 재미를 느끼지 못하나봐 앞으로도 널 괴롭히지 못할거야 너에게 계속 관심을 갖기엔 세상은 너무 넓으니까",
    lines:[
    {"x":31,"y":175,"width":403,"size":24,"en":"I worked really hard, and over time fewer\npeople picked on me for my flaws.","ja":"頑張ったら、だんだん僕の欠点をネタに\nいじめてくる人が減ったんだ","zh-Hans":"我很努力，慢慢地，拿我的缺点\n欺负我的人就变少了","zh-Hant":"我很努力，漸漸地，拿我的缺點\n欺負我的人就變少了"},
    {"x":465,"y":174,"width":412,"size":23,"en":"Yeah, they got older too. Learned how to\nbehave in society. Guess it’s no fun anymore.","ja":"うん、向こうも年を取って社会性が\n身についたんだろうね。もうそんなこと\nしても楽しくないんだよ","zh-Hans":"是啊，他们也长大了，也学会怎么跟人相处了。\n大概觉得那样没意思了吧","zh-Hant":"對啊，他們也長大了，也學會怎麼跟人相處了。\n大概覺得那樣不好玩了吧"},
    {"x":26,"y":485,"width":411,"size":24,"en":"They won’t be able to bully you anymore.\nThe world’s too big to stay interested in you.","ja":"もう君をいじめられないよ。君にずっと\n興味を持ち続けるには世界は広すぎるから","zh-Hans":"以后他们也没法欺负你了。世界这么大，\n谁能一直对你感兴趣啊","zh-Hant":"以後他們也沒辦法欺負你了。世界這麼大，\n誰能一直對你感興趣啊"}
  ]},
  "0168": {height:900,mask:"masks/0168.png",
    original:"사실 스스로를 사랑하는 법은 아주 간단하답니다 먼저 아침에 알람 울리면 머리에 힘주고 출근해서 열심히 일하고 그렇게 번 돈으로 퇴근하면 먹을 거 존나 사서 폭식하고 자기 이것이 스스로를 기만하지 않는 진정한 자기애 아닐까요? 씨빨새끼들아?",
    lines:[
    {"x":25,"y":175,"width":413,"size":24,"en":"Loving yourself is really quite simple.\nFirst, when the alarm goes off, pull yourself\ntogether, go to work and work hard.","ja":"自分を愛する方法は実に簡単です。\nまず朝、目覚ましが鳴ったら気合いを入れて\n出勤し、一生懸命働きます","zh-Hans":"其实爱自己的方法很简单。首先，\n早上闹钟一响，就打起精神去上班，\n努力工作","zh-Hant":"其實愛自己的方法很簡單。首先，\n早上鬧鐘一響，就打起精神去上班，\n努力工作"},
    {"x":464,"y":175,"width":410,"size":25,"en":"After work, spend that money on a fuckton\nof food, stuff yourself and go to bed.","ja":"仕事が終わったら稼いだお金で食い物を\nクソほど買って、ドカ食いして寝ます","zh-Hans":"下班后拿挣来的钱买他妈一大堆吃的，\n暴吃一顿，睡觉","zh-Hant":"下班後拿賺來的錢買他媽一大堆吃的，\n暴吃一頓，睡覺"},
    {"x":25,"y":485,"width":414,"size":25,"en":"Isn’t that true self-love,\nwithout a trace of self-deception?","ja":"これこそ自分を偽らない、本当の\n自己愛ではないでしょうか？","zh-Hans":"这不就是不自欺欺人的、\n真正的自爱吗？","zh-Hant":"這不就是不自欺欺人的、\n真正的自愛嗎？"},
    {"x":463,"y":486,"width":408,"size":27,"en":"You motherfuckers?","ja":"なあ、クソ野郎ども？","zh-Hans":"你们这帮狗日的？","zh-Hant":"你們這群混帳東西？"}
  ]},
  "0172": {height:900,mask:"masks/0172.png",
    original:"조급한 마음 갖지 말고 여유를 가지자 난 할 수 있다 요새 이런 긍정적인 생각을 하면서부터 분노 억제가 잘 안 된다 말 타면 경마 잡히고 싶다고 내면이란, 오냐오냐 해주면 기어오르는 개좆창놈새끼라는 것을 이미 옛어른들께서 경고하고 있었거늘",
    lines:[
    {"x":26,"y":186,"width":412,"size":25,"en":"No rush. Take it easy.\nI can do this.","ja":"焦らず、余裕を持とう。\n僕ならできる","zh-Hans":"别急，放宽心。\n我能行","zh-Hant":"別急，放輕鬆。\n我做得到"},
    {"x":464,"y":185,"width":414,"size":25,"en":"Ever since I started thinking positive like this,\nI’ve had trouble controlling my anger.","ja":"最近こうやって前向きに考えるように\nなってから、怒りを抑えられない","zh-Hans":"最近自从开始这么积极地思考，\n我就有点控制不住怒火了","zh-Hant":"最近自從開始這麼正向思考，\n我就有點控制不住怒火了"},
    {"x":27,"y":497,"width":408,"size":24,"en":"Give a man a horse to ride and he’ll want\nsomeone to lead it for him.","ja":"馬に乗れば手綱を引く者まで欲しくなる\nとはよく言ったものだ","zh-Hans":"都说骑上了马，\n还想要个人给自己牵马","zh-Hant":"都說騎上了馬，\n還想要個人替自己牽馬"},
    {"x":468,"y":498,"width":407,"size":24,"en":"And to think our elders warned us long ago.\nYour inner self is a little fucking shit who’ll\nwalk all over you if you’re nice to it.","ja":"甘やかせばつけ上がる、とんでもねえ\nクソ野郎だぞ、内なる自分って奴は。\n昔の人があれほど戒めてくださったのに","zh-Hans":"内心那玩意儿就是个蹬鼻子上脸的狗杂种，\n稍微惯着点就敢骑到你头上来。\n老祖宗明明早就告诫过我们了","zh-Hant":"內心那玩意兒就是個得寸進尺的狗雜種，\n稍微寵一下就敢騎到你頭上來。\n老祖宗明明早就告誡過我們了"}
  ]},
  "0173": {height:900,mask:"masks/0173.png",
    original:"현재 자신의 처지가 전부 내탓이라는 생각 때문에 괴로운 사람들을 위한 Tip. 왜 괴로울까요? 그건 사실 겉으로만 요란했지 정작 깊은 내면 속의 나는 받아들이지 않고 있기 때문입니다 이새끼가! 나가서 돈 벌어오는 건 바로 이 껍데기의 나라고?",
    lines:[
    {"x":27,"y":186,"width":411,"size":24,"en":"Tormented by the thought that it’s all\nyour fault you’re in this mess? Here’s a","ja":"今の境遇は全部自分のせいだと思って\n苦しんでいる人のための","zh-Hans":"觉得自己落到今天这步田地全怪自己，\n为此痛苦不堪的人请看","zh-Hant":"覺得自己落到今天這步田地全怪自己，\n為此痛苦不堪的人請看"},
    {"x":437,"y":300,"width":163,"size":65,"align":"end","weight":700,"en":"Tip.","ja":"コツ。","zh-Hans":"小贴士","zh-Hant":"小撇步"},
    {"x":468,"y":186,"width":406,"size":24,"en":"Why does it hurt? Because for all the fuss\nyou make on the outside, deep down your\ninner self still won’t accept it.","ja":"なぜ苦しいのか？表向きは大騒ぎしても、\n心の奥底の自分は実はそれを\n認めていないからです","zh-Hans":"为什么痛苦？因为你在外面嚷得再凶，\n内心深处的那个自己\n其实根本就不认账","zh-Hant":"為什麼痛苦？因為你嘴上嚷得再大聲，\n內心深處的那個自己\n其實根本就不認帳"},
    {"x":27,"y":507,"width":245,"size":38,"weight":700,"en":"You little shit!","ja":"この野郎！","zh-Hans":"你个混蛋！","zh-Hant":"你這混蛋！"},
    {"x":467,"y":498,"width":406,"size":25,"en":"Who goes out and earns the money here?\nMe. The shell.","ja":"外で金稼いでくるのはガワのほうの\n俺なんだけど？","zh-Hans":"出去挣钱的可是我这个外壳，\n知道吗？","zh-Hant":"出去賺錢的可是我這個外殼，\n知道嗎？"}
  ]},
  "0182": {height:900,mask:"masks/0182.png",
    original:"이 길을 선택하지 말았어야 했나봐 시간만 낭비한 거 같아... 야, 그렇게 생각하지 마. 니가 하고 싶은 걸 하면서 보낸 시간이잖아 그냥 남들 은퇴해서 놀 거를 미리 땡겨썼다고 생각해. 몽땅. 출근할 삶만 남기고 말야 안 놀았어!! 어 그래ㅋㅋ",
    lines:[
    {"x":28,"y":180,"width":408,"size":26,"en":"Maybe I picked the wrong path.\nI feel like I just wasted my time…","ja":"この道を選ばなきゃよかったのかな。\n時間を無駄にしただけな気がする…","zh-Hans":"或许我就不该选这条路。\n感觉只是白白浪费了时间……","zh-Hant":"也許我就不該選這條路。\n感覺只是白白浪費了時間……"},
    {"x":466,"y":180,"width":408,"size":25,"en":"Hey, don’t think of it that way.\nYou spent that time doing what you love.","ja":"おい、そう考えるなよ。\nやりたいことをやって過ごしたんだろ","zh-Hans":"哎，别这么想。那段时间你不是一直在做\n自己想做的事吗","zh-Hant":"欸，別這樣想。那段時間你不是都在做\n自己想做的事嗎"},
    {"x":37,"y":488,"width":402,"size":24,"en":"Think of all the fun people have in retirement.\nYou just used yours up early. All of it.\nNow it’s work till you die.","ja":"みんなが老後に遊ぶ分を先取りしたと\n思えばいいよ。全部ね。\nあとは死ぬまで出勤だ。","zh-Hans":"就当别人退休后才有得玩的时间，\n你提前用掉了。全用光了。\n余生只剩下上班了","zh-Hant":"就當別人退休後才能玩的時間，\n你提前用掉了。全用光了。\n餘生只剩下上班了"},
    {"x":467,"y":487,"width":234,"size":25,"en":"I wasn’t having fun!!","ja":"遊んでねえよ!!","zh-Hans":"我哪有在玩！！","zh-Hant":"我哪有在玩！！"},
    {"x":875,"y":513,"width":169,"size":25,"align":"end","en":"Oh, right lol","ja":"あ、そうか笑","zh-Hans":"哦对哈哈","zh-Hant":"喔對齁哈哈"}
  ]},
  "0218": {height:713.125,mask:"masks/0218.png",
    original:"난 지금껏 내가 직접 문을 열고 들어간 적이 없다 대충 주변에 열린 곳을 찾아갔을 뿐 언제나 제일 좆밥 같은 길로만 가는 나에게 방향이라는 게 존재할까 사실 나한테는 굳이 문을 두드릴 이유도 없다 왜 이 문을 두드렸니? 죄송하다고만 할 뿐이다 너같은 좆밥새끼가 도대체 왜!!!!",
    lines:[
    {"x":26,"y":90,"width":409,"size":25,"en":"I’ve never opened a door and walked in\non my own. I’ve just looked around for\none that was already open.","ja":"今まで自分でドアを開けて入ったことがない。\nその辺で開いてるドアを適当に\n探して入っただけだ","zh-Hans":"我从没自己开过一扇门走进去。\n只是在附近随便找扇开着的门，\n走进去罢了","zh-Hant":"我從沒自己開過一扇門走進去。\n只是在附近隨便找扇開著的門，\n走進去罷了"},
    {"x":465,"y":90,"width":408,"size":25,"en":"I always take the easiest fucking way out.\nCan you even call that a direction in life?","ja":"いつも一番クソぬるい道ばかり選ぶ俺に\n方向性なんてものがあるんだろうか","zh-Hans":"我每次都挑最他妈好走的路，\n这样的我也算有方向吗","zh-Hant":"我每次都挑最他媽好走的路，\n這樣的我也算有方向嗎"},
    {"x":28,"y":401,"width":409,"size":25,"en":"Truth is, I don’t even have a good reason\nto knock.","ja":"そもそも俺にはわざわざドアを叩く\n理由すらない","zh-Hans":"其实我连特意去敲门的理由\n都没有","zh-Hant":"其實我連特地去敲門的理由\n都沒有"},
    {"x":437,"y":482,"width":131,"size":23,"align":"end","en":"Why’d you\nknock here?","ja":"なぜここを\n叩いたの？","zh-Hans":"你为什么\n敲这扇门？","zh-Hant":"你為什麼\n敲這扇門？"},
    {"x":875,"y":401,"width":332,"size":24,"align":"end","en":"All I can say is “I’m sorry.”","ja":"すみませんとしか言えない","zh-Hans":"我只会说对不起","zh-Hant":"我只會說對不起"},
    {"x":468,"y":483,"width":167,"size":30,"weight":700,"en":"Why the hell\nwould a little\nshit like YOU\nknock here!!!!","ja":"お前みたいな\nクソ雑魚が\nいったい\nなぜだ!!!!","zh-Hans":"就你这种\n废物点心\n到底凭\n什么！！！！","zh-Hant":"就你這種\n廢物\n到底憑\n什麼！！！！"}
  ]},
  "0323": {height:900,mask:"masks/0323.png",
    original:"삶의 의미는 잘 닳는 소모품이고 유통기한도 짧아서 자주 갈아줘야 합니다 제때 갈아주지 못했을 때 생기는 증상으로 작게는 자살, 교회 다니기 크게는 결혼, 자식 낳아서 기르기 등이 있습니다 하지만 기억해야 할 것은 이것이 전부 당신의 게으름 때문이라는 것입니다",
    lines:[
    {"x":26,"y":172,"width":412,"size":23,"en":"The meaning of life wears out fast and has a\nshort shelf life. Replace it frequently.","ja":"生きる意味はすぐにすり減る消耗品です。\n使用期限も短いのでこまめに交換しましょう","zh-Hans":"人生的意义是易损耗品，保质期也短，\n需要经常更换","zh-Hant":"人生的意義是消耗品，磨損快、保存期限短，\n需要經常更換"},
    {"x":466,"y":173,"width":409,"size":23,"en":"If not replaced in time, minor symptoms\nmay include suicide and going to church.","ja":"交換が遅れると、軽い症状としては\n自殺、教会通いなどが見られます","zh-Hans":"未及时更换可能引发的症状，\n轻则自杀、上教堂","zh-Hant":"未及時更換可能引發的症狀，\n輕則自殺、上教堂"},
    {"x":25,"y":480,"width":412,"size":24,"en":"More serious symptoms include marriage\nand having and raising children.","ja":"重い症状には結婚、子供を産み育てること\nなどがあります","zh-Hans":"重则结婚、生儿育女等","zh-Hant":"重則結婚、生兒育女等"},
    {"x":464,"y":481,"width":411,"size":24,"en":"But remember, all of this is due entirely\nto your own laziness.","ja":"ただし、これもすべてあなたの怠慢が\n招いたことだとお忘れなく","zh-Hans":"但请记住，这一切都是因为你自己懒","zh-Hant":"但請記住，這一切都是因為你自己懶"}
  ]},
  "0338": {height:966.57534,mask:"masks/0338.png",
    original:"세밀하게 짜인 방충망도 날벌레들은 기어코 틈을 비집고 기어들어온다 게다가 어둠 속 빛만 보면 앞뒤 가리지 않고 달려들어 있는 힘껏 쪼아버리는 그 저돌성! 날벌레들은 그 저돌성으로 인해 죽음을 맞는다 빛이 되지 못한 날벌레들의 분노 징그럽다",
    lines:[
    {"x":22,"y":36,"width":417,"size":24,"en":"No matter how fine the mesh, gnats always\nfind a gap to squeeze through.","ja":"どんなに目の細かい網戸でも、小虫どもは\n意地でも隙間をこじ開けて入り込む","zh-Hans":"纱窗织得再密，小飞虫也非要\n找条缝挤进来不可","zh-Hant":"紗窗織得再密，小飛蟲也硬是要\n找條縫鑽進來"},
    {"x":465,"y":36,"width":410,"size":24,"en":"And that reckless drive! One glimpse of light\nin the dark and they charge straight at it,\npecking away with all their might!","ja":"しかも暗闇に光を見つけるや否や\nなりふり構わず突っ込んで全力でつつく、\nあの向こう見ずな突進力！","zh-Hans":"还有那股冲劲！黑暗里一见光，\n就不管不顾地扑上去，\n拼了命地啄！","zh-Hant":"還有那股衝勁！黑暗裡一見光，\n就不管三七二十一撲上去，\n拚了命地啄！"},
    {"x":23,"y":351,"width":413,"size":25,"en":"That reckless drive is what kills them.","ja":"小虫はその突進力ゆえに命を落とす","zh-Hans":"小飞虫正是死在了这股冲劲上","zh-Hant":"小飛蟲正是死在了這股衝勁上"},
    {"x":465,"y":349,"width":412,"size":24,"en":"The rage of gnats that couldn’t become light.","ja":"光になれなかった小虫どもの怒り","zh-Hans":"没能成为光的小飞虫们的愤怒","zh-Hant":"沒能成為光的小飛蟲們的憤怒"},
    {"x":304,"y":664,"width":190,"size":29,"align":"middle","en":"Gross.","ja":"気持ち悪い","zh-Hans":"真恶心","zh-Hant":"真噁心"}
  ]},
  "0366": {height:900,mask:"masks/0366.png",
    original:"모두가 건강한 자존감을 가진 사회. 이제 핵심은 \"초자존감\"에 있다!! 쿵! 90년에는 1300원에 짜장면을 사먹을 수가 있었죠. 요즘엔 그냥 자존감 정도론 외출도 못 합니다 난 자존감이 높아 저런ㅠ 초자존감은 자존감을 응원합니다.",
    lines:[
    {"x":29,"y":182,"width":407,"size":25,"en":"A society where everyone has healthy self-esteem.","ja":"誰もが健全な自尊心を持つ社会。","zh-Hans":"一个人人都有健康自尊心的社会。","zh-Hant":"一個人人都有健康自尊心的社會。"},
    {"x":466,"y":190,"width":398,"size":31,"weight":700,"en":"Now the key is","ja":"これからのカギは","zh-Hans":"如今的关键在于","zh-Hant":"如今的關鍵在於"},
    {"x":467,"y":249,"width":404,"size":46,"weight":700,"en":"“SUPER SELF-ESTEEM”!!","ja":"「超自尊心」だ!!","zh-Hans":"“超级自尊心”！！","zh-Hant":"「超級自尊心」！！"},
    {"x":814,"y":355,"width":113,"size":32,"align":"middle","angle":15,"weight":700,"en":"BOOM!","ja":"ドン！","zh-Hans":"咚！","zh-Hant":"咚！"},
    {"x":29,"y":492,"width":407,"size":23,"en":"In ’90, ₩1,300 bought you a bowl of jajangmyeon.\nThese days, with just regular self-esteem\nyou can’t even leave the house.","ja":"90年には1300ウォンでジャージャー麺が\n食べられましたよね。今じゃ普通の自尊心\nくらいじゃ外出もできません","zh-Hans":"1990年，1300韩元就能吃碗炸酱面了。\n如今光靠普通的自尊心，\n连门都出不了","zh-Hant":"1990年，1300韓元就能吃碗炸醬麵了。\n如今光靠普通的自尊心，\n連門都出不了"},
    {"x":566,"y":491,"width":199,"size":21,"align":"middle","en":"I have high self-esteem.","ja":"僕、自尊心高いよ","zh-Hans":"我自尊心很强","zh-Hant":"我自尊心很強"},
    {"x":836,"y":492,"width":82,"size":21,"align":"middle","en":"Aw :(","ja":"あら…涙","zh-Hans":"唉呜呜","zh-Hant":"唉嗚嗚"},
    {"x":875,"y":748,"width":409,"size":24,"align":"end","en":"Super Self-Esteem supports Self-Esteem.","ja":"超自尊心は自尊心を応援しています。","zh-Hans":"超级自尊心为自尊心加油。","zh-Hant":"超級自尊心為自尊心加油。"}
  ]},
  "0383": {height:900,mask:"masks/0383.png",
    original:"부자들은 불쌍하다. 성격이 나쁘면 돈이 많으니까 친절하고 착할 필요가 없는 거지 씨불새끼 라고 욕먹고 성격이 좋으면 음~ 역시 선한 마음은 여유에서 나오는 거지 시발새끼... 나도 돈만 많았어봐 지는 나처럼 가난했으면 사람도 죽이고 다녔을걸 라고 욕먹으니까",
    lines:[
    {"x":27,"y":179,"width":410,"size":24,"en":"Poor rich people. If they’re mean,","ja":"金持ちは気の毒だ。性格が悪いと","zh-Hans":"有钱人真可怜。人品要是不好，","zh-Hant":"有錢人真可憐。人品要是不好，"},
    {"x":28,"y":245,"width":257,"size":23,"en":"Got money, so you don’t\nhave to be nice, huh?\nFucking prick.","ja":"金があるから人に優しく\nする必要ないもんな。\nクソ野郎","zh-Hans":"有钱就用不着\n对人好声好气了呗，\n狗东西","zh-Hant":"有錢就用不著\n對人和善了嘛，\n狗東西"},
    {"x":438,"y":437,"width":155,"size":22,"align":"end","en":"they get shit.","ja":"と叩かれ","zh-Hans":"就得挨骂","zh-Hant":"就得挨罵"},
    {"x":466,"y":180,"width":202,"size":24,"en":"If they’re nice,","ja":"性格がいいと","zh-Hans":"人品要是好，","zh-Hant":"人品要是好，"},
    {"x":751,"y":223,"width":235,"size":22,"align":"middle","en":"Mmm, easy to be kind\nwhen you can afford it.","ja":"うん、やっぱり優しさは\n余裕から生まれるよね","zh-Hans":"嗯～果然是日子宽裕了\n才有余力做个好人啊","zh-Hant":"嗯～果然是日子寬裕了\n才有餘力當好人啊"},
    {"x":30,"y":487,"width":352,"size":21,"en":"Fucking asshole… If only I had that money.\nBet if he were as poor as me, he’d be\nout killing people.","ja":"クソが…俺だって金さえあればな。\nあいつ、俺くらい貧乏だったら\n人殺してるぞ","zh-Hans":"妈的……我要有那么多钱就好了。\n那家伙要是跟我一样穷，\n估计早就到处杀人了","zh-Hant":"媽的……我要有那麼多錢就好了。\n那傢伙要是跟我一樣窮，\n搞不好早就到處殺人了"},
    {"x":438,"y":745,"width":189,"size":23,"align":"end","en":"they still get shit.","ja":"と叩かれるんだから","zh-Hans":"照样得挨骂","zh-Hant":"照樣得挨罵"}
  ]},
  "0401": {height:810,mask:"masks/0401.png",
    original:"휴 진짜 다행이다 쟤가 씹새끼라서 빨리 패러 가자 가만히만 있어도 착한 사람 되는 것도 좋지만 내 갈 곳 없는 분노를 쏟을 곳이 생긴 게 너무 좋다 착한 사람의 주먹을 받아라 얍! 왜 너 나쁜놈인지 아닌지 헷갈리게 해서 사람을 기다리게 해 이새끼야 더 맞아라",
    lines:[
    {"x":27,"y":151,"width":410,"size":26,"en":"Whew, thank God he’s a fucking asshole.\nQuick, let’s go beat him up.","ja":"ふう、あいつがクソ野郎でほんとよかった。\n早く殴りに行こう","zh-Hans":"呼，幸好那家伙是个王八蛋。\n快，揍他去","zh-Hant":"呼，還好那傢伙是個王八蛋。\n快，揍他去"},
    {"x":464,"y":148,"width":410,"size":24,"en":"It’s nice being a good person without lifting\na finger, but what I love is finally having\nsomewhere to dump all this pent-up rage.","ja":"何もしなくても善人になれるのもいいけど、\n行き場のない怒りをぶつける先が\nできたのがたまらなくうれしい","zh-Hans":"什么都不用做就能当好人是挺好，\n可最爽的是我这股无处发泄的怒火\n终于有地方撒了","zh-Hant":"什麼都不用做就能當好人是很好，\n但最爽的是我這一肚子沒地方發的火\n終於有地方發了"},
    {"x":32,"y":465,"width":405,"size":26,"en":"Taste the fist of a good person! Hi-yah!","ja":"善人の拳を食らえ！えいっ！","zh-Hans":"接我好人一拳！嘿！","zh-Hant":"吃我好人一拳！嘿！"},
    {"x":466,"y":460,"width":408,"size":24,"en":"Why’d you keep me waiting, you prick?\nTook me forever to tell if you were bad or not.","ja":"悪人かどうか紛らわしいことしやがって、\nなんで人を待たせるんだよこの野郎","zh-Hans":"害我半天搞不清你到底是不是坏人，\n让我等了这么久，你个混蛋","zh-Hant":"害我半天搞不清楚你到底是不是壞人，\n讓我等這麼久，你這混蛋"},
    {"x":876,"y":707,"width":155,"size":25,"align":"end","en":"Have another.","ja":"もっと食らえ","zh-Hans":"再吃一拳","zh-Hant":"再吃一拳"}
  ]},
  "0429": {height:900,mask:"masks/0429.png",
    original:"넌 취향이 왜 그렇게 구려? 이것은 문화자본의 격차가 낳는 사회적 격차에 저항하고자 하는 개인적인 신념의 표출이야 또한 난 자존감이 높고 허영심이 없기 때문에 고급취향으로 스스로를 둘러싸지 않아도 당당하지 만국의 취향좆빻은 자들이여 단결하라!",
    lines:[
    {"x":27,"y":179,"width":408,"size":25,"en":"Why’s your taste so bad?","ja":"なんでそんなに趣味悪いの？","zh-Hans":"你品味怎么这么差？","zh-Hant":"你品味怎麼這麼差？"},
    {"x":465,"y":178,"width":409,"size":24,"en":"It’s an expression of my personal commitment\nto resisting the social inequality born of\ndisparities in cultural capital.","ja":"文化資本の格差が生む社会的格差に\n抵抗しようという、僕個人の信念の\n表れだよ","zh-Hans":"这是我个人信念的体现，\n我要反抗文化资本差距所造成的\n社会不平等","zh-Hant":"這是我個人信念的體現，\n我要反抗文化資本落差所造成的\n社會不平等"},
    {"x":27,"y":490,"width":411,"size":24,"en":"Also, I have high self-esteem and no vanity.\nI don’t need to surround myself with highbrow\nstuff to hold my head high.","ja":"それに自尊心が高くて虚栄心もないから、\n高尚な趣味で身を固めなくたって\n堂々としていられるんだ","zh-Hans":"再说我自尊心强，又没有虚荣心，\n用不着拿高雅的品味来包装自己，\n照样能挺直腰杆","zh-Hant":"再說我自尊心強，又沒有虛榮心，\n用不著拿高雅的品味來包裝自己，\n照樣能抬頭挺胸"},
    {"x":670,"y":588,"width":383,"size":37,"align":"middle","weight":700,"en":"People of the world with\nshit taste, unite!","ja":"万国のクソダサい者よ、\n団結せよ！","zh-Hans":"全世界品味烂成屎的人，\n联合起来！","zh-Hant":"全世界品味爛到爆的人，\n團結起來！"}
  ]},
  "0480": {height:900,mask:"masks/0480.png",
    original:"알기 쉽게 설명해드릴게요 불평등한 권력구조를 보고 와 아무나 패고 다니는 삶 나도 저 권력을 갖고 아무나 다 패고 싶다라고 생각하면 이상하죠 마찬가지로 부자를 보고 와 나도 열심히 돈 벌어서 부자 돼야지라고 생각하면 존나 개빻은 것입니다",
    lines:[
    {"x":25,"y":180,"width":410,"size":26,"en":"Let me put it in simple terms.","ja":"わかりやすく説明しますね","zh-Hans":"我说得简单点吧","zh-Hant":"我講得簡單一點好了"},
    {"x":465,"y":178,"width":411,"size":23,"en":"You’d think it was odd if someone saw an\nunequal power structure and went, “Wow,\nimagine beating up anyone you like. I want\nthat power so I can do it too.”","ja":"不平等な権力構造を見て「うわ、誰でも\n殴り放題の人生か。俺もあの権力を手に\n入れて誰彼かまわず殴りたいな」と\n思ったら変ですよね","zh-Hans":"看到权力结构不平等，心想“哇，想揍谁就\n揍谁的日子啊。我也想有那种权力，\n想揍谁就揍谁”，这很奇怪吧","zh-Hant":"看到權力結構不平等，心想「哇，想揍誰就\n揍誰的日子耶。我也想有那種權力，\n想揍誰就揍誰」，這很奇怪吧"},
    {"x":28,"y":488,"width":408,"size":24,"en":"By the same token, if you see a rich person\nand think, “Wow, I’ll work hard and get rich\ntoo,” you’re fucked in the head.","ja":"同じく金持ちを見て「うわ、俺も頑張って\n稼いで金持ちになろう」と思うのは、\nクソほど頭がイカれてるんです","zh-Hans":"同理，看到有钱人就想“哇，我也要努力\n赚钱，变成有钱人”，那您这脑子\n真他妈是坏透了","zh-Hant":"同理，看到有錢人就想「哇，我也要努力\n賺錢，變成有錢人」，那您的腦袋\n真他媽是壞透了"}
  ]},
  "0505": {height:900,mask:"masks/0505.png",
    original:"나이를 이만큼 먹었는데 아직도 사람들이랑 같이 있는 게 무섭다 내가 이룬 모든 것들이 사실 그저 내가 가진 어떤 것의 증상일 뿐이라면 어떻게 해야 할까 그 모든 것이 사실, 치료되는 순간 멈춰질 앓는 소리에 불과하고 내가 했다고도 할 수 없는 것들이라면",
    lines:[
    {"x":29,"y":184,"width":405,"size":26,"en":"I’m this old and I’m still scared\nto be around people.","ja":"こんな歳になってもまだ\n人と一緒にいるのが怖い","zh-Hans":"都这把年纪了，我还是害怕\n跟人待在一起","zh-Hant":"都這把年紀了，我還是害怕\n跟人待在一起"},
    {"x":467,"y":184,"width":405,"size":25,"en":"What am I supposed to do if everything\nI’ve ever accomplished is just a symptom\nof something I have?","ja":"僕が成し遂げたことが全部、実は僕が\n抱えてる何かの症状でしかなかったら\nどうしたらいいんだろう","zh-Hans":"如果我至今取得的一切成就，其实\n都只是我身上某种病的症状，\n我该怎么办","zh-Hant":"如果我至今所有的成就，其實\n都只是我身上某種病的症狀，\n我該怎麼辦"},
    {"x":29,"y":495,"width":408,"size":26,"en":"What if it’s all just a groan of pain\nthat stops the moment I’m cured,","ja":"そのすべてが、治った瞬間にやむ\nただのうめき声にすぎなくて","zh-Hans":"如果那一切其实只是痛苦的呻吟，\n病一治好就会停下来","zh-Hant":"如果那一切其實只是痛苦的呻吟，\n病一治好就會停下來"},
    {"x":467,"y":495,"width":407,"size":26,"en":"and I can’t even say\nI’m the one who did any of it?","ja":"僕がやったとすら\n言えないものだったら","zh-Hans":"如果那些事甚至都不能算是\n我做的呢","zh-Hant":"如果那些事甚至都不能算是\n我做的呢"}
  ]},
  "0508": {height:747.94521,mask:"masks/0508.png",
    original:"예술에는 우열이 없다. 다름이 있을 뿐 예술에는 우열이 없다. 다름이 있을 뿐 요즘 구상중인 작업인데 어때? 예술에는 우열이 없다. 다름이 있을 뿐 예술에는 우열이 없다. 다름이 있을 뿐 예술에는 우열이 없다. 다름이 있을 뿐 좋아. 예술에는 우열이 없다. 다름이 있을 뿐",
    lines:[
    {"x":881,"y":51,"width":838,"size":37,"align":"end","en":"In art there’s no better or worse. Only different.","ja":"芸術に優劣はない。違いがあるだけだ","zh-Hans":"艺术没有高下之分，只有不同","zh-Hant":"藝術沒有高下之分，只有不同"},
    {"x":23,"y":97,"width":414,"size":23,"en":"In art there’s no better or worse. Only different.","ja":"芸術に優劣はない。違いがあるだけだ","zh-Hans":"艺术没有高下之分，只有不同","zh-Hant":"藝術沒有高下之分，只有不同"},
    {"x":99,"y":312,"width":146,"size":19,"align":"middle","en":"An idea for a piece.\nWhat do you\nthink?","ja":"今考えてる作品\nなんだけど、\nどう？","zh-Hans":"最近在构思的\n作品，你觉得\n怎么样？","zh-Hant":"最近在構思的\n作品，你覺得\n怎麼樣？"},
    {"x":464,"y":97,"width":412,"size":23,"en":"In art there’s no better or worse. Only different.","ja":"芸術に優劣はない。違いがあるだけだ","zh-Hans":"艺术没有高下之分，只有不同","zh-Hant":"藝術沒有高下之分，只有不同"},
    {"x":23,"y":409,"width":414,"size":23,"en":"In art there’s no better or worse. Only different.","ja":"芸術に優劣はない。違いがあるだけだ","zh-Hans":"艺术没有高下之分，只有不同","zh-Hant":"藝術沒有高下之分，只有不同"},
    {"x":464,"y":409,"width":412,"size":23,"en":"In art there’s no better or worse. Only different.","ja":"芸術に優劣はない。違いがあるだけだ","zh-Hans":"艺术没有高下之分，只有不同","zh-Hant":"藝術沒有高下之分，只有不同"},
    {"x":469,"y":658,"width":82,"size":24,"en":"Good.","ja":"いいね。","zh-Hans":"不错。","zh-Hant":"不錯。"},
    {"x":881,"y":721,"width":838,"size":37,"align":"end","en":"In art there’s no better or worse. Only different.","ja":"芸術に優劣はない。違いがあるだけだ","zh-Hans":"艺术没有高下之分，只有不同","zh-Hant":"藝術沒有高下之分，只有不同"}
  ]},
  "0510": {height:900,mask:"masks/0510.png",
    original:"비록 작업은 조금 구릴지라도 꾸준히 결과물을 내는 사람과 좆도 하는 거 없이 평가질밖에는 못 하는 씨발새끼 둘 중 누가 더 낫다고 생각하나요? 네, 당연히 씨발 존나 아무것도 안 하는 사람이죠!!!!!!! 제 말 뜻 아시겠어요?????????",
    lines:[
    {"x":26,"y":174,"width":409,"size":25,"en":"Someone who keeps putting out work,\neven if it kinda sucks,","ja":"作品はちょっとダサくても\nコンスタントに発表し続ける人と","zh-Hans":"一个人虽然作品有点烂，\n但一直有作品问世","zh-Hant":"一個人雖然作品有點爛，\n但一直有作品問世"},
    {"x":463,"y":174,"width":410,"size":25,"en":"or some asshole who does fuck all\nbut sit there and judge.","ja":"自分じゃ何ひとつやらずに\n偉そうに評価するしか能のないクソ野郎","zh-Hans":"还有个屁事不干，\n只会指手画脚的王八蛋","zh-Hant":"還有個屁事不做，\n只會指手畫腳的王八蛋"},
    {"x":27,"y":483,"width":411,"size":26,"en":"Which of the two do you think is better?","ja":"どっちのほうがマシだと思いますか？","zh-Hans":"您觉得这两个人谁更好？","zh-Hant":"您覺得這兩個人誰比較好？"},
    {"x":465,"y":484,"width":405,"size":26,"weight":700,"en":"Yes, obviously it’s the one who does\nabsolutely fucking nothing!!!!!!!","ja":"はい、当然、クソほどなんにも\nやってないほうですよ!!!!!!!","zh-Hans":"对，当然是那个他妈的什么都\n不干的人啊！！！！！！！","zh-Hant":"對，當然是那個他媽的什麼都\n不做的人啊！！！！！！！"},
    {"x":468,"y":735,"width":404,"size":27,"weight":700,"en":"Do you get my point?????????","ja":"言いたいこと、わかりますか?????????","zh-Hans":"明白我的意思了吗？？？？？？？？？","zh-Hant":"懂我的意思了嗎？？？？？？？？？"}
  ]},
  "0538": {height:740.625,mask:"masks/0538.png",
    original:"\"무슨 의도로 그렸어요?\" 라고 좀 물어보지 마라 씨발새끼들아 그런 거 말로 안 하려고 그린 거잖아 문자의 불완전함 씹새들아 먼저 설명하기 전에 물어보지 마 씨발 무슨 의도인지 모르겠으면 그냥 닥치고 고개나 끄덕이라고 과제 때문에 그렸다 씹새야",
    lines:[
    {"x":27,"y":99,"width":408,"size":31,"en":"“What were you trying to say with this?”","ja":"「どういう意図で描いたんですか？」","zh-Hans":"“你画这幅画的用意是什么？”","zh-Hant":"「你畫這幅畫的用意是什麼？」"},
    {"x":466,"y":89,"width":408,"size":23,"en":"Stop asking me that, you motherfuckers.\nI drew it so I wouldn’t have to put it into words.\nThe limits of language, you assholes.","ja":"いちいち聞くなよクソ野郎ども。\n言葉で言わずに済むように描いたんだろ。\n文字の不完全さだよボケども","zh-Hans":"你们这帮狗日的，别再问了。\n我就是不想用嘴说才画出来的啊。\n文字的局限性啊，混蛋们","zh-Hant":"你們這群王八蛋，別再問了。\n我就是不想用嘴巴講才畫出來的啊。\n文字的侷限性啊，混蛋們"},
    {"x":25,"y":399,"width":413,"size":23,"en":"If I don’t explain it first, don’t fucking ask.\nIf you can’t tell what I meant, just shut up\nand nod.","ja":"こっちから説明するまで聞くな、クソが。\n意図がわからなきゃ黙って\nうなずいとけよ","zh-Hans":"我没主动解释就他妈别问。\n看不懂什么意思就闭嘴，\n点点头不就完了吗","zh-Hant":"我沒主動解釋就他媽別問。\n看不懂什麼意思就閉嘴，\n點點頭就好"},
    {"x":465,"y":406,"width":409,"size":31,"en":"It was homework, asshole.","ja":"課題で描いたんだよ、クソが","zh-Hans":"为了交作业画的，傻逼","zh-Hant":"為了交作業畫的啦，白痴"}
  ]},
  "0545": {height:900,mask:"masks/0545.png",
    original:"야 남들 눈에 어떻게 보일까, 이게 좋은 작업인가 나쁜 작업인가 검열하지 말고 그냥 즐기면서 작업을 해봐 난 의식적으로라도 그러려고 노력하잖아 그래서 그렇게 작업을 해가지구 지금 너는 뭐하는데? 아니아니 비꼬는 게 아니고 진짜 궁금해서 뭐라고? 잘 안 들려",
    lines:[
    {"x":29,"y":176,"width":408,"size":25,"en":"Hey, stop second-guessing yourself.\n“What’ll people think? Is this good? Is it bad?”\nJust enjoy making stuff. That’s what I do.\nI mean, I make a conscious effort to.","ja":"なあ、人にどう見られるかとか、いい作品か\nダメな作品かとか、いちいち自分で検閲せずに\n楽しんで作ってみなよ。俺なんか意識してでも\nそうしようと努力してるじゃん","zh-Hans":"哎，别老想着别人会怎么看、这作品好不好，\n别老自我审查。试着享受创作本身嘛。\n你看我，就算得刻意提醒自己，\n也在努力这么做啊","zh-Hant":"欸，別老想著別人會怎麼看、這作品好不好，\n別一直自我審查。試著享受創作本身嘛。\n你看我，就算得刻意提醒自己，\n也在努力這麼做啊"},
    {"x":465,"y":176,"width":407,"size":26,"en":"So after all that time working like that,\nwhat are you doing now?","ja":"で、そうやって作ってきてさ、\n今、何やってんの？","zh-Hans":"那你一直这么创作，\n现在在干嘛呢？","zh-Hant":"那你一直這樣創作，\n現在在幹嘛？"},
    {"x":28,"y":488,"width":408,"size":26,"en":"No, no, I’m not being sarcastic.\nI’m genuinely curious.","ja":"いやいや、嫌味じゃなくてさ、\nほんとに気になって","zh-Hans":"不不，我没在挖苦你，\n我是真好奇","zh-Hant":"沒有沒有，我沒在酸你，\n我是真的好奇"},
    {"x":874,"y":488,"width":401,"size":26,"align":"end","en":"What? I can’t hear you.","ja":"え？ よく聞こえない","zh-Hans":"什么？听不清","zh-Hant":"蛤？聽不清楚"}
  ]},
  "0551": {height:900,mask:"masks/0551.png",
    original:"옛날 사람들한테 사실 신도 영혼도 의미도 없다고 울타리 부수고 아무데로나 갈 수 있게 해줬더니 길을 잃어버렸다고 질질 짰대 으 개시발 좆밥 나약한 새끼들 그리고 잃어버린 족쇄에 대한 향수가 만든 장르가 소설이래 죽어! 죽어! 죽어! 죽어!",
    lines:[
    {"x":26,"y":186,"width":410,"size":24,"en":"They say when people were told there was no\nGod, no soul, no meaning, and the fences came\ndown so they could go anywhere, they cried\nand cried about being lost.","ja":"昔の人って神も魂も意味もないんだって\n柵を壊してどこへでも行けるように\nしてやったら、道に迷ったって\nめそめそ泣いたんだって","zh-Hans":"听说以前的人啊，告诉他们其实没有神、\n没有灵魂、没有意义，拆了围栏，\n让他们想去哪儿就去哪儿，\n结果他们哭哭啼啼地说迷路了","zh-Hant":"聽說以前的人啊，告訴他們其實沒有神、\n沒有靈魂、沒有意義，拆了圍欄，\n讓他們想去哪就去哪，\n結果他們哭哭啼啼地說迷路了"},
    {"x":438,"y":413,"width":175,"size":22,"align":"end","en":"Ugh, what a bunch\nof fucking pussies.","ja":"うわ、クッソ雑魚。\n軟弱な奴らだな","zh-Hans":"操，真他妈废物，\n一群软蛋","zh-Hant":"幹，有夠他媽的廢，\n一群孬種"},
    {"x":465,"y":185,"width":411,"size":24,"en":"And apparently it was nostalgia for those lost\nshackles that gave birth to the novel.","ja":"で、失った足かせへの郷愁から生まれた\nジャンルが小説なんだって","zh-Hans":"听说正是对那些失去的枷锁的怀念，\n催生了小说这一体裁","zh-Hant":"聽說正是對那些失去的枷鎖的懷念，\n催生了小說這種文體"},
    {"x":34,"y":505,"width":172,"size":28,"en":"Die! Die!","ja":"死ね！死ね！","zh-Hans":"去死！去死！","zh-Hant":"去死！去死！"},
    {"x":677,"y":501,"width":169,"size":28,"align":"middle","en":"Die! Die!","ja":"死ね！死ね！","zh-Hans":"去死！去死！","zh-Hant":"去死！去死！"}
  ]},
  "0567": {height:900,mask:"masks/0567.png",
    original:"아냐 이건 볼 수도 기술할 수도 없으나 분명히 존재함을 알고 있는 어떤 상을 보려고 아주 더러운 거울을 닦아낸 먼지 묻은 휴지들이지 하지만 남들이 보는 건 그 계속된 시도의 흔적이고 혹시 표면이 드러났더래도 정작 거기 비치는 게 뭔진 절대 알 수 없어",
    lines:[
    {"x":25,"y":183,"width":412,"size":24,"en":"No. There’s an image I can’t see or describe,\nbut I know it’s there.","ja":"違うよ。見ることも言葉で表すことも\nできないけど、確かにあるとわかってる","zh-Hans":"不是。有个影像，我看不见也描述不了，\n却知道它确实存在","zh-Hant":"不是。有個影像，我看不見也描述不出來，\n卻知道它確實存在"},
    {"x":465,"y":183,"width":409,"size":23,"en":"These are the dusty tissues I used to wipe a\nfilthy mirror, trying to see that image.","ja":"そんな像を見ようと汚れきった鏡を拭いた、\n埃まみれのティッシュだよ、これは","zh-Hans":"这些是为了看见那个影像，擦那面脏透了的\n镜子用过的、沾满灰尘的纸巾","zh-Hant":"這些是為了看見那個影像，擦那面髒透了的\n鏡子用過的、沾滿灰塵的面紙"},
    {"x":25,"y":494,"width":410,"size":25,"en":"But all anyone else sees are the traces\nof one attempt after another.","ja":"でも他人に見えるのは\n何度もそうやって試みた跡だけで","zh-Hans":"别人看到的，却只是我一次次\n尝试留下的痕迹","zh-Hant":"別人看到的，卻只是我一次次\n嘗試留下的痕跡"},
    {"x":465,"y":493,"width":411,"size":24,"en":"Even if I got down to the surface, they’d\nnever know what it actually reflected.","ja":"たとえ鏡の表面が出てきたとしても、\nそこに何が映ってるかは絶対にわからない","zh-Hans":"就算镜面露了出来，他们也绝不可能知道\n里面映出的究竟是什么","zh-Hant":"就算鏡面露了出來，他們也絕不可能知道\n裡面映出的究竟是什麼"}
  ]},
  "0601": {height:900,mask:"masks/0601.png",
    original:"말해봐 넌 가난이 부끄러워? 아니? 가난은 단지 불편한 거지 그건 내 의지도 아니잖아 근데 왜 재능이 없는 것은 부끄러워하는 거야? 두 둥 헉 맞아... 뭐가 그렇게 부끄러웠던 걸까 재능이란 건 내가 재능이 없는데도 추하게 계속 붙어있으려고 하는 거 ㄸ ㅣ 용ㅋ",
    lines:[
    {"x":27,"y":171,"width":405,"size":23,"en":"Tell me, are you ashamed of being poor?","ja":"ねえ、貧乏なのって恥ずかしい？","zh-Hans":"你说，你觉得穷丢人吗？","zh-Hant":"你說，你覺得窮很丟臉嗎？"},
    {"x":435,"y":395,"width":319,"size":23,"align":"end","en":"No? It’s just inconvenient.\nI didn’t choose to be poor.","ja":"別に？ 不便なだけだよ。\nなりたくてなったわけじゃないし","zh-Hans":"不啊？穷只是不方便而已，\n又不是我自己想穷的","zh-Hant":"不會啊？窮只是不方便而已，\n又不是我自己想窮的"},
    {"x":467,"y":170,"width":409,"size":22,"en":"Then why are you ashamed of having no talent?","ja":"じゃあ、才能がないのはなんで恥ずかしいの？","zh-Hans":"那你为什么觉得没天赋就丢人？","zh-Hant":"那你為什麼覺得沒天分就丟臉？"},
    {"x":806,"y":342,"width":99,"size":20,"align":"middle","angle":-11,"en":"Dun","ja":"ド","zh-Hans":"咚","zh-Hant":"咚"},
    {"x":844,"y":388,"width":64,"size":20,"align":"middle","angle":-11,"en":"DUN","ja":"ドン","zh-Hans":"咚","zh-Hant":"咚"},
    {"x":33,"y":482,"width":404,"size":23,"en":"Oh! Right… What was I so ashamed of?\nIt’s not like I chose to—","ja":"はっ、そうか…何があんなに恥ずかしかったんだ。\n才能なんて僕が…","zh-Hans":"啊，对啊……我到底在丢什么人呢？\n天赋这种事又不是我……","zh-Hant":"啊，對耶……我到底在丟什麼臉？\n天分這種事又不是我……"},
    {"x":466,"y":481,"width":410,"size":23,"en":"Pathetically clinging to it despite having\nno talent.","ja":"才能もないのに、みっともなく\nしがみつこうとしてることだ","zh-Hans":"明明没天赋，还死皮赖脸地\n赖着不肯走这件事","zh-Hant":"明明沒天分，還死皮賴臉地\n賴著不肯走這件事"},
    {"x":853,"y":719,"width":123,"size":23,"align":"end","en":"Boing lol","ja":"ズコーｗ","zh-Hans":"啊这 哈","zh-Hant":"登愣 哈"}
  ]},
  "0626": {height:900,mask:"masks/0626.png",
    original:"기호보다 작은 세계를 우리는 어떻게 인지할까 너무 미세해서 관찰되지 않는 세계 그물을 빠져나가는 것들 어쩌면 생각을 떠올리는 행위 그 관찰 자체가 야만적이고 파괴적인 건지도 몰라 아마도 그 점진적인 파괴가 우리가 늙고 죽을 때까지 스스로에게 하는 짓인 거야",
    lines:[
    {"x":29,"y":167,"width":405,"size":24,"en":"How do we perceive a world smaller than\na symbol?","ja":"記号より小さな世界を僕らはどうやって\n認識するんだろう","zh-Hans":"比符号还小的世界，我们要怎么感知？","zh-Hant":"比符號還小的世界，我們要怎麼感知？"},
    {"x":469,"y":167,"width":404,"size":24,"en":"A world too fine to observe.\nThe things that slip through the net.","ja":"微細すぎて観察できない世界。\n網の目をすり抜けていくものを","zh-Hans":"细微到无法观察的世界。\n那些从网眼里漏出去的东西","zh-Hant":"細微到無法觀察的世界。\n那些從網眼裡漏出去的東西"},
    {"x":29,"y":479,"width":407,"size":24,"en":"Maybe the very act of bringing a thought\nto mind, of observing it, is brutal\nand destructive.","ja":"ひょっとすると考えを思い浮かべる行為、\nその観察自体が野蛮で破壊的なこと\nなのかもしれない","zh-Hans":"或许，心里浮现一个念头这个动作，\n这种观察本身，就是野蛮的，\n是有破坏性的","zh-Hant":"或許，在腦中浮現一個念頭這個動作，\n這種觀察本身，就是野蠻的，\n是有破壞性的"},
    {"x":466,"y":478,"width":407,"size":24,"en":"Maybe that slow destruction is what we do to\nourselves until we grow old and die.","ja":"たぶん僕らは年老いて死ぬまで自分自身を\nそうやって少しずつ壊してるんだ","zh-Hans":"也许我们就是这样一点点地破坏自己，\n直到老去，死去","zh-Hant":"也許我們就是這樣一點一點地破壞自己，\n直到老去，死去"}
  ]},
  "0670": {height:704.375,mask:"masks/0670.png",
    original:"넌 존재만으로도 사랑 받을 가치가 있단다... 하지만 아무도 절 좋아하지 않는걸요 가치가 있다고 씹새야. 사랑해준다는 말이 아니고 말귀 존나 못 알아처먹네 그러니까 사랑을 못 받지 그만 질질 짜라는 뜻인 걸 모르겠니? 돌려 말하면 이해를 못 해?",
    lines:[
    {"x":29,"y":78,"width":409,"size":25,"en":"You deserve love just for being you…","ja":"君はいるだけで愛される価値があるんだよ…","zh-Hans":"你光是存在，就值得被爱啊……","zh-Hant":"你光是存在，就值得被愛啊……"},
    {"x":464,"y":79,"width":409,"size":25,"en":"But nobody even likes me.","ja":"でも誰も僕のこと好きじゃないんです","zh-Hans":"可是谁都不喜欢我啊","zh-Hant":"可是根本沒人喜歡我啊"},
    {"x":30,"y":385,"width":407,"size":22,"en":"I said you DESERVE it, asshole. I didn’t say\nI’d love you.","ja":"価値があるっつったんだよ、クソが。愛してやる\nとは言ってない","zh-Hans":"我说的是你值得，傻逼。\n又没说我要爱你","zh-Hant":"我是說你值得，白痴。\n又沒說我要愛你"},
    {"x":464,"y":384,"width":410,"size":22,"en":"You’re so fucking dense. No wonder nobody\nloves you.","ja":"クソほど話が通じねえな。だから誰にも\n愛されねえんだよ","zh-Hans":"你他妈怎么听不懂人话？\n难怪没人爱你","zh-Hant":"你他媽是聽不懂人話喔？\n難怪沒人愛你"},
    {"x":465,"y":612,"width":408,"size":24,"en":"Couldn’t you tell I meant “Stop blubbering”?\nDo I have to spell it out?","ja":"もう泣くなって意味だってわかんない？\n遠回しに言うと通じないの？","zh-Hans":"听不出我是在叫你别哭哭啼啼了吗？\n说委婉点你就听不懂？","zh-Hant":"聽不出來我是叫你別再哭哭啼啼了嗎？\n講委婉一點就聽不懂？"}
  ]},
  "0692": {height:900,mask:"masks/0692.png",
    original:"이런 글을 읽었다. \"네 장미꽃을 그렇게 소중하게 만든 것은 그 꽃을 위해 네가 소비한 시간이야.\" 상대가 소중한 이유는, 정말 소중하기 때문이 아니라 자기가 들인 지난 시간들이 의미없어지는 것에 대한 두려움 때문이라고 상대가 누군지는 중요한 게 아니라는 듯이",
    lines:[
    {"x":27,"y":179,"width":409,"size":25,"en":"I read this once.\n“What made your rose so precious to you\nwas the time you spent on it.”","ja":"こんな一節を読んだ。\n「君のバラをそれほど大切なものにしたのは、\n君がそのバラのために費やした時間だよ」","zh-Hans":"我读到过这样一句话。\n“让你的玫瑰如此珍贵的，\n是你花在它身上的时间。”","zh-Hant":"我讀過這麼一句話。\n「讓你的玫瑰如此珍貴的，\n是你花在它身上的時間。」"},
    {"x":466,"y":179,"width":408,"size":25,"en":"As if you hold someone dear,\nnot because they really are dear to you,","ja":"相手が大切なのは、本当にその人が\n大切だからじゃなくて、","zh-Hans":"仿佛你珍惜一个人，并不是因为\n那个人真的值得你珍惜，","zh-Hant":"彷彿你珍惜一個人，並不是因為\n那個人真的值得你珍惜，"},
    {"x":29,"y":487,"width":409,"size":25,"en":"but because you’re afraid all the time\nyou’ve put in will come to nothing.","ja":"自分が今まで費やした時間が\n無意味になるのが怖いからだ、とでも\n言うように","zh-Hans":"而是因为你害怕自己过去投入的时间\n全都变得毫无意义。","zh-Hant":"而是因為你害怕自己過去投入的時間\n全都變得毫無意義。"},
    {"x":466,"y":488,"width":410,"size":26,"en":"As if it didn’t matter who they were.","ja":"相手が誰かなんて、どうでもいいみたいに","zh-Hans":"仿佛对方是谁，根本就不重要","zh-Hant":"彷彿對方是誰，根本就不重要"}
  ]},
  "1205": {height:900,mask:"masks/1205.png",
    original:"극단적 완벽주의자는 부자로 태어나지 않으면 그냥 죽고 다시 태어난다는 것 아시나요? 쨍그랑 쨍쨍그랑 명필은 붓을 가리지 않는다는 말은 속설이고 사실 명필일수록 붓을 가립니다 자신의 환경에 대한 불만을 품어본 적 있는 사람은 모두 완벽주의자입니다",
    lines:[
    {"x":25,"y":189,"width":412,"size":24,"en":"Did you know that if extreme perfectionists\naren’t born rich, they just die and get\nborn again?","ja":"極度の完璧主義者はお金持ちに生まれないと\nそのまま死んで生まれ直すって\nご存じですか？","zh-Hans":"你知道吗？极端的完美主义者如果没能\n投胎到有钱人家，就会干脆死掉，\n重新投胎。","zh-Hant":"你知道嗎？極端的完美主義者如果沒能\n投胎到有錢人家，就會乾脆死掉，\n重新投胎。"},
    {"x":436,"y":409,"width":112,"size":24,"align":"end","en":"CRASH\nKA-CRASH","ja":"ガシャン\nガシャーン","zh-Hans":"哐啷\n哐哐啷","zh-Hant":"哐啷\n哐哐啷"},
    {"x":465,"y":190,"width":410,"size":24,"en":"“Any brush will do for a master calligrapher.”\nThat’s a myth. The better the calligrapher,\nthe pickier they get.","ja":"「弘法筆を選ばず」は俗説です。\n実は名人ほど筆を選びます","zh-Hans":"“书法大家不挑笔”只是个传说。\n其实越是大家，越挑笔","zh-Hant":"「書法名家不挑筆」只是個傳說。\n其實越是名家，越挑筆"},
    {"x":25,"y":500,"width":410,"size":25,"en":"Anyone who’s ever been unhappy\nwith their circumstances","ja":"自分の置かれた環境に不満を\n抱いたことのある人は","zh-Hans":"凡是对自己的处境有过不满的人，","zh-Hant":"凡是對自己的處境有過不滿的人，"},
    {"x":464,"y":500,"width":410,"size":26,"en":"is a perfectionist.","ja":"全員、完璧主義者です","zh-Hans":"全都是完美主义者","zh-Hant":"全都是完美主義者"}
  ]},
  "1213": {height:900,mask:"masks/1213.png",
    original:"바퀴벌레는 인간의 역사보다 몇백 배는 오래됐는데 그렇다고 바퀴벌레는 오래된 전통이라 없애는 건 불가능하다며 지구의 본능이라고 방에 바퀴벌레 나오면 그냥 함께 살아가진 않지요 바퀴벌레를 죽이는 것이 단순한 살생이 아니라 거대한 메타포인 이유입니다",
    lines:[
    {"x":28,"y":183,"width":408,"size":24,"en":"Roaches have been around hundreds of times\nas long as humans have.","ja":"ゴキブリの歴史は人類の歴史の\n何百倍も長いんですが","zh-Hans":"蟑螂的历史比人类的历史\n长了几百倍","zh-Hant":"蟑螂的歷史比人類的歷史\n長了幾百倍"},
    {"x":464,"y":183,"width":410,"size":24,"en":"Still, you wouldn’t say, “Roaches are an ancient\ntradition. You can’t just get rid of them.","ja":"だからといって「ゴキブリは古くからの\n伝統だからなくすのは不可能だ、","zh-Hans":"可你也不会说“蟑螂是古老的传统，\n根本不可能消灭，","zh-Hant":"可你也不會說「蟑螂是古老的傳統，\n根本不可能消滅，"},
    {"x":27,"y":492,"width":410,"size":23,"en":"It’s the Earth’s instinct,” and just live with one\nif it turned up in your room, would you?","ja":"地球の本能だ」なんて言って、部屋に出た\nゴキブリとそのまま一緒に暮らしませんよね","zh-Hans":"这是地球的本能”，就这么跟房间里\n冒出来的蟑螂一起过日子吧？","zh-Hant":"這是地球的本能」，就這樣跟房間裡\n冒出來的蟑螂一起過日子吧？"},
    {"x":465,"y":492,"width":409,"size":24,"en":"That’s why killing a roach is more than taking\na life. It’s one gigantic metaphor.","ja":"ゴキブリを殺すことが単なる殺生にとどまらず、\n壮大なメタファーでもあるのはそのためです","zh-Hans":"所以，打死一只蟑螂不只是杀生，\n更是一个宏大的隐喻","zh-Hant":"所以，打死一隻蟑螂不只是殺生，\n更是一個宏大的隱喻"}
  ]},
  "1227": {height:900,mask:"masks/1227.png",
    original:"우리 육체는 영혼의 안식처가 아니라 배움과 성장을 위한 경험의 장소래 그럼 지금 내가 겪는 고통은 영혼이 성장하는 중인 건가? 핫둘 음... 아니. 니 육체는 영혼이 조기퇴소했어 커리큘럼이 후져서 다른 몸으로 갔대 니 고통에 딱히 의미 없어",
    lines:[
    {"x":25,"y":183,"width":411,"size":23,"en":"They say the body’s no rest stop for the soul.\nIt’s where it learns and grows by living.","ja":"肉体は魂の安息の地じゃなくて、\n経験を通じて学び成長する場なんだって","zh-Hans":"听说肉体不是灵魂的安身之处，\n而是让它通过体验学习和成长的地方","zh-Hant":"聽說肉體不是靈魂的安身之處，\n而是讓它透過體驗學習和成長的地方"},
    {"x":469,"y":186,"width":405,"size":24,"en":"So all this pain I’m going through right now…\nis that my soul growing?","ja":"じゃあ今のこの苦しみは、僕の魂が\n成長してるってこと？","zh-Hans":"那我现在受的这些苦，\n就是我的灵魂在成长吗？","zh-Hant":"那我現在吃的這些苦，\n就是我的靈魂在成長嗎？"},
    {"x":764,"y":351,"width":111,"size":22,"en":"One, two!","ja":"いち、に！","zh-Hans":"一、二！","zh-Hant":"一、二！"},
    {"x":26,"y":495,"width":410,"size":24,"en":"Uh… No. Your soul dropped out early.","ja":"うーん…いや、君の魂ならとっくにその体を\n中退したよ","zh-Hans":"呃……不是。你的灵魂已经从你身体里\n提前退学了","zh-Hant":"呃……不是。你的靈魂已經從你身體裡\n提早退學了"},
    {"x":467,"y":493,"width":135,"size":20,"en":"The curriculum\nsucked, so it\nswitched bodies.\nYour pain doesn’t\nmean anything\nin particular.","ja":"カリキュラムが\nひどくて別の\n体に移ったって。\n君の苦しみに\n特に意味は\nないよ","zh-Hans":"课程太烂，\n它转到别的\n身体去了。\n你受的苦\n没什么特别的\n意义","zh-Hant":"課程太爛，\n它轉到別的\n身體去了。\n你吃的苦\n沒什麼特別的\n意義"}
  ]},
  "1240": {height:900,mask:"masks/1240.png",
    original:"어차피 죽일 바퀴벌레라면 보내기 전 가장 맛있는 식사 한 끼 대접으로 죄책감을 덜어보세요 가장 많은 바퀴들이 죽기 전에 선택한 바로 그 동물복지 살충제 사형수의 마지막 식사",
    lines:[
    {"x":34,"y":183,"width":399,"size":25,"en":"If you’re going to kill that roach anyway,","ja":"どうせ殺すゴキブリなら","zh-Hans":"反正这只蟑螂都要死在你手上，","zh-Hant":"反正這隻蟑螂都要死在你手上，"},
    {"x":464,"y":184,"width":403,"size":24,"en":"ease your guilt by treating it to the meal\nof a lifetime before you send it off.","ja":"見送る前にとびきりのごちそうでもてなして、\n罪悪感を軽くしませんか","zh-Hans":"何不在送它上路前请它吃顿最美味的大餐，\n减轻一点负罪感呢？","zh-Hant":"何不在送牠上路前請牠吃頓最美味的大餐，\n減輕一點罪惡感呢？"},
    {"x":464,"y":488,"width":402,"size":23,"en":"The humane insecticide more roaches choose\nbefore they die than any other.","ja":"死ぬ前に選んだゴキブリの数、堂々の第１位。\nあの動物福祉に配慮した殺虫剤","zh-Hans":"最多蟑螂临死前选择的那款\n动物福利杀虫剂","zh-Hant":"最多蟑螂臨死前選用的那款\n動物福利殺蟲劑"},
    {"x":742,"y":616,"width":88,"size":18,"align":"middle","angle":-38,"weight":700,"en":"Death Row\nLast Meal","ja":"死刑囚の\n最後の晩餐","zh-Hans":"死囚的\n最后一餐","zh-Hant":"死囚的\n最後一餐"}
  ]},
  "1245": {height:900,mask:"masks/1245.png",
    original:"짐승들이 다른 개체들과 먹이나 영역 다툼을 하며 언어가 없이도 나와 남을 철저히 분리시키고 있는 것을 보면 로고스(Logos)가 연속적인 우주 안에서 분리의 세계를 만들었다고 보기는 어렵다 이미 우리의 존재 자체가 파편인 것이다 분열은 나의 숙명",
    lines:[
    {"x":34,"y":186,"width":405,"size":24,"en":"When I see animals fight one another over\nfood or territory,","ja":"獣たちが他の個体と餌や縄張りを\n争いながら","zh-Hans":"看到野兽为了食物或地盘\n与其他个体争斗，","zh-Hant":"看到野獸為了食物或地盤\n與其他個體爭鬥，"},
    {"x":465,"y":186,"width":402,"size":24,"en":"drawing such a firm line between self and\nother without even having language,","ja":"言葉もないのに自分と他者を徹底して\n区別しているのを見ると","zh-Hans":"即使没有语言也把自我与他者\n分得一清二楚，","zh-Hant":"即使沒有語言也把自我與他者\n分得一清二楚，"},
    {"x":34,"y":489,"width":403,"size":24,"en":"I find it hard to believe that Logos carved\na world of separate things out of a\ncontinuous universe.","ja":"連続した宇宙の中に分離の世界を作ったのが\nロゴス（Logos）だとは\n考えにくい","zh-Hans":"就很难认为是逻各斯（Logos）在连续的\n宇宙中创造了一个彼此分离的世界","zh-Hant":"就很難認為是邏各斯（Logos）在連續的\n宇宙中創造了一個彼此分離的世界"},
    {"x":463,"y":489,"width":405,"size":24,"en":"Our very existence is already fragmentary.","ja":"僕らの存在自体がすでに断片なのだ","zh-Hans":"我们的存在本身就已经是碎片了","zh-Hant":"我們的存在本身就已經是碎片了"},
    {"x":735,"y":645,"width":109,"size":21,"align":"middle","en":"Division is\nmy destiny","ja":"分裂は\n我が宿命","zh-Hans":"分裂是\n我的宿命","zh-Hant":"分裂是\n我的宿命"}
  ]},
  "1274": {height:900,mask:"masks/1274.png",
    original:"여기 창작지원금이 있습니다 받으시겠습니까? 네 그렇다면 당신은 방금 한 생명이 추운 겨울을 지낼 수 있는 기회를 뺏고 죽였습니다 I NEED YOUR HELP 심판의 날이 곧 오리라",
    lines:[
    {"x":34,"y":183,"width":404,"size":25,"en":"Here’s an arts grant.\nWill you accept it?","ja":"ここに創作助成金があります。\n受け取りますか？","zh-Hans":"这里有一笔创作补助金。\n您要接受吗？","zh-Hant":"這裡有一筆創作補助金。\n您要接受嗎？"},
    {"x":466,"y":182,"width":295,"size":26,"en":"Yes.","ja":"はい","zh-Hans":"要","zh-Hant":"要"},
    {"x":34,"y":487,"width":403,"size":24,"en":"Then you’ve just robbed someone of their\nchance to survive the winter. You’ve\nkilled them.","ja":"ではあなたは今、一人の人間から\n寒い冬を越す機会を奪い、\n殺しました","zh-Hans":"那么您刚才夺走了一条生命熬过寒冬的\n机会，杀死了这个人。","zh-Hant":"那麼您剛才奪走了一個人熬過寒冬的\n機會，殺了這個人。"},
    {"x":230,"y":696,"width":73,"size":16,"align":"middle","weight":700,"en":"I NEED\nYOUR HELP","ja":"助けて\nください","zh-Hans":"请帮\n帮我","zh-Hant":"請幫\n幫我"},
    {"x":465,"y":489,"width":402,"size":25,"en":"Judgment Day is at hand.","ja":"裁きの日は近い","zh-Hans":"审判之日将至","zh-Hant":"審判之日將至"}
  ]},
  "1303": {height:941.25,mask:"masks/1303.png",
    original:"후... 그래 세상아 덤벼라 활짝 투닥투닥 투닥투닥 휘잉",
    lines:[
    {"x":303,"y":219,"width":131,"size":23,"en":"Phew… Okay.","ja":"ふう…よし","zh-Hans":"呼……好","zh-Hant":"呼……好"},
    {"x":465,"y":51,"width":392,"size":25,"en":"Bring it on, world.","ja":"さあ来い、世界。","zh-Hans":"世界，放马过来吧","zh-Hant":"世界，放馬過來吧"},
    {"x":515,"y":215,"width":65,"size":20,"en":"FWOOP","ja":"バッ","zh-Hans":"唰","zh-Hant":"唰"},
    {"x":780,"y":448,"width":114,"size":21,"align":"middle","angle":8,"en":"WHAP THUD","ja":"ボカスカ","zh-Hans":"乒乒乓乓","zh-Hant":"乒乒乓乓"},
    {"x":535,"y":601,"width":115,"size":21,"align":"middle","angle":8,"en":"WHAP THUD","ja":"ボカスカ","zh-Hans":"乒乒乓乓","zh-Hant":"乒乒乓乓"},
    {"x":736,"y":854,"width":126,"size":24,"en":"Whooo…","ja":"ヒュウ…","zh-Hans":"呼——","zh-Hant":"呼——"}
  ]},
  "1312": {height:900,mask:"masks/1312.png",
    original:"우리가 약육강식의 사회를 살아가는 이유 다른 생명의 약육강식은 외면하고 진정한 자연보호 전략은 '그냥 내버려 두기' 심지어 그를 통해 이득을 얻고 있기 때문 진심으로 평등사회를 원하기는 한 거니?",
    lines:[
    {"x":36,"y":188,"width":399,"size":25,"en":"Why do we live in a society where the strong\nprey on the weak?","ja":"僕らが弱肉強食の社会で生きている\n理由","zh-Hans":"我们为什么生活在一个弱肉强食的社会里","zh-Hant":"我們為什麼活在一個弱肉強食的社會裡"},
    {"x":465,"y":188,"width":401,"size":23,"en":"We look away when it happens to other species.","ja":"他の生き物の弱肉強食には目をつぶり、","zh-Hans":"因为我们对其他生物之间的弱肉强食视而不见，","zh-Hant":"因為我們對其他生物之間的弱肉強食視而不見，"},
    {"x":743,"y":316,"width":243,"size":21,"align":"middle","en":"How best to protect nature?","ja":"真の自然保護戦略は","zh-Hans":"真正的自然保护策略是","zh-Hant":"真正的自然保育策略是"},
    {"x":743,"y":349,"width":242,"size":28,"align":"middle","en":"“Leave it alone.”","ja":"「ほっとくこと」","zh-Hans":"“别管它”","zh-Hant":"「別插手」"},
    {"x":36,"y":492,"width":397,"size":24,"en":"We even profit from it. That’s why.","ja":"それどころか、そこから利益まで\n得ているから","zh-Hans":"甚至还从中获利","zh-Hant":"甚至還從中獲利"},
    {"x":464,"y":491,"width":402,"size":24,"en":"Do you really even want an equal society?","ja":"本気で平等な社会を望んでるの？","zh-Hans":"你真的想要一个平等的社会吗？","zh-Hant":"你真的想要一個平等的社會嗎？"}
  ]},
  "1410": {height:900,mask:"masks/1410.png",
    original:"무지성으로 동조하는 사람들 덕분에 이 사회가 그나마의 안정성이라도 갖는다는 것 Yes! Yes! Yes! No...Yes!! Yes! Yes! Yes! 누가 돈이 없어서 굶어 죽었을 때 슬퍼는 하지만 부자를 죽여야 한다는 생각까진 못하는 우리가 이 사회를 지키는 트루 히어로라는 것",
    lines:[
    {"x":35,"y":187,"width":401,"size":24,"en":"What little stability this society has, it owes\nto people who mindlessly agree with\neverything.","ja":"この社会がかろうじて安定しているのは、\n何も考えずに同調する人たちがいる\nおかげだってこと","zh-Hans":"这个社会能有那么一点稳定，\n全靠那些无脑附和的人","zh-Hant":"這個社會能有那麼一點安定，\n全靠那些無腦附和的人"},
    {"x":134,"y":291,"width":27,"size":13,"align":"middle","en":"Yes!","ja":"はい!","zh-Hans":"对！","zh-Hant":"對！"},
    {"x":171,"y":270,"width":38,"size":18,"align":"middle","en":"Yes!","ja":"はい!","zh-Hans":"对！","zh-Hant":"對！"},
    {"x":207,"y":291,"width":26,"size":13,"align":"middle","en":"Yes!","ja":"はい!","zh-Hans":"对！","zh-Hant":"對！"},
    {"x":244,"y":268,"width":51,"size":12,"align":"middle","en":"No...Yes!!","ja":"いや…はい!!","zh-Hans":"不…对!!","zh-Hant":"不…對!!"},
    {"x":282,"y":291,"width":26,"size":13,"align":"middle","en":"Yes!","ja":"はい!","zh-Hans":"对！","zh-Hant":"對！"},
    {"x":318,"y":269,"width":38,"size":18,"align":"middle","en":"Yes!","ja":"はい!","zh-Hans":"对！","zh-Hant":"對！"},
    {"x":356,"y":291,"width":26,"size":13,"align":"middle","en":"Yes!","ja":"はい!","zh-Hans":"对！","zh-Hant":"對！"},
    {"x":464,"y":187,"width":403,"size":24,"en":"When someone’s too poor to eat and\nstarves to death,","ja":"誰かがお金がなくて餓死した時、","zh-Hans":"有人因为没钱而活活饿死时，","zh-Hant":"有人因為沒錢而活活餓死時，"},
    {"x":35,"y":492,"width":401,"size":24,"en":"we feel sad, but it never occurs to us that\nwe should kill the rich.","ja":"悲しみはしても、金持ちを殺すべきだと\nまでは考えが及ばない僕らこそが、","zh-Hans":"我们会难过，却想不到应该杀掉有钱人。","zh-Hant":"我們會難過，卻想不到應該殺掉有錢人。"},
    {"x":464,"y":491,"width":402,"size":24,"en":"We’re the true heroes keeping society safe.","ja":"この社会を守る真のヒーローだってこと","zh-Hans":"这样的我们，才是守护社会的真英雄","zh-Hant":"這樣的我們，才是守護社會的真英雄"}
  ]},
  "1485": {height:900.62543,mask:"masks/1485.png",
    original:"스스로를 그만 미워해! 파바바박 꽈악 우뚝- 나도 사실... 자 이제 다시 미워해 둘셋- 넌 너무 리듬이 단조로워",
    lines:[
    {"x":437,"y":192,"width":229,"size":23,"align":"end","en":"Stop hating yourself!","ja":"自分を嫌うのはやめろ！","zh-Hans":"别再恨自己了！","zh-Hant":"別再恨自己了！"},
    {"x":40,"y":222,"width":126,"size":20,"en":"BAMBAMBAM","ja":"ババババッ","zh-Hans":"砰砰砰砰","zh-Hant":"砰砰砰砰"},
    {"x":329,"y":436,"width":76,"size":18,"align":"end","en":"CLENCH","ja":"ギュッ","zh-Hans":"攥紧","zh-Hant":"握緊"},
    {"x":495,"y":255,"width":58,"size":21,"en":"Halt","ja":"ピタッ","zh-Hans":"一顿","zh-Hant":"一頓"},
    {"x":34,"y":494,"width":129,"size":22,"en":"Actually, I…","ja":"僕も実は…","zh-Hans":"其实我也……","zh-Hant":"其實我也……"},
    {"x":438,"y":493,"width":209,"size":22,"align":"end","en":"Okay, hate yourself again.","ja":"はい、また嫌って","zh-Hans":"好，继续恨自己","zh-Hant":"好，繼續恨自己"},
    {"x":343,"y":669,"width":93,"size":19,"en":"Two, three—","ja":"に、さんっ","zh-Hans":"二、三——","zh-Hant":"二、三——"},
    {"x":868,"y":493,"width":251,"size":22,"align":"end","en":"Your rhythm’s too repetitive.","ja":"君、リズムが単調すぎるよ","zh-Hans":"你的节奏太单调了","zh-Hant":"你的節奏太單調了"}
  ]},
  "0399": {height:900,mask:"masks/0399.png",
    original:"불쌍한 사람은 없다 영곤이 배고파요 빵사주세요 각자 자기 역할을 맡은 것뿐이지 영곤이 배고파요 빵사주세요 그렇게 생각하자 그냥 내 자리나 잘 지켜야지",
    lines:[
    {"x":27,"y":182,"width":406,"size":28,"en":"There’s no one to feel sorry for.","ja":"かわいそうな人なんていない","zh-Hans":"没有谁是可怜的","zh-Hant":"沒有誰是可憐的"},
    {"x":230,"y":374,"width":99,"size":18,"align":"middle","angle":-4,"weight":700,"en":"Yeong-gon’s\nhungry.\nPlease buy\nme bread.","ja":"ヨンゴンは\nお腹ぺこぺこ\nパンを買って\nください","zh-Hans":"英坤饿了\n请给我\n买个面包","zh-Hant":"英坤餓了\n請幫我\n買個麵包"},
    {"x":466,"y":184,"width":409,"size":27,"en":"We’re all just playing our parts.","ja":"みんなそれぞれの役を演じてるだけだ","zh-Hans":"大家不过是在扮演各自的角色罢了","zh-Hant":"大家不過是在扮演各自的角色罷了"},
    {"x":581,"y":352,"width":51,"size":11.5,"align":"middle","angle":-4,"weight":700,"en":"Yeong-gon’s\nhungry.\nPlease buy\nme bread.","ja":"ヨンゴンは\nお腹ぺこぺこ\nパンを買って\nください","zh-Hans":"英坤饿了\n请给我\n买个面包","zh-Hant":"英坤餓了\n請幫我\n買個麵包"},
    {"x":30,"y":493,"width":405,"size":28,"en":"I’ll just tell myself that.","ja":"そういうことにしとこう","zh-Hans":"我就这么想好了","zh-Hant":"我就這麼想好了"},
    {"x":468,"y":493,"width":405,"size":28,"en":"I’d better hold on to my own spot.","ja":"自分の居場所だけは守らなきゃ","zh-Hans":"我还是守好自己的位置吧","zh-Hant":"我還是守好自己的位子吧"}
  ]},
  "0030": {height:721.875,mask:"masks/0030.png",
    original:"옆에 있는 사람과는 서로 가진 모든 손가락을 이어 붙이려 내 손가락을 깎아내든 상대 손가락을 찢어버리든 처절하게 노력했지만 여전히 짝을 찾지 못한 한 손가락의 존재가 너무 무서울 만큼 용납이 되지 않았다 내 손가락은 점점 뭉개져갔다 아무와도 이어질 수가 없을 만큼",
    lines:[
    {"x":27,"y":80,"width":414,"size":23,"en":"I tried desperately to match my fingers\nup with the other person’s, one by one,\nwhittling mine down, even splitting\ntheirs apart. But","ja":"隣の人とお互いの指を一本残らず\nつなぎたくて、自分の指を削ったり\n相手の指を引き裂いたりして\n必死に頑張ったけど","zh-Hans":"为了和身边的人把彼此的手指\n一根不落地接在一起，我拼了命，\n哪怕削掉自己的指头，\n哪怕撕开对方的指头。可","zh-Hant":"為了和身邊的人把彼此的手指\n一根不漏地接在一起，我拚了命，\n哪怕削掉自己的指頭，\n哪怕撕開對方的指頭。可是"},
    {"x":467,"y":81,"width":408,"size":23,"en":"one finger still had no match.\nIt scared me how utterly unbearable\nthat was.","ja":"それでも一本だけ相手のいない指が\nあることが、自分でも怖いほど\n許せなかった","zh-Hans":"还是有一根手指没配上对。\n我有多容不下它，连我自己\n都害怕","zh-Hant":"還是有一根手指沒配成對。\n我有多容不下它，連我自己\n都害怕"},
    {"x":27,"y":391,"width":410,"size":24,"en":"My fingers slowly turned to pulp","ja":"私の指はだんだん潰れていった","zh-Hans":"我的手指渐渐烂成了一团","zh-Hant":"我的手指漸漸爛成了一團"},
    {"x":468,"y":395,"width":410,"size":24,"en":"until I couldn’t connect with anyone.","ja":"もう誰ともつながれないほどに","zh-Hans":"直到我再也没法和任何人相连","zh-Hant":"直到我再也沒法和任何人相連"}
  ]},
  "0038": {height:900,mask:"masks/0038.png",
    original:"아무것도 믿지 않는 사람들에게 세상은 아직 아름답다는 걸 알려주고 싶었어요 그들의 상처를.. 너는 그 사람들한테 길가다 우연히 주운 지갑 같은 건데 그거 가지고 사람들이 자기가 부자라고 생각하진 않잖아 잠깐 좋지만 달라지는 건 없고 돈만 빨리 빼서 갖다 버리고 싶지",
    lines:[
    {"x":25,"y":173,"width":413,"size":23,"en":"I wanted to show people who’d lost faith\nin everything that the world’s still beautiful.","ja":"何も信じてない人たちに、世界はまだ\n美しいんだって伝えたかったんです","zh-Hans":"我想让那些什么都不信了的人知道，\n这个世界依然很美好。","zh-Hant":"我想讓那些什麼都不信了的人知道，\n這個世界依然很美好。"},
    {"x":314,"y":411,"width":125,"size":21,"en":"Their\nwounds…","ja":"あの人たちの\n傷を…","zh-Hans":"他们的\n伤痛…","zh-Hant":"他們的\n傷痛…"},
    {"x":463,"y":173,"width":415,"size":22,"en":"To them you’re a wallet they happened\nto find on the street. Nobody picks one\nup and thinks, “Hey, I’m rich.”","ja":"あの人たちにとってお前は道でたまたま\n拾った財布みたいなもんだよ。財布拾って\n自分が金持ちだと思う奴はいないだろ","zh-Hans":"你对他们来说就像路上捡到的钱包。\n谁会因为捡了个钱包，\n就觉得自己是有钱人了？","zh-Hant":"你對他們來說就像路上撿到的皮夾。\n誰會因為撿了個皮夾，\n就覺得自己是有錢人了？"},
    {"x":440,"y":483,"width":411,"size":22,"align":"end","en":"Feels good for a bit. Nothing changes.","ja":"一瞬うれしいけど、何も変わらないし","zh-Hans":"高兴那么一会儿，什么都没变","zh-Hant":"高興那麼一下，什麼都沒變"},
    {"x":876,"y":484,"width":411,"size":22,"align":"end","en":"You just wanna grab the cash and ditch it.","ja":"さっさと金だけ抜いて捨てたいよな","zh-Hans":"就想赶紧把钱掏出来，把钱包扔了","zh-Hant":"只想趕快把錢抽出來，把皮夾扔了"}
  ]},
  "0046": {height:900,mask:"masks/0046.png",
    original:"랜선관계에 집착하는 찌질함의 원인은 현실에서 건강한 관계를 형성하지 못함이고 그건 사회성의 결핍 때문이지 딸깍 사회성의 결핍은 제대로 양육을 받지 못했기 때문이므로 언팔을 당했을 때 분노해야 할 대상은 바로 자신의 부모이다 딸깍 딸깍 49 팔로잉 47 팔로워 딸깍 딸깍 딸깍 딸깍 딸깍 왜!!! 벌컥",
    lines:[
    {"x":26,"y":184,"width":411,"size":22,"en":"The pathetic obsession with online\nrelationships stems from an inability to\nform healthy relationships in real life,\nwhich stems from a lack of social skills.","ja":"ネットの付き合いに執着するという\nみっともなさは、現実で健全な関係を\n築けないことに起因する。その原因は\n社会性の欠如だ","zh-Hans":"之所以会这么窝囊，死抓着网上的\n人际关系不放，是因为在现实中\n没法建立健康的人际关系。究其原因，\n是缺乏社交能力","zh-Hant":"之所以會這麼窩囊，死抓著網路上的\n人際關係不放，是因為在現實中\n沒法建立健康的人際關係。究其原因，\n是缺乏社交能力"},
    {"x":380,"y":420,"width":56,"size":19,"angle":8,"en":"click","ja":"カチッ","zh-Hans":"咔哒","zh-Hant":"喀噠"},
    {"x":464,"y":184,"width":413,"size":22,"en":"And since a lack of social skills stems\nfrom a poor upbringing, the proper target\nof rage at being unfollowed\nis one’s own parents.","ja":"社会性の欠如は、まともに育てて\nもらえなかったせいなので、フォローを\n外された時に怒りをぶつけるべき相手は\n自分の親である","zh-Hans":"而缺乏社交能力是因为从小没被教养好，\n所以被取关时，\n该把怒火对准的，\n正是自己的父母。","zh-Hant":"而缺乏社交能力是因為從小沒被教養好，\n所以被退追時，\n你該發火的對象正是\n自己的父母"},
    {"x":824,"y":397,"width":56,"size":19,"angle":8,"en":"click","ja":"カチッ","zh-Hans":"咔哒","zh-Hant":"喀噠"},
    {"x":817,"y":435,"width":56,"size":19,"angle":8,"en":"click","ja":"カチッ","zh-Hans":"咔哒","zh-Hant":"喀噠"},
    {"x":183,"y":570,"width":221,"size":21,"angle":12,"en":"49 Following   47 Followers","ja":"49 フォロー中　47 フォロワー","zh-Hans":"49 关注　 47 粉丝","zh-Hant":"49 追蹤中　 47 位跟隨者"},
    {"x":216,"y":696,"width":56,"size":19,"angle":8,"en":"click","ja":"カチッ","zh-Hans":"咔哒","zh-Hant":"喀噠"},
    {"x":241,"y":729,"width":56,"size":19,"angle":8,"en":"click","ja":"カチッ","zh-Hans":"咔哒","zh-Hant":"喀噠"},
    {"x":298,"y":719,"width":56,"size":19,"angle":8,"en":"click","ja":"カチッ","zh-Hans":"咔哒","zh-Hant":"喀噠"},
    {"x":360,"y":712,"width":56,"size":19,"angle":8,"en":"click","ja":"カチッ","zh-Hans":"咔哒","zh-Hant":"喀噠"},
    {"x":361,"y":751,"width":56,"size":19,"angle":8,"en":"click","ja":"カチッ","zh-Hans":"咔哒","zh-Hant":"喀噠"},
    {"x":469,"y":532,"width":220,"size":62,"weight":900,"en":"WHY!!!","ja":"なんで!!!","zh-Hans":"为什么!!!","zh-Hant":"為什麼!!!"},
    {"x":787,"y":546,"width":91,"size":37,"angle":-14,"weight":700,"en":"BAM","ja":"バンッ","zh-Hans":"砰","zh-Hant":"砰"}
  ]},
  "0091": {height:900,mask:"masks/0091.png",
    original:"백남준이 64번째 생일에 생일 축하 송을 거부하며 한 말 \"생일이면 으레 하는 것들이 얼마나 관습적인 건지 명심하세요. 조금 다르게 하세요.(Be a little different)\" 지 생일을 얼마나 더 챙겨주라는 건지 · · · 늙으면 그저 말조심 또 말조심 쉿-",
    lines:[
    {"x":28,"y":171,"width":412,"size":24,"en":"What Nam June Paik said on his 64th\nbirthday when he refused to let them\nsing “Happy Birthday”","ja":"ナムジュン・パイクが64歳の誕生日に\nバースデーソングを断って言った言葉","zh-Hans":"白南准过64岁生日时，\n拒绝大家唱生日歌，说了这么一番话","zh-Hant":"白南準過64歲生日時，\n拒絕大家唱生日快樂歌，說了這麼一番話"},
    {"x":466,"y":172,"width":409,"size":23,"en":"“Bear in mind how conventional all\nthose things we always do on birthdays\nare. Be a little different.”","ja":"「誕生日に決まってやることがいかに\n型どおりか、心に留めてください。\n少し違うことを。(Be a little different)」","zh-Hans":"“请记住，每逢生日照例要做的事\n有多么老套。来点不一样的吧。\n(Be a little different)”","zh-Hant":"「請記住，每逢生日照例要做的事\n有多麼老套。來點不一樣的吧。\n(Be a little different)」"},
    {"x":27,"y":484,"width":410,"size":24,"en":"How much more of a fuss does he want\nus to make over his birthday?","ja":"自分の誕生日、これ以上どうやって\n祝えってんだよ","zh-Hans":"他过个生日还想让人怎么伺候他啊","zh-Hant":"他過個生日還想要人家怎麼伺候他啊"},
    {"x":465,"y":483,"width":410,"size":22,"en":"When you get old, watch your mouth. Twice.","ja":"年取ったらとにかく口は慎め、慎め","zh-Hans":"人老了，说话可得慎之又慎","zh-Hant":"人老了，說話可得慎之又慎"},
    {"x":674,"y":568,"width":143,"size":36,"angle":-12,"en":"Shhh…","ja":"シーッ","zh-Hans":"嘘——","zh-Hant":"噓——"}
  ]},
  "0093": {height:900,mask:"masks/0093.png",
    original:"남에게 상처를 주지 마 너의 잘못은 뒤에서 몰래 던진 지우개 가루를 들켰다는 거야 찌른 게 뭔지, 언제 어디서 어떻게 찌른 건지 알지 못하고 단지 상처에서 피가 흐른다는 사실만을 인지하도록 하는 것. 그런 배려가 교양이고 예절이지 의도를 들키는 것은 부끄러운 거니까",
    lines:[
    {"x":26,"y":173,"width":407,"size":24,"en":"Don’t hurt people.","ja":"人を傷つけるな","zh-Hans":"别伤害别人","zh-Hant":"別傷害別人"},
    {"x":464,"y":173,"width":412,"size":22,"en":"Your mistake was getting caught flicking\neraser crumbs at them from behind.","ja":"お前の落ち度は、後ろからこっそり\n消しカスを投げたのがバレたことだ","zh-Hans":"你错就错在从背后偷偷朝人家扔\n橡皮屑，还被发现了","zh-Hant":"你錯就錯在從背後偷偷朝人家丟\n橡皮擦屑，還被發現了"},
    {"x":25,"y":482,"width":413,"size":22,"en":"Let them know only that they’re bleeding.\nThey should have no idea what cut them,\nor when, where or how. That kind of\nconsideration is the very essence of\nculture and good manners.","ja":"何に、いつ、どこで、どう刺されたかは\nわからず、ただ傷口から血が出ている\nことだけがわかるようにする。\nそういう気遣いが教養であり、礼儀だ","zh-Hans":"别让人知道是什么刺伤了自己，\n什么时候、在哪里、怎么刺的。\n只让人知道自己的伤口在流血。\n这份体贴就是教养，就是礼貌","zh-Hant":"別讓人知道是什麼刺傷了自己，\n什麼時候、在哪裡、怎麼刺的。\n只讓人知道自己的傷口在流血。\n這份體貼就是教養，就是禮貌"},
    {"x":465,"y":483,"width":411,"size":22,"en":"It’s embarrassing to let your intentions show.","ja":"わざとだってバレるのは恥ずかしいからね","zh-Hans":"毕竟被人看穿用心，多丢脸啊","zh-Hant":"畢竟被人看穿用心，多丟臉啊"}
  ]},
  "0094": {height:900,mask:"masks/0094.png",
    original:"자기 분야의 누군가가 재능이 없다고 구박하고 욕하지 마세요 언젠가 당신이 넘어질 때의 몰랑한 쿠션이기 때문입니다 그 사람의 존재는 당신이 받을 충격을 흡수해줄 것이에요 누군가가 밑을 깔아준다는 것의 소중함. 이제 아시겠죠? 포기하지 않고 그 자리를 지키도록 응원해주세요",
    lines:[
    {"x":25,"y":177,"width":414,"size":25,"en":"Please don’t put down or bad-mouth\nsomeone in your field for having no talent.","ja":"同じ業界の人を才能がないからと\nいじめたり悪く言ったりしないでください","zh-Hans":"请别因为同行没天分，\n就欺负人家、说人家坏话","zh-Hant":"請別因為同行沒天分，\n就欺負人家、說人家壞話"},
    {"x":464,"y":177,"width":414,"size":25,"en":"Someday, when you fall, they’ll be\nthe nice soft cushion you land on.","ja":"いつかあなたが転んだ時の\nふかふかのクッションですから","zh-Hans":"因为将来你摔倒时，\n人家就是你软乎乎的垫子","zh-Hant":"因為將來你跌倒時，\n人家就是你軟綿綿的墊子"},
    {"x":26,"y":488,"width":411,"size":25,"en":"Their very existence will absorb\nthe impact for you.","ja":"その人の存在が、あなたの受ける\n衝撃を吸収してくれるのです","zh-Hans":"光是那个人的存在，\n就能替你吸收冲击力","zh-Hant":"光是那個人的存在，\n就能替你吸收衝擊力"},
    {"x":465,"y":486,"width":410,"size":24,"en":"See how precious it is to have someone\nat the bottom? Cheer them on so they\nnever give up and stay right where\nthey are.","ja":"下に誰かいてくれるありがたみ、\nもうおわかりですね？\n諦めずにその位置を守ってくれるよう\n応援しましょう","zh-Hans":"现在知道有人垫底有多可贵了吧？\n请给人家加油打气，\n让人家别放弃，\n守住那个位置","zh-Hant":"現在知道有人墊底有多可貴了吧？\n請幫人家加油打氣，\n讓人家別放棄，\n守住那個位置"}
  ]},
  "0122": {height:900,mask:"masks/0122.png",
    original:"모두 꼼짝마 난 회피애착유형이다!! Dismissive-Avoidant 꺄악!! 꺄~~!! 꺅!!! 악!!! 꺄~~!! 꺅!! 꺅!!! 악!!! 꺄악!!",
    lines:[
    {"x":28,"y":171,"width":411,"size":24,"en":"Nobody move! I have avoidant attachment!!","ja":"全員動くな！ 俺は回避型愛着だぞ!!","zh-Hans":"都别动！我是回避型依恋！！","zh-Hant":"通通不准動！我是逃避型依附！！"},
    {"x":624,"y":318,"width":148,"size":26,"angle":-8,"en":"Dismissive\n-Avoidant","ja":"Dismissive\n-Avoidant","zh-Hans":"Dismissive\n-Avoidant","zh-Hant":"Dismissive\n-Avoidant"},
    {"x":51,"y":495,"width":90,"size":27,"angle":0,"en":"AAAH!!","ja":"キャア!!","zh-Hans":"啊啊!!","zh-Hant":"啊啊!!"},
    {"x":219,"y":492,"width":104,"size":27,"angle":8,"en":"AAAAH!!","ja":"キャ〜!!","zh-Hans":"啊～～!!","zh-Hant":"啊～～!!"},
    {"x":362,"y":544,"width":77,"size":27,"angle":7,"en":"EEK!!!","ja":"ギャッ!!!","zh-Hans":"呀!!!","zh-Hant":"呀!!!"},
    {"x":347,"y":649,"width":78,"size":27,"angle":17,"en":"AGH!!!","ja":"アッ!!!","zh-Hans":"啊!!!","zh-Hant":"啊!!!"},
    {"x":480,"y":508,"width":108,"size":27,"angle":7,"en":"AAAAH!!","ja":"キャ〜!!","zh-Hans":"啊～～!!","zh-Hant":"啊～～!!"},
    {"x":791,"y":485,"width":78,"size":27,"angle":12,"en":"EEK!!","ja":"キャッ!!","zh-Hans":"呀!!","zh-Hant":"呀!!"},
    {"x":794,"y":596,"width":73,"size":27,"angle":6,"en":"EEK!!!","ja":"ギャッ!!!","zh-Hans":"呀!!!","zh-Hant":"呀!!!"},
    {"x":482,"y":613,"width":78,"size":27,"angle":16,"en":"AGH!!!","ja":"アッ!!!","zh-Hans":"啊!!!","zh-Hant":"啊!!!"},
    {"x":685,"y":736,"width":96,"size":27,"angle":0,"en":"AAAH!!","ja":"キャア!!","zh-Hans":"啊啊!!","zh-Hant":"啊啊!!"}
  ]},
  "0143": {height:900,mask:"masks/0143.png",
    original:"이렇게 밑바닥까지 내려오며 몸서리치게 느낀 게 있다. 내가 아무것도 아닐 때 묻지도 않고 있어준 친구가 진짜라는 거 근데 그 친구는 내가 싫었다 내 진짜 친구가 저거라고? 내 원래 수준이 여기라고? 나는 그렇게 사람이 성공해야만 하는 이유를 하나 더 알게 되었다 벌떡",
    lines:[
    {"x":25,"y":167,"width":414,"size":21,"en":"Hitting rock bottom drove one thing home,\nright down to my bones. A friend who stood\nby me when I was nobody, no questions\nasked, was a true friend.","ja":"どん底まで落ちて、嫌というほど\n思い知った。何者でもない俺に、\n何も聞かず寄り添ってくれた友達が\n本当の友達なんだと","zh-Hans":"一路跌到谷底，有件事我算是刻骨铭心地\n体会到了。在我什么都不是的时候，\n什么都不问就陪在我身边的朋友，\n才是真朋友","zh-Hant":"一路跌到谷底，有件事我算是刻骨銘心地\n體會到了。在我什麼都不是的時候，\n什麼都不問就陪在我身邊的朋友，\n才是真朋友"},
    {"x":465,"y":170,"width":342,"size":23,"en":"Thing is, I didn’t like that friend.","ja":"でも俺はそいつが嫌いだった","zh-Hans":"可我讨厌那个朋友","zh-Hant":"可是我討厭那個朋友"},
    {"x":25,"y":481,"width":413,"size":23,"en":"THAT’S my true friend?\nIs this really my league?","ja":"あれが俺の本当の友達？\n俺って元々この程度？","zh-Hans":"那玩意儿是我的真朋友？\n我原来就这档次？","zh-Hant":"那傢伙是我的真朋友？\n我原來就這種水準？"},
    {"x":463,"y":480,"width":394,"size":23,"en":"And that’s how I found one more reason\nwhy you have to make it in life.","ja":"こうして俺は、人が成功しなければ\nならない理由をもう一つ知った","zh-Hans":"就这样，我又明白了一个\n人非得成功不可的理由","zh-Hant":"就這樣，我又明白了一個\n人非得成功不可的理由"},
    {"x":785,"y":701,"width":82,"size":20,"en":"SPRING","ja":"ガバッ","zh-Hans":"噌","zh-Hant":"唰"}
  ]},
  "0222": {height:900,mask:"masks/0222.png",
    original:"으그극 쾅쾅 스스로를 그만 괴롭혀 씨발롬아! 걘 그게 전부라고! 걔한테 뭘 더 바라는 거야? 더러운 자기착취자새끼 어 신자유주의의 오물! 퉤!",
    lines:[
    {"x":132,"y":210,"width":132,"size":30,"angle":-4,"en":"Nnngh","ja":"ぐぐぐっ","zh-Hans":"呃呃呃","zh-Hant":"呃呃呃"},
    {"x":349,"y":371,"width":91,"size":27,"angle":-22,"weight":700,"en":"BAM BAM","ja":"ガンガン","zh-Hans":"咣咣","zh-Hant":"砰砰"},
    {"x":464,"y":186,"width":412,"size":23,"en":"Quit beating yourself up, you motherfucker!","ja":"自分を痛めつけんのやめろクソ野郎！","zh-Hans":"别他妈再折磨自己了，你个王八蛋！","zh-Hant":"別再折磨自己了，幹你娘！"},
    {"x":26,"y":497,"width":412,"size":23,"en":"That’s all he’s got! What more do you\nwant from him?","ja":"こいつはこれで精一杯なんだよ！\nこれ以上何を望むんだ？","zh-Hans":"他就这点本事了！你还要他怎么样？","zh-Hant":"他就這點本事了！你還要他怎樣？"},
    {"x":465,"y":497,"width":411,"size":22,"en":"You filthy self-exploiting fuck! Huh?\nYou neoliberal scum!","ja":"この薄汚い自己搾取野郎が、あぁ？\n新自由主義の汚物め！","zh-Hans":"你个肮脏的自我剥削狂，啊？\n新自由主义的渣滓！","zh-Hant":"你這個骯髒的自我剝削狂，蛤？\n新自由主義的人渣！"},
    {"x":579,"y":590,"width":57,"size":22,"en":"Ptooey!","ja":"ペッ！","zh-Hans":"呸！","zh-Hant":"呸！"}
  ]},
  "0299": {height:900,mask:"masks/0299.png",
    original:"버스 안에서 꽃다발을 쳐다보다가 문득 우리가 피운 꽃도 어떤 존재들이 키운 것 아닐까 하는 생각을 했어 그 이유 때문에 우리는 여기 심어졌고 그래서 우리는 이렇게 복잡하게 흔들리고 뒤섞이고 발버둥치고 자살하고 울어야 되는 게 아닐까 아니겠지 너희가 그 정도로 의미 있지는 않아",
    lines:[
    {"x":26,"y":175,"width":412,"size":22,"en":"I was looking at a bouquet on the bus and\nsuddenly wondered if some beings out there\ngrew the flowers we bring into bloom, too.","ja":"バスで花束を眺めてて、ふと思ったの。\n私たちが咲かせた花も、どこかの誰かが\n育てたものなんじゃないかって","zh-Hans":"在公交车上看着一束花，我忽然想到，\n我们开出的花，会不会也是某些存在\n培育出来的呢","zh-Hant":"在公車上看著一束花，我忽然想到，\n我們開出的花，會不會也是某些存在\n培育出來的呢"},
    {"x":465,"y":177,"width":408,"size":24,"en":"Maybe that’s why we were planted here.","ja":"そのために私たちはここに植えられて","zh-Hans":"也许我们就是为此才被种在这里的","zh-Hant":"也許我們就是為此才被種在這裡的"},
    {"x":26,"y":486,"width":413,"size":23,"en":"Maybe that’s why we have to sway and get\nall tangled up in each other like this,\nto struggle, kill ourselves, cry.","ja":"だからこんなに複雑に揺れたり\n入り混じったり、もがいたり、自殺したり、\n泣いたりしなきゃいけないのかな","zh-Hans":"所以我们才得这样摇摆，交错，\n纠缠不清，拼命挣扎，自杀，\n哭泣，是不是呢","zh-Hant":"所以我們才得這樣搖擺，交錯，\n糾纏不清，拚命掙扎，自殺，\n哭泣，是不是呢"},
    {"x":466,"y":489,"width":181,"size":23,"en":"Probably not.","ja":"違うか。","zh-Hans":"应该不是吧","zh-Hant":"應該不是吧"},
    {"x":874,"y":489,"width":183,"size":23,"align":"end","en":"You don’t matter\nthat much.","ja":"君たちにそこまでの\n意味はないよ","zh-Hans":"你们还没那么\n有意义","zh-Hant":"你們還沒那麼\n有意義"}
  ]},
  "0322": {height:900,mask:"masks/0322.png",
    original:"미래에 멋지게 성공하고 환골탈태한 나를 상상해봐 그리고 그 미래의 내가 현재의 나를 찾아와서 말하는거야 패배자새끼... 난 니가 너무 수치스러워 너의 기억이 아직도 나를 괴롭혀 이 과거를 너의 존재를 바닥에 짓이겨서 지워버리고 싶지만 그래 자존감은 바로 이렇게 높이는 거지",
    lines:[
    {"x":27,"y":175,"width":411,"size":24,"en":"Picture a future me who’s made it big.\nA whole new me.","ja":"将来、大成功してすっかり生まれ変わった\n俺を想像してみて","zh-Hans":"想象一下未来的我，功成名就，\n脱胎换骨","zh-Hant":"想像一下未來的我，功成名就，\n脫胎換骨"},
    {"x":466,"y":175,"width":408,"size":24,"en":"And that future me comes to see me\nas I am now and says,","ja":"で、その未来の俺が今の俺に会いに来て\nこう言うんだよ","zh-Hans":"然后，未来的我来找现在的我，\n这么说","zh-Hant":"然後，未來的我來找現在的我，\n這麼說"},
    {"x":25,"y":486,"width":414,"size":23,"en":"You fucking loser… I’m so ashamed of you.\nThe memory of you still haunts me.\nI’d love to grind this past, your very\nexistence, into the dirt and erase it, but…","ja":"この負け犬が… お前が恥ずかしくて\n仕方ない。お前の記憶に今も苦しめられる。\nこの過去を、お前の存在を地面に\nすり潰して消してしまいたいけど","zh-Hans":"你个废物…我真他妈替你丢人。\n关于你的记忆至今还在折磨我。\n我真想把这段过去，把你的存在\n踩进地里碾得一干二净，可是","zh-Hant":"你這個廢物…我真他媽替你丟臉。\n關於你的記憶至今還在折磨我。\n我真想把這段過去，把你的存在\n踩進地裡輾得一乾二淨，可是"},
    {"x":465,"y":486,"width":411,"size":23,"en":"Yep. That’s how you build self-esteem.","ja":"そう、こうやって自己肯定感を高めるんだ","zh-Hans":"对，自尊心就是这么培养的","zh-Hant":"對，自尊心就是這麼培養的"}
  ]},
  "0325": {height:900,mask:"masks/0325.png",
    original:"너는 다시 태어난다면 누구로 태어나고 싶어? 나 말고는 누구로도 태어나고 싶지 않아 스스로에게 열등감이 많지만 나는 내가 너무 좋거든 누구나 완벽할 수는 없잖아 뭔가가 뛰어나면 뭔가가 모자라기 마련이지 \"참 훌륭하구나 상으로 앞으로도 천년만년 너로 살아가도록 하거라\" 끼앗호~!",
    lines:[
    {"x":26,"y":180,"width":409,"size":24,"en":"If you could be born again, who would\nyou want to be?","ja":"生まれ変わるなら、誰になりたい？","zh-Hans":"要是能投胎重来，你想当谁？","zh-Hant":"要是能重新投胎，你想當誰？"},
    {"x":468,"y":180,"width":406,"size":22,"en":"I wouldn’t want to be anyone but me.\nI feel inferior in all kinds of ways, but I\nreally like myself. Nobody’s perfect, right?\nIf you’re great at one thing, you’re bound\nto fall short at something else.","ja":"自分以外には生まれ変わりたくないな。\n劣等感はいっぱいあるけど、自分のこと\n大好きだし。完璧な人なんていないだろ。\n何かに秀でてれば、何かが足りない\nもんだよ","zh-Hans":"除了我自己，我谁都不想当。\n虽然有很多地方让我自卑，\n可我特别喜欢自己。人哪有完美的？\n有哪儿特别出众，\n就肯定有哪儿不够好","zh-Hant":"除了我自己，我誰都不想當。\n雖然有很多地方讓我自卑，\n可是我很喜歡自己。人哪有完美的？\n有哪裡特別出眾，\n就一定有哪裡不夠好"},
    {"x":27,"y":486,"width":410,"size":22,"weight":700,"en":"“Admirable. As a reward, you shall live\nas yourself for ever and ever.”","ja":"「感心なことだ。褒美にこれからも\n千年万年、そなたのまま生きるがよい」","zh-Hans":"“真了不起。就奖你今后千年万年，\n生生世世都做你自己吧”","zh-Hant":"「真了不起。就獎你往後千年萬年，\n生生世世都做你自己吧」"},
    {"x":563,"y":492,"width":130,"size":26,"en":"WOOHOO~!","ja":"ひゃっほ〜！","zh-Hans":"呀呼～！","zh-Hant":"呀呼～！"}
  ]},
  "0328": {height:900,mask:"masks/0328.png",
    original:"꿈에서 나는 숲속을 걷고 있었다 그러다 넓은 공터로 나와 거기 바닥의 커다란 눈을 발견했다 인기척을 느꼈겠지만 한번 깜박이지도 않고 계속 허공만 응시하는 눈 꿈 설정 상 그건 인간의 역사보다 더 오랫동안 이곳에서 홀로 허공을 응시하고 있었다 몰래 이런 거대한 외로움을 키우면서",
    lines:[
    {"x":26,"y":174,"width":412,"size":24,"en":"In my dream I was walking in the woods.","ja":"夢の中で私は森を歩いていた","zh-Hans":"梦里，我正走在森林里","zh-Hant":"夢裡，我正走在森林裡"},
    {"x":466,"y":174,"width":406,"size":23,"en":"I came to a wide clearing and found\na huge eye set in the ground.","ja":"やがて広い空き地に出て、そこの地面に\n大きな目を見つけた","zh-Hans":"后来我走到一大片空地上，\n发现地上有一只巨大的眼睛","zh-Hant":"後來我走到一大片空地上，\n發現地上有一隻巨大的眼睛"},
    {"x":27,"y":486,"width":411,"size":23,"en":"It must have sensed me there. Still it stared\ninto space without blinking once.","ja":"人の気配を感じたはずなのに、まばたき\n一つせず、ただ虚空を見つめ続ける目","zh-Hans":"它明明应该察觉到有人来了，\n却一眨不眨，始终凝视着虚空","zh-Hant":"它明明應該察覺到有人來了，\n卻一眨也不眨，始終凝視著虛空"},
    {"x":465,"y":486,"width":411,"size":23,"en":"The premise of the dream was that it had\nbeen here alone, staring into space since\nbefore human history began. Secretly\ngrowing a loneliness this vast.","ja":"夢の設定では、それは人類の歴史よりも\n長い間、ここでひとり虚空を見つめていた\nひそかに、こんなにも巨大な孤独を\n育てながら","zh-Hans":"按照梦里的设定，它独自在这里\n凝视虚空的时间，比人类的历史还长。\n就这样，悄悄地把孤独养到了\n这么大","zh-Hant":"照夢裡的設定，它獨自在這裡\n凝視虛空的時間，比人類的歷史還長。\n就這樣，悄悄把孤獨養到了\n這麼大"}
  ]},
  "0410": {height:900,mask:"masks/0410.png",
    original:"가끔 부모님이 있어서 다행이란 생각이 든다 탓하기 좋아서 탕탕 그럼 내가 달리 무슨 변명을 할 수 있었을까 내 손가락이 향할 만큼 구체적인 실체를 가진 대상 말고는 말야 하긴 세상천지 부모 잘못이 아닌 게 있겠냐마는 戰爭. 飢饉. 疫病.",
    lines:[
    {"x":25,"y":175,"width":410,"size":24,"en":"Sometimes I’m glad I have parents.","ja":"たまに親がいてよかったと思う","zh-Hans":"有时候觉得，有爸妈真好","zh-Hant":"有時候覺得，有爸媽真好"},
    {"x":465,"y":175,"width":406,"size":24,"en":"So easy to blame.","ja":"責任転嫁しやすくて","zh-Hans":"怪起来方便","zh-Hant":"怪起來方便"},
    {"x":659,"y":318,"width":100,"size":23,"angle":-9,"en":"Bang bang","ja":"バンバン","zh-Hans":"砰砰","zh-Hant":"砰砰"},
    {"x":25,"y":483,"width":410,"size":24,"en":"What other excuse would I have? I mean,\nI need someone real enough to actually\npoint a finger at.","ja":"ほかにどんな言い訳ができた？\nこの指で指せるくらい具体的な実体が\nある相手じゃないとさ","zh-Hans":"不然我还能找什么借口？\n总得有个实实在在的对象，\n能让我伸出手指来指吧","zh-Hant":"不然我還能找什麼藉口？\n總得有個實實在在的對象，\n能讓我伸出手指來指吧"},
    {"x":465,"y":484,"width":407,"size":24,"en":"Then again, what in this world isn’t\nyour parents’ fault?","ja":"まあ、世の中に親のせいじゃないこと\nなんてあるのかって話だけど","zh-Hans":"不过话说回来，这世上有什么\n不是父母的错呢","zh-Hant":"不過話說回來，這世上有什麼\n不是父母的錯呢"},
    {"x":670,"y":729,"width":398,"size":51,"align":"middle","weight":900,"en":"War. Famine. Plague.","ja":"戦争。飢饉。疫病。","zh-Hans":"战争。饥荒。瘟疫。","zh-Hant":"戰爭。饑荒。瘟疫。"}
  ]},
  "0433": {height:900,mask:"masks/0433.png",
    original:"자 그럼 선택해라 건강한 애착구조를 형성하고 관계에 종속되어 평생 노예로 살 것인지 겁쟁이 도망자 애착구조 좆까고 주체적인 한 명의 실존자가 되어 당당하게 삶을 마주할 것인지 컥... 망가진 애착구조는 주체성의 증거라... 즐.겨.주.지.",
    lines:[
    {"x":27,"y":182,"width":201,"size":25,"en":"Now choose.","ja":"さあ、選べ","zh-Hans":"来，选吧","zh-Hant":"來，選吧"},
    {"x":465,"y":184,"width":409,"size":23,"en":"Form healthy attachments and live forever\na slave to your relationships…","ja":"健全な愛着を形成し、人間関係に縛られ\n一生奴隷として生きるか","zh-Hans":"是建立健康的依恋模式，受制于人际关系，\n当一辈子奴隶","zh-Hant":"是建立健康的依附模式，受制於人際關係，\n當一輩子奴隸"},
    {"x":469,"y":317,"width":94,"size":25,"en":"Coward","ja":"臆病者","zh-Hans":"胆小鬼","zh-Hant":"膽小鬼"},
    {"x":875,"y":304,"width":99,"size":25,"align":"end","en":"Runaway","ja":"逃亡者","zh-Hans":"逃兵","zh-Hant":"逃兵"},
    {"x":26,"y":492,"width":411,"size":23,"en":"…or say fuck attachment and face life\nwith your head held high, a free agent\nin charge of your own existence?","ja":"それとも愛着なんぞクソ食らえ、\n主体性を持った一人の実存者として\n堂々と人生に立ち向かうか","zh-Hans":"还是去他妈的依恋，做一个\n有主体性的独立个体，\n堂堂正正地直面人生","zh-Hant":"還是去他媽的依附，做一個\n有主體性的獨立個體，\n堂堂正正地直面人生"},
    {"x":466,"y":494,"width":52,"size":21,"en":"Ghk…","ja":"ぐっ…","zh-Hans":"呃…","zh-Hant":"呃…"},
    {"x":820,"y":494,"width":109,"size":21,"align":"middle","en":"So my\nmessed-up\nattachment\nproves I have\nagency…","ja":"愛着の\n歪みは\n主体性の\n証って\nわけか…","zh-Hans":"扭曲的\n依恋模式\n证明我有\n主体性…","zh-Hant":"扭曲的\n依附模式\n證明我有\n主體性…"},
    {"x":785,"y":747,"width":184,"size":25,"align":"middle","en":"I’ll. Enjoy. This.","ja":"楽・し・む・ぜ。","zh-Hans":"那.我.就.好.好.享.受.","zh-Hant":"那.我.就.好.好.享.受."}
  ]},
  "0468": {height:900,mask:"masks/0468.png",
    original:"아담이 죄를 시발 얼마나 심하게 지었으면 아직도 이 벌이 끝날 기미가 안 보이는 걸까 어릴 때는 자식 낳고 대를 이어가는 게 어떻게 벌이 되지 싶었다 ΑΩ 우리의 존재 자체가 벌이라니 당신은 사랑 받기 위해 태어난 사람~ ㅋㅋ 씨발롬 존나 기발하네 양과 질은 달라도~",
    lines:[
    {"x":29,"y":174,"width":409,"size":26,"en":"How badly did Adam have to fuck up\nfor there still to be no end in sight\nto this punishment?","ja":"アダムの奴、いったいどんだけの罪を\n犯しやがったんだ。いまだにこの罰が\n終わる気配すらないって","zh-Hans":"亚当他妈的到底造了多大的孽，\n怎么罚到今天，\n还一点都看不到头？","zh-Hant":"亞當他媽的到底造了多大的孽，\n怎麼罰到今天，\n還是一點都看不到盡頭？"},
    {"x":465,"y":170,"width":410,"size":22,"en":"As a kid I wondered how having children and\ncarrying on the family line was a punishment.","ja":"子供の頃、子を産んで家系を絶やさずに\nいることのどこが罰なんだろうと思った","zh-Hans":"小时候我总想，生孩子、传宗接代，\n这怎么能算惩罚呢","zh-Hant":"小時候我總想，生小孩、傳宗接代，\n這怎麼能算懲罰呢"},
    {"x":31,"y":481,"width":408,"size":25,"en":"Our very existence is the punishment.","ja":"俺たちの存在そのものが罰だったとは","zh-Hans":"原来我们的存在本身就是惩罚","zh-Hant":"原來我們的存在本身就是懲罰"},
    {"x":56,"y":535,"width":325,"size":21,"en":"You were born to be loved~","ja":"あなたは愛されるため生まれた人〜","zh-Hans":"你是为了被爱而生的人～","zh-Hant":"你是為了被愛而生的人～"},
    {"x":467,"y":484,"width":406,"size":25,"en":"Heh. Clever fucking bastard.","ja":"ハハッ あの野郎、よく考えやがる","zh-Hans":"哈哈，这王八蛋真他妈有创意","zh-Hant":"哈哈，這王八蛋真他媽有創意"},
    {"x":516,"y":534,"width":319,"size":21,"en":"Though quality and quantity may vary~","ja":"量と質に差はあれど〜","zh-Hans":"虽然分量和质量各有不同～","zh-Hant":"雖然份量和品質各有不同～"}
  ]},
  "0513": {height:900,mask:"masks/0513.png",
    original:"후 이번 작업도 끝냈다 와... 넌 진짜 천재야 니 작업은 볼 때마다 감탄하게 해 막연하고 추상적인 구림이란 개념을 이토록 구체화시켜 현실세계로 끄집어내다니 마치 살아움직이는 듯이...! 앞으로 누군가 구림이 무엇이냐 묻거든 너의 작업을 보게 하리라...!! 착-",
    lines:[
    {"x":30,"y":182,"width":408,"size":27,"en":"Phew. Another piece finished.","ja":"ふう、今回の作品も完成だ","zh-Hans":"呼，这件作品也完成了","zh-Hant":"呼，這件作品也完成了"},
    {"x":288,"y":315,"width":68,"size":25,"en":"Wow…","ja":"わあ…","zh-Hans":"哇…","zh-Hant":"哇…"},
    {"x":468,"y":182,"width":404,"size":26,"en":"You’re a genius. Your work never\nceases to amaze me.","ja":"お前は本当に天才だよ。お前の作品には\n見るたびに感心させられる","zh-Hans":"你真是个天才。你的作品每次看\n都让我叹为观止","zh-Hant":"你真是個天才。你的作品每次看\n都讓我嘆為觀止"},
    {"x":28,"y":492,"width":407,"size":26,"en":"To take a concept as vague and abstract\nas “crap” and give it such tangible form\nin the real world… Why, it’s almost\nalive…!","ja":"ダサさという漠然とした抽象的な概念を\nここまで具体化して現実の世界に\n引っ張り出すなんて…\nまるで生きて動いてるみたいだ…！","zh-Hans":"竟然能把“烂”这么模糊、抽象的概念\n具象化到这种地步，\n活生生地拉到现实世界里来，\n简直像是活的，还会动…！","zh-Hant":"竟然能把「爛」這麼模糊、抽象的概念\n具象化到這種地步，\n活生生地拉到現實世界裡來，\n簡直像是活的，還會動…！"},
    {"x":466,"y":490,"width":407,"size":25,"en":"Henceforth, should anyone ask me\n“What is crap?” I shall show them\nyour work…!!","ja":"今後、ダサさとは何かと問われたら\n君の作品を見せてやろう…!!","zh-Hans":"今后若有人问我何为“烂”，\n我就让他拜读你的大作…！！","zh-Hant":"今後若有人問我何謂「爛」，\n我就讓他拜讀你的大作…！！"},
    {"x":495,"y":612,"width":72,"size":25,"en":"SNAP","ja":"ビシッ","zh-Hans":"唰—","zh-Hant":"唰—"}
  ]},
  "0580": {height:900,mask:"masks/0580.png",
    original:"홀로 열심히 작업물 올리는 계정에 괜히 메시지 보내서 비행기 태워주기 작가님 작업물들 너무 취향이에요!! 멋져요 항상 응원하고 있어요~^^ 헐ㅠㅠ 정말정말 감사합니다ㅠㅠ 이런 메시지 처음 받아봐요 ㅋㅋㅋㄱㅋㅋㅋㄱㅋㅋㅋㄲㄱㅋㅋㄲ 알아욕ㅋㄱㅋㅋㄱㅋㅋㅋㅋ",
    lines:[
    {"x":27,"y":175,"width":410,"size":24,"en":"DMing an artist who’s been diligently\nposting into the void, just to gas them\nup for the hell of it","ja":"誰にも相手にされず一人でせっせと\n作品を上げてるアカウントに、意味もなく\nDMを送っておだててみる","zh-Hans":"看到有人独自埋头发作品，\n闲得没事就私信过去，\n把人家捧上天","zh-Hant":"看到有人默默一個人認真發作品，\n閒著沒事就私訊過去，\n把人家捧上天"},
    {"x":31,"y":332,"width":404,"size":24,"en":"Your art is SO my thing!! You’re amazing!\nI’m always rooting for you~ ^^","ja":"先生の作品、めちゃくちゃ好みです!!\n素敵です！いつも応援してます〜^^","zh-Hans":"老师的作品太对我胃口了！！\n太棒了，一直都在支持您哦～^^","zh-Hant":"老師的作品完全是我的菜！！\n超棒的，一直都有在支持您喔～^^"},
    {"x":466,"y":177,"width":387,"size":24,"en":"OMG ;_; Thank you sooo much ;_;\nI’ve never gotten a message like this!","ja":"えっ；；本当に本当にありがとう\nございます；； こんなDM初めてです","zh-Hans":"天啊呜呜 真的真的太感谢了呜呜\n我还是第一次收到这样的私信","zh-Hant":"天啊嗚嗚 真的真的太感謝了嗚嗚\n我還是第一次收到這種私訊"},
    {"x":31,"y":478,"width":402,"size":25,"en":"HAHAHAHHAHAAHAHHAHAHA\nHA","ja":"ｗｗｗｗｗｗｗｗｗｗｗｗｗｗｗ\nｗ","zh-Hans":"哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈\n哈","zh-Hant":"哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈\n哈"},
    {"x":471,"y":484,"width":360,"size":25,"en":"I knoooow lmaooooooo","ja":"知ってまぁすｗｗｗｗｗｗｗｗｗ","zh-Hans":"我知道呀哈哈哈哈哈哈哈哈哈","zh-Hant":"我知道呀哈哈哈哈哈哈哈哈哈"}
  ]},
  "0584": {height:900,mask:"masks/0584.png",
    original:"힘들어서 그만하고 싶다는 사람에게 난 네 작업이 좋은걸. 계속 해줬으면 좋겠어 라고 하는 것은 음식점보고 휴일도 없이 일하라는 것과 같습니다 난 이 집 음식이 좋은데 왜 영업을 안 하냐고 쌍!!! 힘들어서 그만하고 싶어 그래? 그럼 다른 사람 작업물 보지 뭐ㅋ",
    lines:[
    {"x":27,"y":185,"width":408,"size":23,"en":"When someone’s worn out and wants to quit,","ja":"疲れ果ててもうやめたいという人に","zh-Hans":"人家累得想放弃了，","zh-Hant":"人家累到想放棄了，"},
    {"x":349,"y":231,"width":175,"size":21,"align":"middle","en":"But I love your work.\nI wish you’d\nkeep going.","ja":"でも君の作品、\n好きなんだよ。\n続けてほしいな","zh-Hans":"可我喜欢你的\n作品啊。真希望\n你能继续做下去","zh-Hant":"可是我喜歡你的\n作品啊。好希望\n你能繼續做下去"},
    {"x":439,"y":442,"width":238,"size":23,"align":"end","en":"saying that to them","ja":"と言うのは","zh-Hans":"你还这么说","zh-Hant":"你還這樣說"},
    {"x":465,"y":185,"width":411,"size":23,"en":"is like telling a restaurant to never take\na day off.","ja":"飲食店に年中無休で働けと言うのと\n同じです","zh-Hans":"就跟要餐馆一天也不准休息\n是一样的","zh-Hant":"就跟要餐廳一天都不准休息\n是一樣的"},
    {"x":779,"y":229,"width":187,"size":23,"align":"middle","en":"I love the food here!\nWhy the hell are\nthey CLOSED?!!","ja":"ここの飯が好き\nなのになんで\n閉めてんだクソ!!!","zh-Hans":"我就爱吃这家的菜，\n凭什么不开门啊，\n妈的！！！","zh-Hant":"我就愛吃這家的菜，\n幹嘛不開門啊，\n幹！！！"},
    {"x":94,"y":494,"width":132,"size":20,"align":"middle","en":"I’m exhausted.\nI want to quit.","ja":"もう疲れた。\nやめたい","zh-Hans":"好累啊，\n不想干了","zh-Hant":"好累喔，\n不想做了"},
    {"x":356,"y":495,"width":154,"size":21,"align":"middle","en":"Yeah? I’ll just\nlook at someone\nelse’s stuff lol","ja":"そう？じゃ他の\n人の作品でも\n見るわｗ","zh-Hans":"是吗？那我就\n看别人的作品\n好了哈","zh-Hant":"是喔？那我就\n看別人的作品\n就好啦哈"}
  ]},
  "0617": {height:900,mask:"masks/0617.png",
    original:"잠깐. 잠깐. 뭔가 나온다. 뭔가 나오려고 해! 으아아악 으가가각!!! 짠- 글의 몸을 입고 세상에 나온 나의 조각이야 왜 살기 위해 버둥거리는가 인생이란",
    lines:[
    {"x":27,"y":174,"width":411,"size":27,"en":"Wait. Wait. Something’s coming out.","ja":"待って。待って。何か出る。","zh-Hans":"等等。等等。有东西要出来了。","zh-Hant":"等等。等等。有東西要出來了。"},
    {"x":437,"y":211,"width":352,"size":28,"align":"end","en":"I can feel it coming!","ja":"何か出そうだ！","zh-Hans":"有东西快出来了！","zh-Hant":"有東西快出來了！"},
    {"x":469,"y":175,"width":124,"size":29,"en":"Aaaaagh","ja":"うあああっ","zh-Hans":"呃啊啊啊","zh-Hant":"呃啊啊啊"},
    {"x":603,"y":192,"width":267,"size":53,"en":"NGGGH!!!","ja":"ぬがががっ!!!","zh-Hans":"呃嘎嘎嘎!!!","zh-Hant":"呃嘎嘎嘎!!!"},
    {"x":28,"y":481,"width":410,"size":24,"en":"Ta-da! A piece of me, born into the world\nin a body of words.","ja":"じゃーん。文章の身体をまとって\n世に出た僕のかけらだよ","zh-Hans":"锵锵！这是我的一小块碎片，\n披着文字的肉身来到了世上","zh-Hant":"鏘鏘！這是我的一小塊碎片，\n披著文字的肉身來到世上"},
    {"x":354,"y":534,"width":115,"size":19,"align":"middle","en":"Why struggle\nto survive?\nLife is…","ja":"なぜ生きようと\nもがくのか\n人生とは","zh-Hans":"为何要挣扎\n求生\n人生就是","zh-Hant":"為何要掙扎\n求生\n人生就是"}
  ]},
  "0625": {height:900,mask:"masks/0625.png",
    original:"생각해보니까 전시장에 작품과 함께 작가님이 계시다면 작품을 감상한 후 흠.. 바로 응징할 수 있다는 점에서 퉤! 긍정적이라고 할 수 있겠다고 생각했다 아주 좋은 아이디어인 거 같다 그리고 그 작품들은 기억에서 개운하게 지워버릴 수 있으니까 으랏차차!",
    lines:[
    {"x":25,"y":170,"width":410,"size":22,"en":"It occurred to me that if the artist were\nthere in the gallery alongside their work,","ja":"考えてみたら、展示会場に作品と一緒に\n作家さんがいてくれたら","zh-Hans":"仔细一想，如果展厅里除了作品，\n还有艺术家本人","zh-Hant":"仔細想想，如果展場裡除了作品，\n還有藝術家本人"},
    {"x":465,"y":171,"width":409,"size":23,"en":"once you’ve taken in the work,","ja":"作品を鑑賞したあと","zh-Hans":"欣赏完作品之后","zh-Hant":"欣賞完作品之後"},
    {"x":617,"y":352,"width":78,"size":25,"angle":5,"en":"Hmm…","ja":"ふむ…","zh-Hans":"嗯…","zh-Hant":"嗯…"},
    {"x":26,"y":482,"width":409,"size":23,"en":"you could punish them on the spot.","ja":"その場で制裁を加えられるという点で","zh-Hans":"就能当场惩罚艺术家","zh-Hant":"就能當場懲罰藝術家"},
    {"x":210,"y":685,"width":63,"size":22,"en":"PTUI!","ja":"ペッ！","zh-Hans":"呸！","zh-Hant":"呸！"},
    {"x":464,"y":481,"width":412,"size":23,"en":"I thought you could call that a plus.\nIn fact, I think it’s an excellent idea.\nAfter all, you can then wipe those works\nfrom your memory and feel refreshed.","ja":"いいことだと言えるんじゃないかと思った。\n実にいいアイデアだと思う。\nそれに、あの作品の数々を記憶から\nきれいさっぱり消し去れるから","zh-Hans":"从这点来看，应该算是件好事吧。\n我觉得这主意非常好。\n而且这样一来，就能痛痛快快地\n把那些作品从记忆里抹掉了","zh-Hant":"就這點來說，應該算是件好事吧。\n我覺得這個點子非常好。\n而且這麼一來，就能痛痛快快地\n把那些作品從記憶裡抹掉了"},
    {"x":770,"y":670,"width":103,"size":21,"en":"Woohoo!","ja":"よっしゃ！","zh-Hans":"嘿呀！","zh-Hant":"嘿呀！"}
  ]},
  "0630": {height:900,mask:"masks/0630.png",
    original:"신체에 비해 너무 비대한 자아를 가진 사람은 자아를 일부 버리기보다 신체를 확장하려는 시도를 하는데 왜냐면 그만큼 자아의 생의 의지도 비대하기 때문이다 하지만 자원은 한정돼있고 신체는 소모품인 상황에서 과연 그 작업들이 여분의 신체로 기능할 만큼 뚜렷한 윤곽을 지니는가",
    lines:[
    {"x":25,"y":179,"width":413,"size":24,"en":"When the ego outgrows the body, one tries\nto expand the body rather than discard\npart of the ego.","ja":"身体に比べて自我が肥大しすぎた人は\n自我の一部を捨てるよりも\n身体を拡張しようとする","zh-Hans":"当自我膨胀到远远超出身体的限度时，\n人往往不愿舍弃一部分自我，\n而会试图扩张身体","zh-Hant":"當自我膨脹到遠遠超出身體的限度時，\n人往往不願捨棄一部分自我，\n而會試圖擴張身體"},
    {"x":465,"y":179,"width":407,"size":24,"en":"For the ego’s will to live has swollen\nto the same degree.","ja":"自我の生きようとする意志も\nそれだけ肥大しているからだ","zh-Hans":"因为自我的求生意志\n也同样膨胀了","zh-Hant":"因為自我的求生意志\n也同樣膨脹了"},
    {"x":27,"y":490,"width":410,"size":24,"en":"But given that resources are finite\nand the body wears out with use,","ja":"だが資源は限られていて、\n身体は消耗品だというのに","zh-Hans":"然而，资源有限，\n身体又是消耗品","zh-Hant":"然而，資源有限，\n身體又是消耗品"},
    {"x":465,"y":489,"width":410,"size":24,"en":"are those works really well-defined enough\nto serve as spare bodies?","ja":"果たしてその作品たちには予備の身体と\nして機能するほど明瞭な輪郭があるのか","zh-Hans":"那些作品的轮廓真的清晰到\n足以充当备用的身体吗","zh-Hant":"那些作品的輪廓真的清晰到\n足以充當備用的身體嗎"}
  ]},
  "0638": {height:900,mask:"masks/0638.png",
    original:"껍질을 깨고 나와 니가 어딨는지 뭘 하는지 아무도 모르는 어디로 가야 할지 가지 말아야 할지 아무도 지시하지 않고 규율 같은 것이 없어 누가 박수쳐주지도 않고 야유하지도 않고 아무도 니가 뭘하는지 관심없는 그래서 아무것도 하지 않고 가만히 있는 것과 구별할 수 없는 곳으로",
    lines:[
    {"x":26,"y":172,"width":411,"size":24,"en":"Break out of your shell. Go where nobody\nknows where you are or what you do,","ja":"殻を破って出ておいで。君がどこで\n何をしているのか誰も知らない","zh-Hans":"破壳而出吧，去一个没人知道\n你在哪儿、在做什么的地方","zh-Hant":"破殼而出吧，去一個沒人知道\n你在哪裡、在做什麼的地方"},
    {"x":465,"y":172,"width":409,"size":24,"en":"where nobody tells you where to go\nor where not to go, where there are\nno rules,","ja":"どこへ行けとも行くなとも\n誰にも指図されない\n規律なんてものがない","zh-Hans":"没人指挥你该去哪儿、不该去哪儿，\n也没有什么规矩","zh-Hant":"沒人指揮你該去哪裡、不該去哪裡，\n也沒有什麼規矩"},
    {"x":26,"y":483,"width":412,"size":24,"en":"where nobody cheers or boos,\nwhere nobody cares what you do,","ja":"誰も拍手しないし、野次も飛ばさない\n君が何をしていようが\n誰も興味を持たない","zh-Hans":"没人为你鼓掌，也没人给你喝倒彩，\n没人在乎你在做什么","zh-Hant":"沒人為你鼓掌，也沒人噓你，\n沒人在乎你在做什麼"},
    {"x":467,"y":482,"width":404,"size":24,"en":"where whatever you do is indistinguishable\nfrom standing still and doing","ja":"だから何もせずじっとしているのと\n区別がつかない","zh-Hans":"所以不管你做什么，\n都和一动不动、什么都不做","zh-Hant":"所以不管你做什麼，\n都和一動也不動、什麼都不做"},
    {"x":875,"y":541,"width":204,"size":25,"align":"end","en":"nothing.","ja":"そんな場所へ","zh-Hans":"毫无区别","zh-Hant":"毫無分別"}
  ]},
  "0640": {height:900,mask:"masks/0640.png",
    original:"못 하나 들고 아무 데나 흠집 내며 도망다니는 삶 히히 까가각까가가 거기 서라! ㅋㅋ잡아봐랑 빡 죽어!죽어!죽어!",
    lines:[
    {"x":26,"y":174,"width":411,"size":23,"en":"A life on the run, nail in hand,\nscratching up whatever I please","ja":"釘一本手に、手当たり次第に\n傷をつけては逃げ回る人生","zh-Hans":"手里拿根钉子，到处乱划，\n一路逃窜的人生","zh-Hant":"手裡拿根釘子，到處亂刮，\n一路逃竄的人生"},
    {"x":255,"y":273,"width":82,"size":25,"en":"Hee hee","ja":"へへ","zh-Hans":"嘻嘻","zh-Hant":"嘻嘻"},
    {"x":275,"y":328,"width":137,"size":19,"en":"SKRITCHHH","ja":"ガリガリガリ","zh-Hans":"嘎吱嘎吱","zh-Hant":"嘎吱嘎吱"},
    {"x":484,"y":265,"width":193,"size":23,"en":"Stop right there!","ja":"待てこら！","zh-Hans":"站住！","zh-Hant":"站住！"},
    {"x":873,"y":334,"width":173,"size":19,"align":"end","en":"lol catch meee","ja":"捕まえてみろ〜ｗ","zh-Hans":"嘿嘿来抓我呀","zh-Hant":"嘿嘿來抓我呀"},
    {"x":253,"y":564,"width":181,"size":76,"weight":900,"en":"WHAM","ja":"バキッ","zh-Hans":"砰","zh-Hant":"砰"},
    {"x":702,"y":544,"width":170,"size":24,"en":"Die! Die! Die!","ja":"死ね！死ね！死ね！","zh-Hans":"去死！去死！去死！","zh-Hant":"去死！去死！去死！"}
  ]},
  "0707": {height:900,mask:"masks/0707.png",
    original:"이 작가도 자존감이 존나 낮았는데 작업을 꾸준하게 하다보니까 좋아하는 사람들이 점점 늘어나서 자존감이 높아졌대 그건 나처럼 실력도 없고 재능도 없는 사람한텐 해당 안 되는 얘기잖아... 어 그럼 좆도 못하면서 자존감을 높이려고 했어? 너 이미 자존감이 존나 높네 이제 보니까.",
    lines:[
    {"x":25,"y":182,"width":414,"size":25,"en":"This artist had shit self-esteem too.\nBut they kept at it, and the more people\nliked their work, the better they felt\nabout themselves.","ja":"この作家も自己肯定感がクソ低かったけど\nコツコツ作品を作り続けてたら\n好きになってくれる人がどんどん増えて\n自己肯定感も上がったんだって","zh-Hans":"听说这个作者以前也他妈特别自卑，\n但一直坚持创作，喜欢作品的人\n越来越多，也就越来越能\n肯定自己了","zh-Hant":"聽說這個作者以前自我評價也低得要命，\n但一直持續創作，喜歡作品的人\n越來越多，也就越來越能\n肯定自己了"},
    {"x":482,"y":180,"width":390,"size":25,"en":"That doesn’t apply to someone like me.\nI’ve got no skill and no talent…","ja":"それは俺みたいに腕も才能もない奴には\n当てはまらない話じゃん…","zh-Hans":"可那不适用于我这种\n既没本事又没天赋的人啊…","zh-Hant":"可是那不適用於我這種\n既沒本事又沒天分的人啊…"},
    {"x":27,"y":491,"width":410,"size":24,"en":"Wait, you suck that fucking bad and you\nwanted to feel BETTER about yourself?","ja":"え、クソほど下手なくせに自己肯定感を\n上げるつもりだったの？","zh-Hans":"啊？你他妈烂成这样，\n还想更看得起自己？","zh-Hant":"蛤？你他媽爛成這樣，\n還想更看得起自己喔？"},
    {"x":466,"y":492,"width":410,"size":24,"en":"Come to think of it, you already think\npretty fucking highly of yourself.","ja":"お前、よく考えたらもう自己肯定感\nクソ高いじゃん。","zh-Hans":"现在想想，你已经他妈够看得起\n自己了。","zh-Hant":"現在想想，你已經他媽夠看得起\n自己了耶。"}
  ]},
  "1077": {height:900,mask:"masks/1077.png",
    original:"좋은 관계를 위해서는 상대방의 결점을 개성으로 바라보는 관점의 전환이 필요하대 아 그래? 흠 그렇다면 한번 해볼까 음... 너의 개성은 존나 재미없고? 또, 지가 뭐 되는 줄 착각한다는 점인 거 같아 아주 흔한 개성이긴 하지만, 그걸 가진 게 너라서 특별하게 느껴져. 천만에",
    lines:[
    {"x":26,"y":179,"width":413,"size":23,"en":"They say the key to a good relationship\nis a change of perspective. Think of their\nflaws as quirks.","ja":"いい関係を築くには、相手の欠点を\n個性として見るように発想を変える\n必要があるんだって","zh-Hans":"听说想跟人处好关系，就得换个角度，\n把对方的缺点看成个性","zh-Hant":"聽說要跟人處得好，就得換個角度，\n把對方的缺點看成個性"},
    {"x":877,"y":176,"width":408,"size":23,"align":"end","en":"Oh yeah? Hmm. Let me give it a shot.","ja":"へえ、そうなの？ じゃ、やってみるか","zh-Hans":"真的？嗯，那我来试试","zh-Hant":"是喔？嗯，那我來試試看"},
    {"x":25,"y":486,"width":414,"size":22,"en":"Hmm… Your quirks? You’re boring as fuck?\nAnd you seem to think you’re hot shit.","ja":"えーと…お前の個性はクソつまんないとこ？\nあと、自分を大物だと勘違いしてるとこかな","zh-Hans":"嗯…你的个性嘛，无聊得要死？\n还有，真他妈把自己当个人物了","zh-Hant":"嗯…你的個性嘛，無聊得要命？\n還有，真他媽以為自己是個什麼大人物"},
    {"x":475,"y":487,"width":399,"size":22,"en":"Those are pretty common quirks, but on you\nthey feel special.","ja":"よくある個性だけど、お前のだと思うと\n特別に感じるよ。","zh-Hans":"虽然都是些很常见的个性，可长在你身上，\n我就觉得很特别。","zh-Hant":"雖然都是些很常見的個性，但因為是你，\n我就覺得很特別。"},
    {"x":874,"y":663,"width":151,"size":22,"align":"end","en":"You’re welcome.","ja":"どういたしまして","zh-Hans":"不客气","zh-Hant":"不客氣"}
  ]},
  "1079": {height:900,mask:"masks/1079.png",
    original:"휴... 비록 작업물이 잘 나오진 않았지만 최소한 나 혼자라도 즐거웠으니까 그걸로 충분한 것 아닐까? 어, 맞아 진심 공감 혼자로 충분하지 진짜 제발 혼자 문 닫고 즐겼으면 좋겠어 진짜 죽여버리기 전에 한번만 더 니 작업 나한테 보여주면 죽이려고 했어 진심으로",
    lines:[
    {"x":25,"y":174,"width":413,"size":23,"en":"Sigh… It didn’t turn out great, but at least\nI enjoyed it, even if I was the only one.\nIsn’t that enough?","ja":"はあ…いい出来じゃなかったけど、\nせめて自分一人でも楽しめたんだから\nそれで十分じゃないかな？","zh-Hans":"唉…虽然作品做得不怎么样，\n但哪怕只有我一个人乐在其中，\n不也就够了吗？","zh-Hant":"唉…雖然作品做得不怎麼樣，\n但就算只有我一個人樂在其中，\n不也就夠了嗎？"},
    {"x":873,"y":174,"width":365,"size":24,"align":"end","en":"Yeah. Couldn’t agree more.\nJust you is plenty.","ja":"うん、ほんとそう思う。\n一人で十分だよ","zh-Hans":"对，太同意了。\n你一个人就够了","zh-Hant":"對，完全同意。\n你一個人就夠了"},
    {"x":437,"y":484,"width":393,"size":23,"align":"end","en":"Seriously, please shut the door and enjoy it\nby yourself before I actually kill you.","ja":"頼むからドア閉めて一人で楽しんでくれよ\nマジでぶっ殺す前に","zh-Hans":"真的，求你关起门来自己一个人乐吧，\n趁我还没真弄死你","zh-Hant":"拜託你把門關起來自己一個人爽就好，\n趁我還沒真的宰了你"},
    {"x":874,"y":484,"width":390,"size":23,"align":"end","en":"I was gonna kill you if you showed me\nyour work one more time. I mean it.","ja":"あと一回お前の作品見せられたら\n殺そうと思ってたんだよ、本気で","zh-Hans":"你要是再给我看一次你的作品，\n我就打算杀了你。说真的","zh-Hant":"你要是再給我看一次你的作品，\n我就打算殺了你。我是說真的"}
  ]},
  "1155": {height:900,mask:"masks/1155.png",
    original:"실용주의 철학으로 유명한 윌리엄 제임스가 말했습니다. \"행복해서 웃는 것이 아니라 웃어서 행복한 것이다.\" 행복을 위해 항상 웃는 우리는 인생 앞에 선 한 명의 광대에 불과하다는 삶의 잔인한 교훈 행복 주세요 제임스는 행복하게 살았답니다. 짤랑",
    lines:[
    {"x":28,"y":188,"width":408,"size":23,"en":"William James, famous for his philosophy\nof pragmatism, once said,","ja":"プラグマティズムの哲学で有名な\nウィリアム・ジェームズは言いました。","zh-Hans":"以实用主义哲学闻名的威廉·詹姆斯\n曾经说过，","zh-Hant":"以實用主義哲學聞名的威廉・詹姆士\n曾經說過，"},
    {"x":28,"y":254,"width":407,"size":23,"en":"“We don’t smile because we’re happy.","ja":"「幸せだから笑うのではない。","zh-Hans":"“不是因为幸福才笑，","zh-Hant":"「不是因為幸福才笑，"},
    {"x":433,"y":287,"width":395,"size":23,"align":"end","en":"We’re happy because we smile.”","ja":"笑うから幸せなのだ。」","zh-Hans":"而是因为笑才幸福。”","zh-Hant":"而是因為笑才幸福。」"},
    {"x":465,"y":189,"width":410,"size":24,"en":"We who keep smiling to be happy","ja":"幸せになるためにいつも笑う私たちは","zh-Hans":"我们为了幸福，总是笑着，","zh-Hant":"我們為了幸福，總是笑著，"},
    {"x":27,"y":502,"width":409,"size":23,"en":"are mere clowns performing for life itself.\nA cruel lesson life teaches us.","ja":"人生の前では道化師にすぎないという\n人生の残酷な教訓","zh-Hans":"到头来不过是人生面前的一个小丑。\n这是生活给我们的残酷教训","zh-Hant":"到頭來不過是人生面前的一個小丑。\n這是生活給我們的殘酷教訓"},
    {"x":390,"y":572,"width":95,"size":19,"align":"middle","en":"Spare a\nlittle\nhappiness?","ja":"幸せを\nください","zh-Hans":"请给点\n幸福吧","zh-Hant":"請給點\n幸福吧"},
    {"x":464,"y":502,"width":410,"size":25,"en":"And James lived happily ever after.","ja":"ジェームズは幸せに暮らしましたとさ。","zh-Hans":"詹姆斯从此过上了幸福的生活。","zh-Hant":"詹姆士從此過著幸福快樂的日子。"},
    {"x":583,"y":744,"width":54,"size":19,"angle":16,"en":"Clink","ja":"チャリン","zh-Hans":"叮当","zh-Hant":"叮噹"}
  ]},
  "1158": {height:900,mask:"masks/1158.png",
    original:"모두가 더 나은 미래를 믿으며 희망을 잃지 않는 사회를 상상해보자 아무도 포기하지 않는, 바로 버티기 난이도 극악(極惡)의 사회 오래 달리는 능력으로 생존해왔던 인류의 유전자가 이제는 더 높은 차원의 희망 배틀을 부르짖는다 몫은 한정되어있으나 나가떨어지는 사람은 아무도 없다",
    lines:[
    {"x":26,"y":175,"width":411,"size":23,"en":"Imagine a society where everyone believes\nin a better future and never loses hope.","ja":"誰もがより良い未来を信じ、希望を\n失わない社会を想像してみよう","zh-Hans":"想象一个人人都相信未来会更好、\n永远不失去希望的社会","zh-Hant":"想像一個人人都相信未來會更好、\n永遠不失去希望的社會"},
    {"x":465,"y":175,"width":410,"size":23,"en":"Nobody gives up. A society where holding\nout means playing on Nightmare difficulty.","ja":"誰一人諦めない。つまり、耐久戦の\n難易度が極悪な社会だ","zh-Hans":"没人放弃。换句话说，在这样的社会里，\n比谁更能熬，是地狱级难度。","zh-Hant":"沒人放棄。換句話說，在這樣的社會裡，\n比誰撐得久，難度是地獄級。"},
    {"x":27,"y":487,"width":409,"size":23,"en":"The genes that let humanity survive by\nrunning long distances now cry out for\na whole new level of competitive hoping.","ja":"長距離を走る力で生き延びてきた人類の\n遺伝子が、今やさらに高次元の\n希望バトルを叫んでいる","zh-Hans":"人类曾靠长跑能力生存下来，\n如今这些基因正呐喊着，\n来场更高段位的希望大乱斗吧！","zh-Hant":"人類曾靠長跑能力存活下來，\n如今這些基因正吶喊著，\n來場更高層次的希望大亂鬥吧！"},
    {"x":464,"y":487,"width":411,"size":24,"en":"There’s only so much to go around,\nbut nobody drops out.","ja":"分け前には限りがあるのに\n誰一人脱落しない","zh-Hans":"能分的就那么多，却没有一个人出局","zh-Hant":"能分的就這麼多，卻沒有半個人出局"}
  ]},
  "1166": {height:900,mask:"masks/1166.png",
    original:"만물에 인간의 마음과 유사한 심적인 성질이 깃들어 있다는 생각이 있습니다 마음? 그거 좆도 아니다 그딴 거 돌멩이도 갖고 있다 스스로 소중하다고 착각하지 마라 깝.치지 마쇼 마음을 가진 만물은 서로 유기적인 관계를 이루며 전체가 하나의 거대한 외로움 같은 거라는 생각",
    lines:[
    {"x":26,"y":181,"width":412,"size":23,"en":"There’s a theory that everything possesses\nsomething akin to the human mind.","ja":"万物には人間の心に似た精神的な性質が\n宿っているという考え方があります","zh-Hans":"有一种观点认为，万物都具有\n类似于人类心灵的精神属性","zh-Hant":"有一種觀點認為，萬物都具有\n類似於人類心靈的精神屬性"},
    {"x":466,"y":181,"width":407,"size":23,"en":"A mind? Big fucking deal. Even a rock’s\ngot one of those. Don’t go thinking\nyou’re special.","ja":"心？ んなもんクソの価値もない。\n石ころだって持ってるぞ。\n自分が特別な存在だと思うなよ","zh-Hans":"心灵？那他妈算个屁。\n连石头都有那玩意儿。\n别以为自己有多金贵","zh-Hant":"心靈？那他媽算個屁。\n連石頭都有那玩意兒。\n別以為自己有多寶貝"},
    {"x":761,"y":291,"width":100,"size":22,"align":"middle","en":"Get over\nyourself.","ja":"調子に\n乗るなよ","zh-Hans":"少。嘚瑟","zh-Hant":"少。臭屁"},
    {"x":27,"y":491,"width":409,"size":23,"en":"All things with minds form a living web\nof relationships,","ja":"心を持つ万物は互いに有機的に結びつき","zh-Hans":"万物都有心灵，彼此有机地联系在一起","zh-Hant":"萬物都有心靈，彼此有機地連結在一起"},
    {"x":464,"y":491,"width":412,"size":24,"en":"and the thought occurs to me that it all\nadds up to one immense loneliness.","ja":"その全体が一つの巨大な孤独みたいな\nものなんじゃないか、という考え","zh-Hans":"想到这一切合在一起，\n就像一个巨大的孤独","zh-Hant":"想到這一切合在一起，\n就像一個巨大的孤獨"}
  ]},
  "1194": {height:900,mask:"masks/1194.png",
    original:"신 죽었다없다는 발언은 종교를 가진 사람들에게 인간이 자행하는 야생동물 서식지 파괴나 마찬가지 아닐까요 신은 없다 가치에 우위가 있다는 생각에서 비롯된 폭력 그 무너진 총체성이 다시 살아나길 기다리느라 갈 곳을 잃은 거죠",
    lines:[
    {"x":27,"y":191,"width":307,"size":23,"en":"Saying “God’s dead, there is no God”","ja":"神は死んだ、神はいないという発言は","zh-Hans":"说什么“上帝死了，根本没有上帝”","zh-Hant":"說什麼「上帝死了，根本沒有上帝」"},
    {"x":466,"y":191,"width":409,"size":23,"en":"isn’t that, to people of faith, a bit like\nwhat we humans do to wild animals when\nwe destroy their habitats?","ja":"信仰を持つ人たちにとっては、人間が\n野生動物のすみかを破壊するのと\n同じことじゃないでしょうか","zh-Hans":"对有信仰的人来说，这不就跟人类\n破坏野生动物的栖息地\n一样吗","zh-Hant":"對有信仰的人來說，這不就跟人類\n破壞野生動物的棲地\n一樣嗎"},
    {"x":819,"y":431,"width":42,"size":14,"align":"middle","angle":-7,"en":"There is\nno God.","ja":"神は\nいない","zh-Hans":"没有\n上帝","zh-Hant":"沒有\n上帝"},
    {"x":27,"y":501,"width":410,"size":23,"en":"Violence born of the belief that some\nvalues outrank others.","ja":"価値に優劣があるという考えから\n生まれる暴力","zh-Hans":"认为价值有高低之分，\n由此而生的暴力","zh-Hant":"認為價值有高低之分，\n由此而生的暴力"},
    {"x":465,"y":501,"width":409,"size":23,"en":"They wait for that shattered whole to come\nback to life, left with nowhere to go.","ja":"崩れた全体性がよみがえるのを\n待つうちに、行き場を失ったんです","zh-Hans":"等着那破碎的整体重新活过来，\n等到无处可去了","zh-Hant":"等著那破碎的整體重新活過來，\n等到無處可去了"}
  ]},
  "1241": {height:900,mask:"masks/1241.png",
    original:"장내 미생물에게도 좌지우지되는 인간의 감정 사실 개인의 감정이야말로 가장 \"내가 아닌\" 것이죠 웃어서 행복한 것이다 마음이 이끄는 대로 가셨나요...? FOLLOW YOUR 잘못 가셨습니다 WRONG WAY",
    lines:[
    {"x":34,"y":181,"width":401,"size":24,"en":"Even the microbes in your gut can sway\nyour emotions.","ja":"腸内細菌にすら左右される人間の感情","zh-Hans":"人的情绪，连肠道微生物\n都能左右","zh-Hant":"人的情緒，連腸道微生物\n都能左右"},
    {"x":465,"y":181,"width":401,"size":24,"en":"In fact, the least “you” thing about you\nis how you feel.","ja":"実は自分の感情こそが、最も\n「自分ではない」ものなんです","zh-Hans":"其实，最“不属于自己”的，\n恰恰是自己的情绪","zh-Hant":"其實，最「不是自己」的，\n恰恰是自己的情緒"},
    {"x":810,"y":370,"width":81,"size":19,"align":"middle","en":"We’re happy\nbecause\nwe smile.","ja":"笑うから\n幸せなの\nだ。","zh-Hans":"因为笑\n才幸福","zh-Hant":"因為笑\n才會\n幸福"},
    {"x":34,"y":485,"width":402,"size":25,"en":"So you followed your heart…?","ja":"心のままに進みましたか…？","zh-Hans":"你跟着自己的心走了…？","zh-Hant":"你跟著自己的心走了…？"},
    {"x":464,"y":484,"width":398,"size":25,"en":"You went the wrong way.","ja":"道を間違えましたね","zh-Hans":"您走错了","zh-Hant":"您走錯了"}
  ]},
  "1285": {height:900,mask:"masks/1285.png",
    original:"스티브 잡스는 인도 여행 중 명상을 접한 뒤 30년 넘게 하루도 거르지 않고 수련을 했다 이너피스 그리고 괴물이 되었다 크르르... 자본주의의 괴물 물어! 컹컹! 마음챙김이란 자기애(이기심)를 극한으로 밀어붙이는 기술이다",
    lines:[
    {"x":35,"y":189,"width":403,"size":23,"en":"After discovering meditation on a trip to\nIndia, Steve Jobs kept at it for\nover 30 years without missing a day.","ja":"インド旅行で瞑想に出会ったスティーブ・\nジョブズは、30年以上一日も欠かさず\n修行を続けた","zh-Hans":"史蒂夫·乔布斯在印度旅行时接触到冥想，\n此后修行了三十多年，\n一天也没落下","zh-Hant":"史蒂夫・賈伯斯在印度旅行時接觸到冥想，\n此後修行了三十多年，\n一天也沒間斷"},
    {"x":274,"y":307,"width":133,"size":22,"en":"Inner peace","ja":"インナーピース","zh-Hans":"内心平静","zh-Hant":"內心平靜"},
    {"x":465,"y":191,"width":396,"size":25,"en":"And became a monster.","ja":"そして怪物になった","zh-Hans":"然后变成了怪物","zh-Hant":"然後變成了怪物"},
    {"x":493,"y":416,"width":106,"size":24,"en":"Grrrr…","ja":"グルル…","zh-Hans":"呜噜噜…","zh-Hant":"嗚嚕嚕…"},
    {"x":34,"y":492,"width":289,"size":23,"en":"A monster of capitalism.","ja":"資本主義の怪物","zh-Hans":"资本主义的怪物","zh-Hant":"資本主義的怪物"},
    {"x":235,"y":625,"width":62,"size":22,"align":"middle","en":"Sic ’em!","ja":"噛め！","zh-Hans":"咬！","zh-Hant":"咬！"},
    {"x":373,"y":598,"width":67,"size":18,"en":"Arf arf!","ja":"ワンワン!","zh-Hans":"汪汪！","zh-Hant":"汪汪！"},
    {"x":465,"y":492,"width":401,"size":23,"en":"Mindfulness is the art of pushing self-love\n(selfishness) to its absolute limit.","ja":"マインドフルネスとは自己愛（利己心）を\n極限まで突き詰める技術である","zh-Hans":"正念，就是把自爱（自私）\n推向极致的技术","zh-Hant":"正念，就是把自愛（自私）\n推向極致的技術"}
  ]},
  "1291": {height:900,mask:"masks/1291.png",
    original:"회피형의 문제점 느려.. 어쭙잖은 실력으로 나대다가 더 처맞음 진짜 회피형은 피하는 게 보이지도 않아서 마치 모든 문제가 빗나가는 것처럼 보인다 우와 피융 피융 자기 자신을 버렸기 때문",
    lines:[
    {"x":33,"y":188,"width":247,"size":23,"en":"The avoidant type’s problem","ja":"回避型の問題点","zh-Hans":"回避型的问题","zh-Hant":"逃避型的問題"},
    {"x":315,"y":403,"width":85,"size":23,"align":"middle","weight":800,"en":"Too slow…","ja":"遅い…","zh-Hans":"太慢了…","zh-Hant":"太慢了…"},
    {"x":462,"y":188,"width":407,"size":22,"en":"They show off their half-assed dodging skills\nand get their asses kicked even harder.","ja":"半端な腕でイキって余計にボコられる","zh-Hans":"三脚猫的躲闪功夫还敢嘚瑟，挨揍挨得更惨","zh-Hant":"閃躲功夫半吊子還敢耍帥，結果被揍得更慘"},
    {"x":32,"y":491,"width":405,"size":23,"en":"You can’t even see a true avoidant dodge.\nIt just looks like every problem misses\nthem.","ja":"本物の回避型は避ける動きすら見えず、\nまるであらゆる問題のほうが\n的を外しているように見える","zh-Hans":"真正的回避型，你根本看不见他躲，\n就好像所有问题都自己打偏了","zh-Hant":"真正的逃避型，你根本看不見他閃躲，\n看起來就像是所有問題都自己打偏了"},
    {"x":393,"y":593,"width":59,"size":22,"align":"middle","en":"Wow","ja":"すごい","zh-Hans":"哇","zh-Hant":"哇"},
    {"x":289,"y":631,"width":59,"size":17,"en":"Zing","ja":"ヒュン","zh-Hans":"咻","zh-Hant":"咻"},
    {"x":119,"y":665,"width":59,"size":17,"en":"Zing","ja":"ヒュン","zh-Hans":"咻","zh-Hant":"咻"},
    {"x":463,"y":491,"width":404,"size":23,"en":"Because they’ve thrown themselves away.","ja":"自分自身を捨てたからだ","zh-Hans":"因为他把自己扔了","zh-Hant":"因為他把自己丟了"}
  ]},
  "1294": {height:900,mask:"masks/1294.png",
    original:"가끔씩 와 진짜 사주팔자라는 게 있나? 싶을 때가 있다 火 水 木 金 土 대박 그렇다면 진짜 있다고 가정을 해봅시다 그 원리를 만든 존재가 있겠죠 죽어! 탕 그딴 거 만들지 마라 좆팔놈아 여긴 자유민주주의의 나라다",
    lines:[
    {"x":33,"y":193,"width":403,"size":23,"en":"Sometimes I think, wow, could your fate\nreally be set at birth?","ja":"たまに思う。うわ、四柱推命って\nマジで当たるのか？","zh-Hans":"有时我会想，哇，难道生辰八字\n这东西真能定命？","zh-Hant":"有時我會想，哇，難道生辰八字\n這東西真的能決定命運？"},
    {"x":312,"y":389,"width":112,"size":24,"en":"No way!","ja":"すげえ","zh-Hans":"神了","zh-Hant":"太神了"},
    {"x":462,"y":192,"width":405,"size":23,"en":"Well then, let’s assume it really is.","ja":"じゃあ、本当だと仮定しましょう","zh-Hans":"那就假设真有这么回事吧","zh-Hant":"那就假設真有這麼一回事吧"},
    {"x":33,"y":496,"width":402,"size":23,"en":"Somebody must’ve made that rule.","ja":"その仕組みを作った存在がいるはずです","zh-Hans":"那总得有谁定下这套规矩吧","zh-Hant":"那總得有誰訂下這套規則吧"},
    {"x":463,"y":497,"width":64,"size":23,"en":"Die!","ja":"死ね！","zh-Hans":"去死！","zh-Hant":"去死！"},
    {"x":576,"y":530,"width":112,"size":49,"weight":900,"en":"BANG","ja":"バン","zh-Hans":"砰","zh-Hant":"砰"},
    {"x":463,"y":715,"width":402,"size":23,"en":"Don’t make up shit like that, you fucker!\nThis is a liberal democracy!","ja":"そんなもん作ってんじゃねえよクソ野郎！\nここは自由民主主義の国だぞ","zh-Hans":"少他妈搞这套，你个王八蛋！\n我们这儿是自由民主国家","zh-Hant":"少他媽搞這一套，你這個王八蛋！\n這裡是自由民主國家"}
  ]},
  "1309": {height:900,mask:"masks/1309.png",
    original:"나 이번에 창작지원금 받았잖어 우와 예술인패스 ART PASS 난 예술가고 난 예술가고? 넌 아니지~ 체제의 지원을 받다니 너 완전 상징적이다~ ^^/",
    lines:[
    {"x":34,"y":196,"width":400,"size":25,"en":"I got that arts grant this time.","ja":"俺、今回創作助成金もらったんだよね","zh-Hans":"我这回拿到创作补助金了","zh-Hant":"我這次拿到創作補助金了耶"},
    {"x":867,"y":197,"width":111,"size":26,"align":"end","en":"Wow","ja":"すごい","zh-Hans":"哇","zh-Hant":"哇"},
    {"x":491,"y":328,"width":58,"size":14,"angle":6,"stroke":"#ececec","en":"Artist\n  Pass","ja":"芸術家\n パス","zh-Hans":"艺术家\n 通行证","zh-Hant":"藝術家\n 通行證"},
    {"x":570,"y":296,"width":56,"size":7,"stroke":"#ececec","en":"I’m an artist…","ja":"私は芸術家で、","zh-Hans":"我是艺术家，","zh-Hant":"我是藝術家，"},
    {"x":570,"y":348,"width":56,"size":7,"stroke":"#ececec","en":"I’m an artist…?","ja":"私は芸術家で？","zh-Hans":"我是艺术家？","zh-Hant":"我是藝術家？"},
    {"x":636,"y":348,"width":61,"size":7,"stroke":"#ececec","en":"And you’re nooot～","ja":"君は違う～","zh-Hans":"你不是呀～","zh-Hant":"你不是呀～"},
    {"x":34,"y":501,"width":397,"size":23,"en":"The establishment’s funding you?\nYou’re an icon~","ja":"体制に支援されるなんて、\n君ってすごく象徴的だね〜","zh-Hans":"居然得到了体制的扶持，\n你可真有象征意义啊～","zh-Hant":"居然得到體制的支持，\n你還真有象徵意義啊～"}
  ]},
  "1335": {height:900,mask:"masks/1335.png",
    original:"붕방붕방붕방... ... .",
    lines:[
    {"x":33,"y":485,"width":324,"size":28,"en":"Vrrm vram vrrm vram vrrm vram… … .","ja":"ブンバンブンバンブンバン… … .","zh-Hans":"嗡咣嗡咣嗡咣… … .","zh-Hant":"嗡鏘嗡鏘嗡鏘… … ."}
  ]},
  "1341": {height:900,mask:"masks/1341.png",
    original:"왜 사는지 모르는 건 이런 거예요 어떤 생명은 왜 살아야 되는지 한 번도 묻지 않고 그런 삶을 그냥 살죠 죽을 이유가 없어요 살 이유가 없는 만큼 찹찹찹,,, 그래서 그냥 죽여지고 아무도 그 이유를 안 물어보고 아삭-",
    lines:[
    {"x":34,"y":184,"width":399,"size":24,"en":"This is what it’s like to not know why you live.","ja":"なぜ生きるのかわからないって、こういうことです","zh-Hans":"不知道自己为什么活着，就是这么回事","zh-Hant":"不知道自己為什麼活著，就是這麼回事"},
    {"x":464,"y":184,"width":401,"size":23,"en":"Some creatures just live their lives without\never asking why they should.","ja":"なぜ生きなきゃいけないのか一度も問わず\nただそうやって生きる命もあります","zh-Hans":"有些生命从来不问为什么要活，\n就那么活着","zh-Hant":"有些生命從來不問為什麼要活，\n就那樣活著"},
    {"x":34,"y":488,"width":397,"size":24,"en":"They have no reason to die.\nJust as they have no reason to live.","ja":"死ぬ理由がないんです。\n生きる理由がないのと同じくらい","zh-Hans":"没有理由死，\n就跟没有理由活一样","zh-Hant":"沒有理由死，\n就跟沒有理由活一樣"},
    {"x":237,"y":641,"width":100,"size":19,"angle":20,"en":"tap tap tap,,,","ja":"タタタッ…","zh-Hans":"哒哒哒…","zh-Hant":"噠噠噠…"},
    {"x":464,"y":488,"width":401,"size":23,"en":"So they just get killed,\nand nobody asks why.","ja":"だからただ殺されて、\n誰もその理由を聞かない","zh-Hans":"所以就这么被杀了，\n也没人问为什么","zh-Hant":"所以就這麼被殺了，\n也沒人問為什麼"},
    {"x":714,"y":613,"width":77,"size":20,"angle":17,"en":"Crunch","ja":"サクッ","zh-Hans":"咔嚓","zh-Hant":"喀嚓"}
  ]},
  "1411": {height:900,mask:"masks/1411.png",
    original:"누가 우리 자연 파괴했어! (부자)인간이ㅠ 죽는 건 다른 힘없는 생명체들 ㅋㅋ(가난한 사람들) 자연은 강약약강입니다 kobaco 공익광고협의회",
    lines:[
    {"x":35,"y":173,"width":305,"size":24,"en":"Who trashed our natural world?!","ja":"うちの自然を壊したのは誰だ！","zh-Hans":"谁破坏了咱们的大自然！","zh-Hant":"誰破壞了我們的大自然！"},
    {"x":439,"y":420,"width":172,"size":22,"align":"end","en":"(Rich) humans ;_;","ja":"（金持ちの）人間が；；","zh-Hans":"（有钱的）人类呜呜","zh-Hant":"（有錢的）人類嗚嗚"},
    {"x":465,"y":172,"width":103,"size":22,"en":"Who dies?","ja":"死ぬのは","zh-Hans":"死的是","zh-Hant":"死的是"},
    {"x":35,"y":475,"width":398,"size":23,"en":"Other defenseless creatures lol","ja":"ほかの弱い生き物たちｗｗ","zh-Hans":"别的弱小生物哈哈","zh-Hant":"其他弱小的生物哈哈"},
    {"x":35,"y":509,"width":163,"size":23,"en":"(Poor people)","ja":"（貧乏人）","zh-Hans":"（穷人）","zh-Hant":"（窮人）"},
    {"x":464,"y":474,"width":400,"size":24,"en":"Nature bows to the strong and bullies the weak.","ja":"自然は強い者に弱く、弱い者に強いのです","zh-Hans":"大自然欺软怕硬","zh-Hant":"大自然欺善怕惡"},
    {"x":867,"y":723,"width":158,"size":16,"align":"end","en":"Public Service Ad Council","ja":"公共広告協議会","zh-Hans":"公益广告协议会","zh-Hant":"公益廣告協議會"}
  ]},
  "1479": {height:900,mask:"masks/1479.png",
    original:"사랑 받을 용기 시발 뒤져 바퀴벌레 다음날 <먹고 남긴 음식> 헉... 나를 싫어하는 거 아니었나? 냠냠 헤헤... 헤헤... 속으로는 날 좋아하나봐 쾅 아삭-",
    lines:[
    {"x":32,"y":144,"width":551,"size":33,"weight":900,"en":"The Courage to Be Loved","ja":"愛される勇気","zh-Hans":"被爱的勇气","zh-Hant":"被愛的勇氣"},
    {"x":34,"y":187,"width":357,"size":24,"en":"Die, you fucking cockroach!","ja":"くたばれクソゴキブリ","zh-Hans":"死蟑螂，给老子去死！","zh-Hant":"幹，死蟑螂，去死啦！"},
    {"x":507,"y":191,"width":82,"size":18,"align":"middle","en":"Next day","ja":"翌日","zh-Hans":"第二天","zh-Hant":"隔天"},
    {"x":470,"y":271,"width":294,"size":23,"en":"<Leftovers>","ja":"〈食べ残し〉","zh-Hans":"〈吃剩的饭菜〉","zh-Hant":"〈吃剩的飯菜〉"},
    {"x":808,"y":339,"width":104,"size":21,"align":"middle","en":"Huh…?\nI thought\nyou hated\nme?","ja":"えっ…\n僕のこと\n嫌いじゃ\nなかったの？","zh-Hans":"咦…\n你不是\n讨厌我\n吗？","zh-Hant":"咦…\n你不是\n很討厭我\n嗎？"},
    {"x":34,"y":489,"width":148,"size":22,"en":"Nom nom","ja":"もぐもぐ","zh-Hans":"吧唧吧唧","zh-Hant":"嚼嚼"},
    {"x":81,"y":579,"width":64,"size":19,"en":"Hehe…","ja":"へへ…","zh-Hans":"嘿嘿…","zh-Hant":"嘿嘿…"},
    {"x":356,"y":614,"width":68,"size":19,"en":"Hehe…","ja":"へへ…","zh-Hans":"嘿嘿…","zh-Hant":"嘿嘿…"},
    {"x":80,"y":644,"width":94,"size":20,"align":"middle","en":"You must\nsecretly\nlike me.","ja":"ほんとは\n僕のこと\n好きなんだ","zh-Hans":"原来你\n心里还是\n喜欢我的","zh-Hant":"原來你\n心裡還是\n喜歡我的"},
    {"x":641,"y":526,"width":104,"size":29,"weight":700,"en":"BAM","ja":"バン","zh-Hans":"砰","zh-Hant":"砰"},
    {"x":497,"y":652,"width":63,"size":20,"angle":0,"en":"Crunch","ja":"サクッ","zh-Hans":"咔嚓","zh-Hant":"喀嚓"}
  ]},
  "0032": {height:900,mask:"masks/0032.png",precompose:true,
    original:"그럼 니가 가진 이런 독특함이란 게 겨우, 단지, 오래전 실수로 떨어트려서 생긴 찌그러짐에 불과하다는 거야? 왜 그렇지? 가끔은 전부 이해할 수 있을 것 같기도 해 결국 모두 찌그러진 것들끼리 서로 쓰다듬어주는 거고, 그걸 바라보는 안 찌그러진 애들의 이해할 수 없다는 표정인 거",
    lines:[
    {"x":28,"y":180,"width":411,"size":25,"en":"So all that makes you unique\nis just, just a dent from when\nsomebody dropped you by\naccident a long time ago?","ja":"じゃあ、君のその個性って、\nただの、ほんの、昔うっかり\n落としたときについた\nへこみにすぎないってこと？","zh-Hans":"所以你身上这点独特之处，\n就只是，仅仅是，很久以前\n不小心摔了一下留下的\n一个凹痕？","zh-Hant":"所以你身上這點與眾不同的地方，\n就只是、僅僅是，很久以前\n不小心摔了一下留下的\n一個凹痕？"},
    {"x":467,"y":180,"width":165,"size":25,"layout":{"ja":{"width":140}},"en":"How come?","ja":"なんでだろう？","zh-Hans":"怎么回事？","zh-Hant":"怎麼回事？"},
    {"x":464,"y":397,"width":409,"size":25,"layout":{"en":{"y":398,"size":23}},"en":"Sometimes I feel like I can almost make\nsense of it all.","ja":"たまに、何もかもわかりそうな\n気がする","zh-Hans":"有时候我觉得，差一点就能\n全想明白了","zh-Hant":"有時候我覺得，好像差一點就能\n全想通了"},
    {"x":28,"y":489,"width":409,"size":25,"en":"In the end it’s just us dented things\ngently patting each other,","ja":"結局、へこんだもの同士で\nお互いをなでてるだけで、","zh-Hans":"说到底，就是一群磕凹了的东西\n在互相轻抚，","zh-Hant":"說穿了，就是一群撞凹了的東西\n在互相輕撫，"},
    {"x":466,"y":489,"width":408,"size":25,"en":"and the ones without a dent\nwatching us with that look on\ntheir faces like they just don’t get it.","ja":"それを見てるへこんでない連中が\nわけがわからないって顔を\nしてるってこと","zh-Hans":"那些没磕凹的家伙看着我们，\n一脸搞不懂我们在干吗的表情","zh-Hant":"而那些沒撞凹的傢伙看著我們，\n一臉搞不懂我們在幹嘛的表情"}
  ]},
  "0050": {height:651.78082,mask:"masks/0050.png",
    original:"애정결핍인 사람들을 보면서 나도 조금만 삐끗했으면 저렇게 됐을 거란 생각을 한다 아직도 그럴 기회들은 많고, 지금 이미 그러는지도 모르지 그치만 그럴 수가 없다. 소변대변 화장실 가서 몰래 보는 것처럼 방에서 혼자 끙끙거려야 하는 거 아닌가 애정을 갈구한다고 한푼씩 던져주는 사람은 없으니까 흑흑흐규",
    lines:[
    {"x":22,"y":47,"width":415,"size":24,"en":"When I see people starved for love,\nI think, one little slip and I’d have\nended up just like them.","ja":"愛情に飢えた人を見ると、\n自分もちょっと足を踏み外せば\nああなってたんだろうなと思う","zh-Hans":"看到那些缺爱的人，我就想，\n我要是稍微走错一步，\n也会变成那样吧","zh-Hant":"看到那些缺愛的人，我就想，\n我要是稍微走錯一步，\n也會變成那樣吧"},
    {"x":465,"y":49,"width":412,"size":24,"en":"Still plenty of chances. Hell,\nmaybe I’m doing it already.","ja":"まだまだチャンスはあるし、\nもうそうなってるのかもしれない","zh-Hans":"机会还多得是，\n没准我现在就已经是了","zh-Hant":"機會還多得是，\n搞不好我現在就已經是了"},
    {"x":22,"y":358,"width":416,"size":23,"en":"But I just can’t. You piss and shit\nin private, in the bathroom. Shouldn’t\nyou go strain alone in your room, too?","ja":"でも無理だ。小も大もトイレで\nこっそり済ますように、部屋で一人\nうんうん唸るもんじゃないのか","zh-Hans":"可我做不到。就像大小便都得躲进\n厕所里解决一样，这种事不也得\n一个人躲在房间里使劲哼哼吗","zh-Hant":"可是我辦不到。就像大小便都得躲進\n廁所裡解決一樣，這種事不也該\n自己躲在房裡用力哼哼嗎"},
    {"x":464,"y":358,"width":413,"size":23,"en":"Nobody’s gonna toss you a penny’s\nworth of love just ’cause you beg for it.\nSob, sob, sobbb…","ja":"愛を乞うたって、小銭みたいに\n恵んでくれる人なんていないんだし\nぐすっ、ぐすっ、ぐしゅっ","zh-Hans":"毕竟你就算讨爱，也没人会一毛\n一毛地扔给你啊 呜呜呜呜","zh-Hant":"畢竟就算你伸手討愛，也沒人會\n一塊一塊丟給你啊 嗚嗚嗚嗚"}
  ]},
  "0075": {height:900,mask:"masks/0075.png",
    original:"니가 사랑 받지 못한 건 못나서가 아냐 상대가 건강한 애착구조를 형성하지 못했기 때문이지 물론 좀 잘났으면 애정을 줄 정도로는 애착구조를 형성한 사람도 있긴 했겠지 모두가 양극단에서 놀진 않을 테니까 하지만! 니가 잘났어도 사랑을 주지 않았을 만큼 건강하지 못한 사람도 있었을 걸? 아마?",
    lines:[
    {"x":24,"y":179,"width":413,"size":23,"en":"You weren’t unloved because you\nweren’t good enough. They just never\ndeveloped a healthy attachment style.","ja":"愛されなかったのは君がダメだから\nじゃない。相手が健全な愛着を\n形成できてなかったからだよ","zh-Hans":"你没得到爱，不是因为你不够好，\n是因为对方没能形成\n健康的依恋模式","zh-Hant":"你沒得到愛，不是因為你不夠好，\n是因為對方沒能形成\n健康的依附模式"},
    {"x":464,"y":179,"width":412,"size":23,"en":"Sure, some were probably healthy enough\nto love you if you’d been a little better.\nPeople don’t all fall at either extreme.","ja":"そりゃ君がもう少しデキる子なら\n愛せる程度には健全な人もいただろうね。\nみんなが両極端なわけじゃないし","zh-Hans":"当然，有些人的依恋模式大概也健康到\n只要你再优秀点，就能给你爱了。\n毕竟也不是人人都走极端嘛","zh-Hant":"當然，有些人的依附模式大概也健康到\n只要你再優秀點，就能給你愛了。\n畢竟也不是每個人都走極端嘛"},
    {"x":24,"y":488,"width":413,"size":23,"en":"But! I bet some were so messed up\nthey wouldn’t have loved you even\nif you’d been great!","ja":"でも！ 君がどんなにデキる子でも\n愛せないほど不健全な人だって\nいたんじゃないかな？","zh-Hans":"但是！肯定也有人不健康到\n就算你很优秀，也不会爱你吧？","zh-Hant":"可是！一定也有人不健康到\n就算你很優秀，也不會愛你吧？"},
    {"x":876,"y":493,"width":170,"size":26,"align":"end","en":"Probably?","ja":"たぶん？","zh-Hans":"大概吧？","zh-Hant":"大概吧？"}
  ]},
  "0135": {height:900,mask:"masks/0135.png",
    original:"친구에게 하지 않을 거친 말은 너 스스로에게도 하지마 친구한테 안 할라고 나한테 하는 건데 씨발아 그럼 존나 누구한테 할까 불특정다수에게 분노를 쏟아? 막 씨발 걍 다 죽여? 어!!!!! 그리고 친구 없는 사람은 걍 뒤져도 된다는 말이냐? 친구 없으면 개존나 자살해도 되냐고 씨발롬아!!!!",
    lines:[
    {"x":28,"y":187,"width":410,"size":24,"en":"If you wouldn’t say something cruel\nto a friend, don’t say it to yourself.","ja":"友達には言わないようなひどいこと、\n自分にも言っちゃダメだよ","zh-Hans":"那些你不会对朋友说的狠话，\n也别对自己说","zh-Hant":"那些你不會對朋友說的狠話，\n也別對自己說"},
    {"x":466,"y":186,"width":409,"size":23,"en":"I say it to myself so I WON’T say it\nto my friends, asshole. Who the fuck\nelse am I supposed to say it to?","ja":"友達に言わねえために自分に言ってんだよ\nクソが。じゃあ他にどこのどいつに\n言やいいんだよ","zh-Hans":"老子就是为了不对朋友说才对自己说的，\n傻逼。那你他妈倒说说我该骂谁啊","zh-Hant":"幹你娘，老子就是為了不罵朋友\n才罵自己的啊，不然他媽的要罵誰啦"},
    {"x":29,"y":498,"width":408,"size":24,"en":"Take it out on random strangers?\nJust fucking kill ’em all?","ja":"そこらの他人に当たり散らせってか？\nもうクソ、皆殺しにすっか？","zh-Hans":"逮谁冲谁撒气？\n干脆他妈的全杀了？","zh-Hant":"隨便抓個路人出氣？\n乾脆他媽的全殺了？"},
    {"x":305,"y":549,"width":131,"size":36,"weight":700,"en":"HUH!!!!!","ja":"ああ!!!!!","zh-Hans":"啊!!!!!","zh-Hant":"蛤!!!!!"},
    {"x":465,"y":498,"width":411,"size":24,"en":"And what, people with no friends can\njust drop dead? Can I fucking kill myself\nif I have no friends, you piece of shit!!!!","ja":"あと友達いねえ奴はくたばっていいのか？\n友達いなきゃ自殺しちまっても\nいいのかっつってんだよクソ野郎!!!!","zh-Hans":"还有，没朋友的就活该去死是吧？\n老子问你，没朋友就他妈能自杀了\n是吧，狗杂种!!!!","zh-Hant":"還有，沒朋友的就可以去死了是嗎？\n老子問你，沒朋友就他媽的可以\n自殺了是不是，幹你娘!!!!"}
  ]},
  "0161": {height:900,mask:"masks/0161.png",
    original:"내 인생.. 망하면 어떡하지 잠깐! 심각하고 부정적인 고민은 이제 그만 그런 고민을 할 시기는 이미 옛날에 지나갔습니다 인생이 망한 것은 확정이고요 지금은 그 결과가 언제, 어떤 식으로 나타날 것이냐. 나는 거기에 어떻게 대처를 할 것이냐를 고민해야 하는 시기입니다 덜 어두운 미래를!",
    lines:[
    {"x":26,"y":190,"width":329,"size":24,"en":"What if my life… goes to hell?","ja":"人生…詰んだらどうしよう","zh-Hans":"我的人生……要是毁了怎么办","zh-Hant":"我的人生……要是毀了怎麼辦"},
    {"x":430,"y":239,"width":205,"size":54,"align":"end","weight":700,"en":"HOLD IT!","ja":"待った！","zh-Hans":"等等！","zh-Hant":"等等！"},
    {"x":465,"y":188,"width":412,"size":26,"en":"Enough of these dark,\nheavy thoughts.","ja":"深刻でネガティブな悩みは\nもうおしまい","zh-Hans":"别再想这些沉重又消极的\n问题了","zh-Hant":"別再想這些沉重又負面的\n問題了"},
    {"x":27,"y":496,"width":410,"size":25,"en":"The time to worry about that\nis long past. Your life has already\ngone to hell. That’s a given.","ja":"そんなことで悩む時期は\nとっくに過ぎました。\n人生が詰んだのはもう確定です","zh-Hans":"操心这个的阶段早就过去了。\n你的人生已经毁了，\n这是板上钉钉的事。","zh-Hant":"煩惱這個的階段早就過了。\n你的人生已經毀了，\n這是確定的事。"},
    {"x":464,"y":496,"width":412,"size":25,"en":"What you should be worrying about\nnow is when and how the effects\nwill kick in, and what you’re going\nto do about it.","ja":"今はその結果がいつ、どんな形で\n現れるか。自分はそれにどう\n対処するかを悩む時期です","zh-Hans":"你现在该操心的是，后果会在\n什么时候、以什么形式显现，\n到时候自己又该怎么应对。","zh-Hant":"你現在該煩惱的是，後果會在\n什麼時候、以什麼形式出現，\n到時候自己又該怎麼應付。"},
    {"x":680,"y":645,"width":379,"size":29,"align":"middle","weight":700,"en":"To a less bleak future!","ja":"より暗くない未来を！","zh-Hans":"为了不那么黑暗的未来！","zh-Hant":"為了沒那麼黑暗的未來！"}
  ]},
  "0206": {height:958.75,mask:"masks/0206.png",
    original:"구원 받고 천국 간다 삶에는 의미가 없다 둘 다 어차피 눈앞을 똑바로 마주하지 못한다는 건 똑같은데 걍 천국 가는 게 낫지 않을까.. 게다가 하나님은 얌전히 있는 좆밥 99마리보다 다시 찾은 한 마리의 양을 더 기뻐하신댔어 꺅~! 잠깐, 그럼 삶을 똑바로 마주한다는 선택지는?",
    lines:[
    {"x":26,"y":50,"width":411,"size":26,"en":"Get saved and go to heaven.","ja":"救われて天国に行く","zh-Hans":"得救，上天堂","zh-Hant":"得救，上天堂"},
    {"x":464,"y":50,"width":304,"size":26,"en":"Life has no meaning.","ja":"人生に意味はない","zh-Hans":"人生毫无意义","zh-Hant":"人生毫無意義"},
    {"x":26,"y":360,"width":412,"size":24,"en":"Either way I can’t face what’s\nright in front of me, so…","ja":"どっちみち目の前のものを直視\nできないのは同じだし","zh-Hans":"反正两种都一样，都是没法\n正视眼前的事，","zh-Hant":"反正兩種都一樣，都是沒辦法\n正視眼前的事，"},
    {"x":466,"y":355,"width":410,"size":21,"en":"Might as well go to heaven… Besides,\nGod’s happier to get one lost sheep back\nthan to have 99 little shits who stayed put.","ja":"どうせなら天国行くほうがよくないか…\nそれに神様は、おとなしくしてるザコ99匹より\n見つかった迷子の羊1匹のほうが嬉しいって","zh-Hans":"还不如上天堂呢……再说了，比起那99只\n安分守己的废物，上帝更为找回来的\n那一只羊高兴呢","zh-Hant":"那還不如上天堂……而且比起那99隻\n乖乖待著的廢物，上帝更為找回來的\n那一隻羊高興呢"},
    {"x":610,"y":469,"width":77,"size":22,"align":"middle","weight":700,"en":"Eee~!","ja":"きゃ〜！","zh-Hans":"呀～！","zh-Hant":"呀～！"},
    {"x":26,"y":667,"width":413,"size":23,"en":"Wait, what about the option of actually\nfacing life head-on?","ja":"待って、人生を直視するっていう\n選択肢は？","zh-Hans":"等等，那正视人生这个选项呢？","zh-Hant":"等等，那正視人生這個選項呢？"}
  ]},
  "0208": {height:900,mask:"masks/0208.png",
    original:"너무 쉬고 싶어... 그럼 쉬어 가끔은 아무것도 안 해도 괜찮아 그럼 월세는? 월세만 벌어 식비는? 전기세랑 공과금이랑 생활비는... 그럼 딱 그 정도만 벌어 이미 그러고 있는걸 뭐야 그럼 이미 쉬고 있었잖아 얼마나 더 쉬려고 밥도 안 먹고 숨도 안 쉬고 그냥 아예 쉬게? 그러든가 그럼",
    lines:[
    {"x":26,"y":188,"width":205,"size":25,"en":"I need a break…","ja":"ああ、休みたい…","zh-Hans":"好想歇一歇……","zh-Hant":"好想休息喔……"},
    {"x":437,"y":187,"width":201,"size":24,"align":"end","en":"Then take one.\nIt’s okay to do\nnothing sometimes.","ja":"じゃあ休みなよ。\nたまには何も\nしなくていいよ","zh-Hans":"那就歇啊，\n偶尔什么都不做\n也没关系","zh-Hant":"那就休息啊，\n偶爾什麼都不做\n也沒關係"},
    {"x":466,"y":189,"width":256,"size":25,"en":"What about rent?","ja":"じゃあ家賃は？","zh-Hans":"那房租呢？","zh-Hant":"那房租呢？"},
    {"x":874,"y":200,"width":199,"size":23,"align":"end","en":"Just earn rent.","ja":"家賃分だけ稼げば","zh-Hans":"就挣个房租呗","zh-Hant":"就賺房租啊"},
    {"x":468,"y":245,"width":315,"size":24,"en":"Food? The electric bill?\nUtilities, living expenses…","ja":"食費は？ 電気代とか\n公共料金とか生活費は…","zh-Hans":"饭钱呢？电费呢？\n水电煤气、生活费……","zh-Hant":"伙食費呢？電費呢？\n水電瓦斯、生活費……"},
    {"x":874,"y":306,"width":205,"size":24,"align":"end","en":"Then earn just\nenough for that.","ja":"じゃあその分だけ\n稼ぎなよ","zh-Hans":"那就挣够这些\n就行了","zh-Hant":"那就賺夠付這些的\n錢就好啦"},
    {"x":27,"y":498,"width":219,"size":24,"en":"I already do.","ja":"もうそうしてるよ","zh-Hans":"我现在就是啊","zh-Hant":"我現在就是啊"},
    {"x":437,"y":498,"width":202,"size":23,"align":"end","en":"Oh. So you’re\nalready taking\na break.","ja":"なんだ、じゃあ\nもう休んでる\nじゃん","zh-Hans":"什么嘛，那你\n这不已经在歇了嘛","zh-Hant":"搞什麼，那你\n已經在休息啦"},
    {"x":465,"y":495,"width":409,"size":22,"en":"How much more of a break do you need?\nStop eating, stop breathing, just take a\nbreak for good? Fine by me.","ja":"まだ休み足りないの？ 飯も食わずに\n息もせずに、もう永遠にお休みする？\nじゃあそうすれば","zh-Hans":"你还想怎么歇？饭也不吃了，气也\n不喘了，干脆一歇就不起来了？\n那随你呗","zh-Hant":"你還想休息到什麼程度？飯也不吃，\n氣也不喘，乾脆直接安息？\n那就隨你啊"}
  ]},
  "0245": {height:900,mask:"masks/0245.png",
    original:"일을 미루는 건 실패에 대한 두려움 때문이래 자신의 가치가 평가된다는 두려움에 대응하려는 시도라는 거야 그럼 게으른 게 아니고 겁쟁이인 거야? 아니 성취를 이루는 사람들은 용기를 가지고 두려움에 당당히 맞서는 멋진 사람들인 것이지... 그리고 세상은 바로 그 진정한 영웅들을 위해 존재하는 것이고 말야...",
    lines:[
    {"x":26,"y":183,"width":411,"size":23,"en":"They say we put things off for fear\nof failure. It’s a way of coping with\nthe fear of having our worth judged.","ja":"先延ばしするのは失敗が怖いからだって。\n自分の価値を評価される怖さに\nなんとか対処しようとしてるんだよ","zh-Hans":"听说拖延是因为害怕失败，\n是为了应对那种自身价值\n要被人评判的恐惧","zh-Hant":"聽說會拖延是因為害怕失敗，\n是在試著因應那種自身價值\n要被人評斷的恐懼"},
    {"x":465,"y":185,"width":410,"size":25,"en":"So I’m a coward instead of lazy?","ja":"じゃあ怠け者じゃなくて臆病者ってこと？","zh-Hans":"所以我不是懒，是怂？","zh-Hant":"所以我不是懶，是俗辣？"},
    {"x":26,"y":491,"width":411,"size":24,"en":"No. People who get things done are\namazing people with the courage\nto face their fears head-on…","ja":"いや、何かを成し遂げる人たちが、\n勇気を持って堂々と恐怖に立ち向かう\nかっこいい人たちなんだよ…","zh-Hans":"不，是那些有所成就的人特别了不起，\n他们能鼓起勇气，堂堂正正地\n直面恐惧……","zh-Hant":"不，是那些有所成就的人特別了不起，\n有勇氣堂堂正正地面對恐懼……"},
    {"x":465,"y":495,"width":410,"size":25,"en":"And the world exists for those\ntrue heroes, you see…","ja":"そして世界は、まさにその真の英雄たちの\nために存在するってわけさ…","zh-Hans":"而这世界正是为了这些真正的英雄\n才存在的啊……","zh-Hant":"而這世界正是為了這些真正的英雄\n才存在的啊……"}
  ]},
  "0314": {height:900,mask:"masks/0314.png",
    original:"어떤 사람도 그 존재를 두세 개의 핵심 요소로 설명할 수 있을 만큼 그렇게 단순하지 않아 하지만 그 이상의 설명은 필요하지도 않지 삶은 본능과 정신 같은 두 개의 극단 사이에서 흔들리는 것이 아니라, 수천의, 무수한 쌍의 극단 사이에서 진동하는 것이다 하지만 그 사이에서 진동하는 것은 어차피 너니까",
    lines:[
    {"x":26,"y":181,"width":411,"size":25,"en":"Nobody’s so simple you can explain\ntheir whole existence in terms of\ntwo or three key elements.","ja":"人間は誰一人、二つ三つの要素で\nその存在を説明しきれるほど\n単純じゃない","zh-Hans":"没有谁简单到只用两三个核心要素\n就能解释他整个人的存在","zh-Hant":"沒有人單純到只用兩三個核心要素\n就能解釋他整個人的存在"},
    {"x":465,"y":181,"width":410,"size":25,"en":"But then, who needs any more\nexplanation than that?","ja":"でも、それ以上の説明は\n必要でもない","zh-Hans":"不过也用不着解释得更多","zh-Hant":"不過也用不著解釋得更多"},
    {"x":26,"y":488,"width":410,"size":24,"en":"Life doesn’t just swing between two\nextremes like instinct and spirit.\nIt oscillates between thousands,\ncountless pairs of extremes.","ja":"生は本能と精神のような二つの極の\n間を揺れ動くのではなく、\n何千もの、無数の対をなす極の間で\n振動するのだ","zh-Hans":"人生并非在本能与精神这样的\n两个极端之间摇摆，而是在\n数千对、无数对极端之间振荡","zh-Hant":"人生並非在本能與精神這樣的\n兩個極端之間搖擺，而是在\n數千對、無數對極端之間振盪"},
    {"x":464,"y":490,"width":411,"size":25,"en":"But it’s still you oscillating\nbetween them, after all.","ja":"でも、その間で振動してるのは\nどうせ君だからね","zh-Hans":"可反正，在这中间振荡的\n还是你嘛","zh-Hant":"可是反正，在這之間振盪的\n還是你嘛"}
  ]},
  "0337": {height:900,mask:"masks/0337.png",
    original:"타인에 대한 사랑이 자기애의 한 스펙트럼으로 전락한 것이 아니라 애초부터 사람은 자기애밖에 몰랐으나 그걸 몇 가지로 쪼갤 수 있게 됐던 것이 아닌가 그리고 그것이 원래부터 자기애에 지나지 않았다는 것을 다시 기억해낸 거고 이제 다시 뗐다 붙였다 말이 뗐다지 떨어져본 적이 없겠지만",
    lines:[
    {"x":26,"y":180,"width":409,"size":24,"en":"Maybe love for others hasn’t been\nreduced to just one shade on the\nspectrum of self-love.","ja":"他人への愛が、自己愛のスペクトルの\n一部に成り下がったんじゃなくて","zh-Hans":"也许，并非对他人的爱沦为了\n自爱光谱中的一抹颜色，","zh-Hant":"也許，並非對他人的愛淪為了\n自愛光譜裡的一抹顏色，"},
    {"x":466,"y":180,"width":410,"size":24,"en":"Maybe self-love was all we ever knew,\nand at some point we learned to\nsplit it into a few different kinds.","ja":"そもそも人は自己愛しか知らなかったのが、\nそれをいくつかに分けられるように\nなったんじゃないか","zh-Hans":"而是人从一开始就只懂得自爱，\n后来才学会把它细分成几种，\n不是吗","zh-Hant":"而是人打從一開始就只懂得自愛，\n後來才學會把它細分成幾種，\n不是嗎"},
    {"x":26,"y":491,"width":411,"size":24,"en":"Then we remembered it was all just\nself-love to begin with.","ja":"で、もともと自己愛にすぎなかったって\nことを、また思い出したわけで","zh-Hans":"然后又想起来，原来那些从头到尾\n都不过是自爱","zh-Hant":"然後又想了起來，原來那些從頭到尾\n都不過是自愛"},
    {"x":466,"y":490,"width":411,"size":23,"en":"Now it’s pull apart, stick together, repeat.\nI say “apart.” I doubt they were ever\napart at all.","ja":"で、また離したりくっつけたり。\n離すなんて言っても、離れたことなんか\nないんだろうけど","zh-Hans":"现在又是拆开又是粘上。说是拆开，\n大概就没分开过吧","zh-Hant":"現在又拆開又黏回去。說是拆開，\n大概根本沒分開過吧"}
  ]},
  "0359": {height:900,mask:"masks/0359.png",
    original:"가진 게 없지만 인내와 끈기로 성취를 이뤄낸 사람들은 남들도 그만큼 끈기를 가졌으면 지금 그 자리에 있지도 못했을 텐데 남들한테 끈기를 가지라고 하면 안 되는 거 아닌가? 여러분, 끈기를 가지지 마십시오. 전우의 시체를 밟고 서라 가진 게 끈기밖에 없는 저같은 사람은 그럼 이제 굶어죽으란 말입니까!",
    lines:[
    {"x":25,"y":172,"width":412,"size":24,"en":"Those who started with nothing and\nmade it on sheer grit and perseverance…","ja":"何も持たずに忍耐と根気だけで\n成功を収めた人たちって、","zh-Hans":"那些一无所有，凭着忍耐和毅力\n取得成功的人，","zh-Hant":"那些一無所有，靠著耐心和毅力\n有所成就的人，"},
    {"x":463,"y":171,"width":414,"size":24,"en":"If everyone else had stuck it out too,\nthey wouldn’t be where they are now.\nSo shouldn’t they quit telling people\nto stick it out?","ja":"他の人も同じくらい粘ってたら今の地位に\nいられなかっただろうに、人に根気を\n持てなんて言っちゃダメじゃないか？","zh-Hans":"要是别人也有那份毅力，哪还有他们\n今天的位置？那他们是不是就不该\n劝别人要有毅力啊？","zh-Hant":"要是別人也有那份毅力，哪還有他們\n今天的位置？那他們是不是就不該\n勸別人要有毅力啊？"},
    {"x":26,"y":485,"width":386,"size":24,"en":"Folks, please don’t stick it out.","ja":"皆さん、根気は持たないでください。","zh-Hans":"各位，请不要有毅力。","zh-Hant":"各位，請不要有毅力。"},
    {"x":36,"y":596,"width":186,"size":24,"en":"Stand on the\ncorpses of your\ncomrades.","ja":"戦友の屍を\n踏みしめて立て","zh-Hans":"踩在战友的\n尸体上站起来","zh-Hant":"踩在戰友的\n屍體上站起來"},
    {"x":463,"y":482,"width":413,"size":23,"en":"What about people like me who’ve got\nnothing but grit? Are we supposed to starve!","ja":"根気しか取り柄のない私みたいな人間は、\nじゃあもう飢え死にしろって言うんですか！","zh-Hans":"那像我这种除了毅力什么都没有的人，\n您是要我活活饿死吗！","zh-Hant":"那像我這種除了毅力什麼都沒有的人，\n您是要我活活餓死嗎！"}
  ]},
  "0373": {height:675.61644,mask:"masks/0373.png",
    original:"여러분도 아무리 열악한 환경에서라도 저와같이 치열하게 노력한다면, 그런다고 성공할 수 있었으면 제가 여기에 서있지도 않았겠죠. 특별할 것도 없었을 테니까 여러분은 그저 제가 이뤄낸 것에 감탄하고 저를 존경의 눈빛으로 바라보며 찬양하면 됩니다. ...뭐 그래도 희망은 가지세요. 짝짝짝짝",
    lines:[
    {"x":24,"y":60,"width":414,"size":24,"en":"No matter how bad your circumstances,\nif you, too, work as hard as I did,","ja":"皆さんもどんなに恵まれない環境であれ、\n私と同じくらい必死に努力すれば、","zh-Hans":"无论处境多么艰难，各位只要\n像我一样拼命努力，","zh-Hant":"無論環境多麼惡劣，各位只要\n像我一樣拚命努力，"},
    {"x":465,"y":63,"width":411,"size":24,"en":"Well, if that were enough to succeed,\nI wouldn’t be up here, would I?\nThere’d be nothing special about me.","ja":"それで成功できるなら、私がここに\n立ってるわけないですよね。\n何も特別なことじゃなくなるんだから","zh-Hans":"要是这样就能成功，那我也不会\n站在这儿了吧。那我还有什么\n特别的呢","zh-Hant":"要是這樣就能成功，那我也不會\n站在這裡了吧。那我還有什麼\n特別的呢"},
    {"x":24,"y":374,"width":409,"size":24,"en":"All you need to do is marvel at what\nI’ve accomplished, gaze up at me\nin awe and sing my praises.","ja":"皆さんはただ私の成し遂げたことに感嘆し、\n尊敬のまなざしで私を見つめ、\nたたえてくださればいいんです。","zh-Hans":"各位只要惊叹于我的成就，\n用崇敬的目光注视我，\n再为我歌功颂德就行了。","zh-Hant":"各位只要讚嘆我的成就，\n用崇敬的眼神望著我，\n再歌頌我一番就行了。"},
    {"x":465,"y":374,"width":324,"size":23,"en":"…Still, don’t give up hope.","ja":"…まあ、希望は持ってください。","zh-Hans":"……不过，还是要有希望嘛。","zh-Hant":"……不過，還是要抱有希望啦。"},
    {"x":872,"y":633,"width":203,"size":22,"align":"end","weight":700,"en":"clap clap clap clap","ja":"パチパチパチパチ","zh-Hans":"啪啪啪啪","zh-Hant":"啪啪啪啪"}
  ]},
  "0387": {height:900,mask:"masks/0387.png",
    original:"그때, 아기 뻐꾸기는 생각했어요 열정과 끈기가 재능을 이긴다. 반짝이는 재능도 꾸준한 성실 앞에서는 무릎을 꿇는다. 재능보다 결국 그런 것들이 성공을 결정 짓는 요소가 되는 것은 사람들은 재능과 끈기를 구별할 능력이 없기 때문이다 재능 있는 놈이 살아남는 게 아니라 살아남는 놈이 재능 있는 것이다",
    lines:[
    {"x":26,"y":194,"width":410,"size":25,"en":"And then the little cuckoo thought…","ja":"その時、カッコウのひなは思いました","zh-Hans":"这时，小杜鹃心想","zh-Hant":"這時，小杜鵑心想"},
    {"x":465,"y":192,"width":410,"size":24,"en":"Passion and perseverance beat talent.\nEven the brightest talent bows\nbefore steady, diligent effort.","ja":"情熱と根気は才能に勝る。\nきらめく才能も、たゆまぬ努力の前には\nひざまずく。","zh-Hans":"热情和毅力胜过天赋。\n再耀眼的天赋，也得在日复一日的\n勤奋面前俯首称臣。","zh-Hant":"熱情和毅力勝過天分。\n再耀眼的天分，也得在持之以恆的\n勤奮面前俯首稱臣。"},
    {"x":26,"y":502,"width":411,"size":24,"en":"In the end, those things count for more\nthan talent in deciding who succeeds\nbecause people can’t tell talent\nfrom perseverance.","ja":"結局、才能よりもそうしたものが\n成功を左右するのは、人間には\n才能と根気を見分ける能力が\nないからだ","zh-Hans":"这些东西之所以比天赋更能决定\n一个人能否成功，是因为人们\n根本没有能力分辨天赋和毅力","zh-Hant":"這些東西之所以比天分更能決定\n一個人能否成功，是因為人們\n根本沒能力分辨天分和毅力"},
    {"x":466,"y":503,"width":410,"size":25,"en":"It’s not the talented ones who survive.\nIt’s the ones who survive who’re talented.","ja":"才能のある奴が生き残るんじゃない。\n生き残った奴に才能があるんだ","zh-Hans":"不是有天赋的家伙才能活下来，\n是活下来的家伙才有天赋","zh-Hant":"不是有天分的傢伙才能活下來，\n是活下來的傢伙才有天分"}
  ]},
  "0416": {height:900,mask:"masks/0416.png",
    original:"'경쟁력을 잃고 안주하게 되는 것이 두려워서' 자기자비를 실천하지 못한다고 하는 A씨 하지만 그런 마음가짐이야말로 자신이 경쟁력을 잃게 하는 주요 요인이라는 것은 A씨만 빼고 다 아는 사실입니다 이제 더 이상 신자유주의의 무한경쟁체제가 인간을 병들게 한다는 변명은 통하지 않게 되었습니다 현재 건강한 마음은 경쟁에 뛰어들기 전에 챙겨야 하는 가장 기본적인 준비물이 되었기 때문입니다",
    lines:[
    {"x":26,"y":171,"width":412,"size":23,"en":"A says, “I can’t be kind to myself.\nI’m afraid I’ll get complacent and lose\nmy competitive edge.”","ja":"「現状に甘んじて競争力を失うのが怖い」\nから、自分に思いやりを持てないと\n話すＡさん","zh-Hans":"小A说自己没法善待自己，\n「怕就此安于现状，\n失去竞争力」","zh-Hant":"小A說自己沒辦法善待自己，\n「怕就這樣安於現狀，\n失去競爭力」"},
    {"x":465,"y":171,"width":411,"size":24,"en":"But everyone except A knows that\nthis very mindset is one of the main\nreasons A is losing that edge.","ja":"ですが、まさにその心構えこそが\n競争力を失わせる大きな要因だと、\nＡさん以外はみんな知っています","zh-Hans":"可恰恰是这种心态让小A丧失竞争力。\n这是主要原因之一，除了小A自己，\n大家都知道","zh-Hant":"但這種心態正是讓小A失去競爭力的\n主因之一。這件事除了小A以外，\n大家都知道"},
    {"x":26,"y":482,"width":411,"size":24,"en":"The old excuse that neoliberalism’s\nendless competition makes people sick\nno longer holds up.","ja":"新自由主義の無限競争が人を病ませる\nなんて言い訳は、もう通用しなく\nなりました","zh-Hans":"如今再拿新自由主义的无限竞争体制\n把人逼出病来当借口，\n已经行不通了","zh-Hant":"如今再拿新自由主義的無限競爭體制\n把人逼出病來當藉口，\n已經行不通了"},
    {"x":464,"y":482,"width":411,"size":24,"en":"Good mental health is now the bare\nminimum you’re expected to bring\nwith you to the competition.","ja":"今や健全な心は、競争に参加する前に\n各自で用意する最も基本的な\n持ち物になったからです","zh-Hans":"因为现在，健康的心态已经成了\n参加竞争前必须自备的\n最基本的用品","zh-Hant":"因為現在，健康的心理已經成了\n投入競爭之前必須自備的\n最基本用品"}
  ]},
  "0419": {height:900,mask:"masks/0419.png",
    original:"나는... 사실 너희와 같은 노동자계급이 아니다... 큭... 나는야 고급취향을 가진 노동자 보아라 나의 취향을— (자본가들이 원숭이 서커스 묘기 보듯 웃으며 박수를 친다) 뿌듯함에 취한 노동자는 취향에 더욱 매진하여 노동자계급 내의 지속적인 분열을 유지하였습니다",
    lines:[
    {"x":28,"y":166,"width":410,"size":24,"en":"I’m… actually not working class\nlike you lot…","ja":"俺は…実はお前らと同じ労働者階級\nじゃないんだ…","zh-Hans":"我……其实跟你们不一样，\n我不是工人阶级……","zh-Hant":"我……其實跟你們不一樣，\n我不是勞工階級……"},
    {"x":322,"y":257,"width":76,"size":23,"en":"Heh…","ja":"ククッ…","zh-Hans":"噗……","zh-Hant":"噗……"},
    {"x":466,"y":166,"width":409,"size":24,"en":"I’m a worker with exquisite taste!","ja":"俺は高尚な趣味を持つ労働者！","zh-Hans":"我是个有高雅品位的工人！","zh-Hant":"我是個品味高雅的勞工！"},
    {"x":875,"y":421,"width":264,"size":25,"align":"end","en":"Behold my taste—","ja":"見よ、俺の趣味を―","zh-Hans":"看吧，我的品位——","zh-Hant":"瞧瞧我的品味——"},
    {"x":27,"y":479,"width":411,"size":24,"en":"(The capitalists laugh and clap as if\nwatching monkeys do circus tricks.)","ja":"（資本家たちがサーカスの猿の芸を\n見るように笑って拍手する）","zh-Hans":"（资本家们像看马戏团猴子耍把戏\n一样，又笑又鼓掌）","zh-Hant":"（資本家們就像在看馬戲團的猴子\n耍把戲一樣，又笑又鼓掌）"},
    {"x":464,"y":475,"width":413,"size":23,"en":"Drunk on pride, the worker devoted\nhimself all the more to refining his taste,\nkeeping the working class divided.","ja":"得意満面の労働者はますます趣味に励み、\nこうして労働者階級内の分断は\nめでたく維持されました","zh-Hans":"陶醉在自豪感中的工人越发醉心于\n提升自己的品位，让工人阶级内部的\n分裂一直维持了下去","zh-Hant":"洋洋得意的勞工更加致力於提升\n自己的品味，讓勞工階級內部的\n分裂得以持續下去"}
  ]},
  "0446": {height:900,mask:"masks/0446.png",
    original:"크게 쓴 곳도 없는데 늘 부족한 월급, 대체 무엇이 문제일까? 월급이 문제가 아니라, 돈이 어디로 새는 지 제대로 모르는 당신이 문제! 새는 돈을 파악해야 월급 관리도 잘 할 수 있습니다 그렇담 줄줄 새는 내 돈, 과연 어디서 새고 있을까요? 바로바로 자본가 계급에 의해 전유된 잉여가치에서!",
    lines:[
    {"x":26,"y":181,"width":410,"size":24,"en":"No big purchases, yet your paycheck\nnever stretches far enough. Why?","ja":"大きな買い物もしてないのに、いつも\n給料が足りない。一体何が問題？","zh-Hans":"没花什么大钱，工资却总不够用，\n到底是哪儿出了问题？","zh-Hant":"明明沒花什麼大錢，薪水卻老是不夠用，\n到底是哪裡出了問題？"},
    {"x":465,"y":180,"width":411,"size":24,"en":"Your paycheck’s fine. The problem is YOU!\nYou have no idea where the money goes!","ja":"給料じゃなく、どこからお金が漏れてるか\nわかってないあなたが問題！","zh-Hans":"问题不在工资，在你！\n你压根不知道钱从哪儿漏掉了！","zh-Hant":"問題不在薪水，在你！\n你根本不知道錢從哪裡漏掉了！"},
    {"x":466,"y":405,"width":411,"size":24,"en":"Find the leak and you’ll be able\nto manage your paycheck better.","ja":"給料を上手にやりくりするには、\nお金の漏れを把握しましょう","zh-Hans":"只有找出漏钱的地方，才能\n管好自己的工资","zh-Hant":"找出漏財的地方，才能\n妥善管理薪水"},
    {"x":25,"y":492,"width":412,"size":24,"en":"So where exactly is all my money\nleaking out?","ja":"では、私のお金、いったいどこから\nじゃぶじゃぶ漏れているのでしょう？","zh-Hans":"那么，我的钱究竟是从哪儿\n哗哗往外漏的呢？","zh-Hant":"那麼，我的錢究竟是從哪裡\n嘩啦嘩啦漏掉的呢？"},
    {"x":465,"y":492,"width":411,"size":24,"en":"Why, from the surplus value\nappropriated by the capitalist class!","ja":"ずばり、資本家階級に横取りされた\n剰余価値からです！","zh-Hans":"就是从被资产阶级占有的\n剩余价值里！","zh-Hant":"就在被資本家階級占有的\n剩餘價值裡！"}
  ]},
  "0474": {height:900,mask:"masks/0474.png",
    original:"우리는 자신의 의지로 태어난 게 아니라고 하지만 그럼 조상들은 그들의 의지로 자식을 낳았을까? 그들은 단지 구조의 피해자가 아닐까? 거대한 집단 속의 나약한 개체였을 뿐 아닐까? 태어난 사람에게는? 얌전히 태어나서 체제를 구성하는 우리에겐 잘못이 없을까? (ㅋㅋ 없음 전부 조상탓)",
    lines:[
    {"x":25,"y":170,"width":414,"size":23,"en":"We say we never chose to be born.\nBut did our ancestors choose\nto have children?","ja":"僕らは自分の意志で生まれたんじゃない\nって言うけど、じゃあご先祖様は自分の\n意志で子供を産んだのかな？","zh-Hans":"我们说，出生又不是我们自己选的。\n那祖先生孩子就是他们自己选的吗？","zh-Hant":"我們都說，出生又不是我們自己選的。\n那祖先生小孩就是他們自己選的嗎？"},
    {"x":465,"y":172,"width":410,"size":24,"en":"Were they just victims of the system?","ja":"ただの社会構造の犠牲者じゃないのか？","zh-Hans":"他们会不会也只是社会结构的受害者？","zh-Hant":"他們會不會也只是社會結構的受害者？"},
    {"x":27,"y":483,"width":411,"size":24,"en":"Just frail individuals in a vast collective?","ja":"巨大な集団の中の弱い個体に\nすぎなかったんじゃないか？","zh-Hans":"会不会只是庞大群体中\n一个个弱小的个体？","zh-Hant":"會不會只是龐大群體中\n一個個弱小的個體？"},
    {"x":465,"y":482,"width":411,"size":23,"en":"And the ones who got born? Don’t we\nshare the blame for being born without\na fuss and making up that very system?","ja":"生まれた側は？ おとなしく生まれてきて\n体制の一部になってる僕らには\n何の落ち度もないのか？","zh-Hans":"那被生下来的人呢？我们乖乖出生，\n成了体制的一部分，就没有错吗？","zh-Hant":"那被生下來的人呢？我們乖乖出生，\n成了體制的一部分，就沒有錯嗎？"},
    {"x":873,"y":738,"width":385,"size":22,"align":"end","en":"(lol nope. all our ancestors’ fault)","ja":"（笑 ない。全部ご先祖様のせい）","zh-Hans":"（哈哈 没有 全怪祖宗）","zh-Hant":"（笑死 沒有 全怪祖先）"}
  ]},
  "0492": {height:900,mask:"masks/0492.png",
    original:"너 가요는 싫어해? 멜론차트에 올라오는 그런 거 ㅎㅎ어 나 그런 건 좀... 이 ‘상징폭력’ 가해자새끼 퍽 퍽 퍽 상징폭력은 피지배계급들이 사회적 불평등을 인지하지 못하고 자연스럽게 받아들일 수 있게 만드는 것이며, 지배계급의 논리에 따르게 만드는 문화적 권력작용이라 할 수 있다",
    lines:[
    {"x":28,"y":178,"width":239,"size":23,"en":"You don’t like K-pop?\nLike, the stuff on\nthe Melon charts?","ja":"韓国のポップス嫌い？\nMelonのランキングに\n入ってるようなやつ","zh-Hans":"你不喜欢韩国流行歌？\n就Melon榜上\n那些","zh-Hant":"你不愛聽韓國流行歌？\n就Melon排行榜上\n那些"},
    {"x":436,"y":178,"width":169,"size":23,"align":"end","en":"Heh, yeah.\nThat stuff’s a bit…","ja":"ふふ、うん。\nあれはちょっと…","zh-Hans":"呵呵，是啊，\n那种歌有点……","zh-Hant":"呵呵，對啊，\n那種歌有點……"},
    {"x":467,"y":177,"width":409,"size":24,"en":"You “symbolic violence”–inflicting prick.","ja":"この「象徴暴力」の加害者野郎","zh-Hans":"你个搞“符号暴力”的混蛋","zh-Hant":"你這個搞「象徵暴力」的混蛋"},
    {"x":618,"y":502,"width":46,"size":17,"align":"middle","weight":700,"angle":-23,"en":"BAM","ja":"バキ","zh-Hans":"砰","zh-Hant":"碰"},
    {"x":705,"y":501,"width":45,"size":17,"align":"middle","weight":700,"angle":12,"en":"BAM","ja":"バキ","zh-Hans":"砰","zh-Hant":"碰"},
    {"x":716,"y":556,"width":45,"size":17,"align":"middle","weight":700,"angle":12,"en":"BAM","ja":"バキ","zh-Hans":"砰","zh-Hant":"碰"},
    {"x":466,"y":607,"width":409,"size":22,"en":"Symbolic violence is an exercise of cultural\npower that leads subordinate classes to\naccept social inequality as natural, without\neven recognizing it as such, and to adopt\nthe logic of the ruling class.","ja":"象徴暴力とは、被支配階級に社会的不平等を\nそれと気づかせず、当然のこととして\n受け入れさせ、支配階級の論理に従わせる\n文化的な権力の作用であるといえる","zh-Hans":"符号暴力使被统治阶级意识不到社会的\n不平等，将其视为理所当然而接受，\n可以说是一种使其服从统治阶级逻辑的\n文化权力运作方式","zh-Hant":"象徵暴力使被統治階級察覺不到社會的\n不平等，視之為理所當然而接受，\n可說是一種讓他們遵從統治階級邏輯的\n文化權力運作方式"}
  ]},
  "0555": {height:900,mask:"masks/0555.png",
    original:"왜 작업물에 대한 평가를 너라는 사람 자체에 대한 비난으로 받아들이는 거야 작업물과 자신을 너무 동일시하지 마 작업물에 대한 사소한 공격을 허용하는 그런 나약함이 언젠간 나 자신에 대한 공격을 허용하게 될 것이기 때문이다 그 작은 객관화가 결국엔 나를 향한 거대한 화살로 돌아올 것이다",
    lines:[
    {"x":26,"y":168,"width":412,"size":23,"en":"Why take a critique of your work as\nan attack on you as a person?\nDon’t identify so closely with your work.","ja":"どうして作品への評価を自分自身への\n非難と受け取るの？ そんなに作品と\n自分を同一視しちゃダメだよ","zh-Hans":"为什么一评价你的作品，你就觉得\n是在指责你这个人？别把自己和\n作品看得那么密不可分。","zh-Hant":"為什麼一評論你的作品，你就覺得\n是在批評你這個人？別把自己跟\n作品畫上等號。"},
    {"x":464,"y":169,"width":412,"size":23,"en":"Because the weakness that lets even a\nminor attack on my work slide will one\nday let an attack on me slide, too.","ja":"作品へのささいな攻撃を許すような\n弱さは、いつか私自身への攻撃をも\n許すことになるからだ","zh-Hans":"因为那种容许作品受到一丁点攻击的\n软弱，迟早也会容许我本人\n受到攻击","zh-Hant":"因為那種容許作品受到一丁點攻擊的\n軟弱，總有一天也會容許我本人\n受到攻擊"},
    {"x":26,"y":480,"width":413,"size":23,"en":"That little bit of objectivity will come\nback as a giant arrow aimed right at me.","ja":"その小さな客観視が、やがて私を狙う\n巨大な矢となって返ってくるのだ","zh-Hans":"那一点点客观，最终会化成一支\n巨箭，掉头向我射来","zh-Hant":"那一點點客觀，最後會化成一支\n巨箭，掉頭朝我射來"}
  ]},
  "0607": {height:900,mask:"masks/0607.png",
    original:"예술가를 격려해줘야 하는 이유. 안 그럼 지가 어릴 때 칭찬을 못 받아서 이 모양인 줄 알고 전부 환경탓으로 돌려버리기 때문 그래서 피해의식에 시달리고 반사회적 성향을 띠게 되기 때문 날 비추는 새로운 보았습니 ㅋㅋ농담이구요 격려하지 마세요. 당신의 격려는 필요없기 때문",
    lines:[
    {"x":26,"y":182,"width":409,"size":24,"en":"Why you should encourage artists.","ja":"芸術家を励ますべき理由。","zh-Hans":"为什么要鼓励艺术家。","zh-Hant":"為什麼要鼓勵藝術家。"},
    {"x":465,"y":181,"width":411,"size":23,"en":"Otherwise they’ll think they turned out\nlike this because nobody praised them\nas kids, and blame it all on their upbringing.","ja":"でないと、自分がこんななのは子供の頃に\n褒めてもらえなかったせいだと思い込んで、\n何もかも環境のせいにするから","zh-Hans":"不然他们就会以为自己长成这副德行，\n是因为小时候没人夸，然后把一切\n都怪到成长环境头上","zh-Hant":"不然他們就會以為自己會變成這副德性，\n是因為小時候沒人誇，然後把一切\n都怪到成長環境頭上"},
    {"x":26,"y":495,"width":410,"size":24,"en":"Then they’ll develop a victim complex\nand start showing antisocial tendencies.","ja":"それで被害者意識にさいなまれ、\n反社会的な傾向が出てくるから","zh-Hans":"然后就会整天觉得自己是受害者，\n表现出反社会倾向","zh-Hant":"然後就會整天覺得自己是受害者，\n出現反社會傾向"},
    {"x":395,"y":578,"width":91,"size":31,"align":"middle","angle":4,"en":"I saw…\na new…\nshine\non me…","ja":"僕を照…\n新たな…\n見まし…","zh-Hans":"照着我…\n崭新的…\n我看见…","zh-Hant":"照著我…\n嶄新的…\n我看見…"},
    {"x":465,"y":495,"width":411,"size":24,"en":"Haha, kidding. Don’t encourage me.\nI don’t need your encouragement.","ja":"笑　冗談です。励まさないでください。\nあなたの励ましは必要ないので","zh-Hans":"哈哈开玩笑的，请别鼓励我。\n因为我不需要你的鼓励","zh-Hant":"哈哈開玩笑的，請別鼓勵我。\n因為我不需要你的鼓勵"}
  ]},
  "0660": {height:900,mask:"masks/0660.png",
    original:"자존감을 키우고 싶으면 스스로의 장점을 자꾸 칭찬해줘 하지만 나는 장점이 없는걸 그래 씹새야 있었으면 이미 남들이 칭찬해줘서 이 지경은 아니었겠지 그러니까 니가 대충 비스무리한 거 아무거나 찾아서 하라고 씨발 말귀 존나 못 알아처먹네 그럼 씨발아 너도 못 찾는 장점을 내가 찾아줘? 어?",
    lines:[
    {"x":27,"y":176,"width":409,"size":25,"en":"Want better self-esteem? Keep praising\nyourself for your good points.","ja":"自己肯定感を高めたいなら、自分の\n長所を何度も褒めてあげなよ","zh-Hans":"想提高自尊心，就多夸夸\n自己的优点","zh-Hant":"想提升自尊，就多誇誇\n自己的優點"},
    {"x":467,"y":177,"width":410,"size":25,"en":"But I don’t have any.","ja":"でも僕、長所なんかないよ","zh-Hans":"可我没有优点啊","zh-Hant":"可是我沒有優點啊"},
    {"x":26,"y":482,"width":412,"size":24,"en":"No shit, asshole. If you did, people\nwould’ve praised you already and you\nwouldn’t be this much of a mess. So find\nsomething close enough and fucking do it.","ja":"そうだよクソ野郎。あったらとっくに\n人に褒められて、こんなザマにはなって\nねえだろ。だからそれっぽいもんを\n適当に見つけて褒めろっつってんだよクソ","zh-Hans":"废话，傻逼。真有的话别人早夸你了，\n你还能混成这德行？所以才让你随便\n找个差不多的，自己他妈的夸啊。","zh-Hant":"廢話，白癡。真有的話別人早就誇你了，\n你還會搞成這副德性？所以才叫你隨便\n找個像樣的，自己他媽的誇啊，幹。"},
    {"x":505,"y":483,"width":368,"size":24,"en":"Are you fucking deaf? You can’t even\nfind your own good points and I’m\nsupposed to find ’em for you? Huh?","ja":"ほんっと話が通じねえな。じゃあてめえ、\n自分でも見つけらんねえ長所を俺が\n探してやれってか？ あ？","zh-Hans":"你他妈怎么就听不懂人话呢？\n你自己都找不到的优点，还他妈\n要我帮你找？啊？","zh-Hant":"你他媽的聽不懂人話是不是？\n連你自己都找不到的優點，\n還要我幫你找？蛤？"}
  ]},
  "1069": {height:900,mask:"masks/1069.png",
    original:"자존감이 낮아서 내 자신이 별 볼 일 없는 것처럼 느껴져 헉 그럼 애들이 너 별 볼 일 없는 애 취급하는 게 실제로 그런 사람이기 때문이 아니라 자존감이 낮아서 그런 거였다구? 그것도 모르고 애들은 니 뒷담 존나 깠었네... 당장 알려줘야겠다 시발 모두 쟤한테서 멀리 떨어져 뇌를 조종당한다!!!",
    lines:[
    {"x":25,"y":160,"width":412,"size":24,"en":"My self-esteem’s so low it makes me\nfeel like a nobody.","ja":"自己肯定感が低くて、自分がなんの\n取り柄もない人間みたいに思えるんだ","zh-Hans":"我太自卑了，总觉得自己\n什么都不是","zh-Hant":"我太自卑了，總覺得自己\n什麼都不是"},
    {"x":320,"y":264,"width":75,"size":23,"align":"middle","en":"Gasp","ja":"はっ","zh-Hans":"啊","zh-Hant":"啊"},
    {"x":466,"y":160,"width":410,"size":24,"en":"Wait, so everyone treats you like a\nnobody because you have low self-esteem,\nnot because you really are one?","ja":"じゃあみんなが君を取り柄のない奴扱い\nするのは、本当に取り柄がないからじゃ\nなくて、君の自己肯定感が低いから\nだったの？","zh-Hans":"那大家都不拿你当回事，是因为\n你自卑，不是因为你真的\n什么都不是？","zh-Hant":"所以大家都不把你當一回事，是因為\n你自卑，不是因為你真的\n什麼都不是？"},
    {"x":27,"y":471,"width":410,"size":24,"en":"And here they’ve been talking all that shit\nbehind your back… I gotta tell ’em now.","ja":"みんな知らずに君の陰口めちゃくちゃ\n叩いてたよ…今すぐ教えてこなきゃ","zh-Hans":"大家还不知道呢，背地里把你骂得\n狗血淋头……我得赶紧告诉他们","zh-Hant":"大家都不知道耶，還在背後把你罵翻了……\n我得趕快去告訴他們"},
    {"x":465,"y":471,"width":409,"size":25,"en":"SHIT! EVERYBODY GET AWAY!\nIT’S MIND CONTROL!!!","ja":"やべえ、みんなあいつから離れろ！\n脳を操られるぞ！！！","zh-Hans":"卧槽，大家快离那家伙远点！\n脑子会被控制的！！！","zh-Hant":"幹，大家快離那傢伙遠一點！\n大腦會被操控！！！"}
  ]},
  "1101": {height:900,mask:"masks/1101.png",
    original:"시간도 없고 돈도 없어서 제대로 된 작업을 할 수가 없지? 응... 괜찮아 아무리 많은 사람들이 자기 무능의 책임을 시간과 돈의 어깨에 지워도 그들은 절대 무너지지 않고 굳건히 버티니까 마치 혼자서 모든 죄를 짊어진 어린 양 예수처럼 그래 맞아 천국은 바로 시간과 돈을 믿는 너의 마음 속에 있어",
    lines:[
    {"x":439,"y":180,"width":407,"size":23,"align":"end","en":"Can’t do any decent work ’cause you’re\nshort on time and money, right?","ja":"時間もお金もなくて、まともな作品が\n作れないんだよね？","zh-Hans":"你是因为没时间又没钱，\n才做不出像样的作品，对吧？","zh-Hant":"你是因為沒時間又沒錢，\n才做不出像樣的作品，對吧？"},
    {"x":25,"y":276,"width":77,"size":22,"en":"Yeah…","ja":"うん…","zh-Hans":"嗯……","zh-Hant":"嗯……"},
    {"x":464,"y":180,"width":413,"size":23,"en":"It’s okay. No matter how many people lay\nthe blame for their own incompetence on\nthe shoulders of Time and Money, they’ll\nnever buckle. Just like Jesus, the Lamb\nwho bore all our sins alone.","ja":"大丈夫。どれだけ大勢が自分の無能の責任を\n時間とお金の肩に負わせても、あの二人は\n決して倒れず、しっかり踏ん張ってくれる。\nたった一人ですべての罪を背負った\n子羊イエスのように","zh-Hans":"没关系。无论多少人把自己无能的责任\n推到时间和金钱肩上，它们都绝不会\n倒下，一定会稳稳扛住。\n就像独自背负一切罪孽的羔羊耶稣一样","zh-Hant":"沒關係。無論多少人把自己無能的責任\n推到時間和金錢肩上，它們都絕不會\n倒下，一定會穩穩扛住。\n就像獨自背負一切罪孽的羔羊耶穌一樣"},
    {"x":44,"y":493,"width":393,"size":23,"en":"Yes. Heaven’s in your heart, right where\nyou put your faith in Time and Money.","ja":"そう、天国はまさに、時間とお金を信じる\n君の心の中にあるんだ","zh-Hans":"没错，天国就在你那颗信奉时间\n与金钱的心里","zh-Hant":"沒錯，天國就在你那顆信奉時間\n與金錢的心裡"}
  ]},
  "1114": {height:900,mask:"masks/1114.png",
    original:"원래 부모는 자식 낳은 죄로 사형을 당해야 되는 것을 지 인생 반납하는 조건으로 그것만은 면해준 것인데 그걸 그새 까먹고들 당당히 고개를 들고 다니네 세상이 망하려고 그러나 에잇! 끌끌끌 어디 부모가 자식들 앞에서 목소리를 높이고 노후가 어딨어 노후가 에끼! 이놈",
    lines:[
    {"x":26,"y":177,"width":410,"size":23,"en":"Parents deserve death for the crime of\nhaving kids. We only spared them on\ncondition they give up their own lives.","ja":"本来、親は子を産んだ罪で死刑のところ、\n自分の人生を差し出すことを条件に\n命だけは助けてやったというのに","zh-Hans":"当父母的犯了生孩子的罪，本该处死，\n只因答应交出自己的人生，\n这才饶了他们一命，","zh-Hant":"當父母的犯了生小孩的罪，本該處死，\n是看在他們答應交出自己的人生，\n才饒他們一命的，"},
    {"x":465,"y":178,"width":410,"size":23,"en":"Already they’ve forgotten, strutting around\nwith heads held high. What’s the world coming to?","ja":"もう忘れて堂々と顔を上げて歩いてる。\n世も末だな","zh-Hans":"这就忘了，一个个还敢昂首挺胸地\n走在路上。世道要完了吧","zh-Hant":"這麼快就忘了，一個個還敢抬頭挺胸地\n走在路上。這世道要完了嗎"},
    {"x":875,"y":293,"width":69,"size":17,"align":"end","en":"Hmph!\nTsk tsk!","ja":"えいっ！\nちっちっ","zh-Hans":"哼！\n啧啧啧","zh-Hant":"哼！\n嘖嘖嘖"},
    {"x":26,"y":489,"width":412,"size":23,"en":"How dare parents raise their voices at their kids!\nRetirement? What retirement?","ja":"親の分際で子供に声を荒らげるとは。\n老後だと？ 何が老後だ","zh-Hans":"当父母的也敢在孩子面前大声说话？\n养老？还想养什么老","zh-Hant":"做父母的竟敢對小孩大小聲？\n養老？還養什麼老"},
    {"x":465,"y":491,"width":385,"size":27,"en":"Why, you little brat!","ja":"こらっ！ このガキめ","zh-Hans":"呔！你个小兔崽子","zh-Hant":"喝！你這小兔崽子"}
  ]},
  "1119": {height:900,mask:"masks/1119.png",
    original:"야 멋지지 않고 잘하는 것 없어도 괜찮아 니 자존감은 그딴 거랑 관련 없이 높을 수 있어 응.. 고마워 근데 내 친구는 돈 많고 멋있고 잘나갔으면 좋겠는 거ㅋㅋ 뭔지 알지 ㅆㅇㅈㅋㅋ ㅋㅋㄱㄱㅋㅋㄱㅋㄱㅋㄱㄱㄱㅋㄱㄱㅋ 그럼 우린 서로 친구 못 하는 거?ㅋㄱㅋ ㅋㄱㅋㄱㅋㅋㄱㅋㄱㄱㄱㄱㄱㅋㄱㅋㅣ 진심ㄹㅇㅋㅋㅋㅋㅋ",
    lines:[
    {"x":24,"y":182,"width":413,"size":23,"en":"Hey, it’s fine if you’re not cool or good\nat anything. You can still feel great about\nyourself. None of that crap matters.","ja":"なあ、かっこよくもないし何の取り柄も\nなくたっていいんだよ。自己肯定感なんて\nそんなの関係なく高くていいんだ","zh-Hans":"哎，不帅也没什么擅长的都没关系。\n你照样可以很有自信，\n跟那些破事儿没关系","zh-Hant":"欸，不帥也沒什麼專長都沒關係。\n你照樣可以很有自信，\n跟那些有的沒的無關"},
    {"x":429,"y":389,"width":168,"size":24,"align":"end","en":"Yeah… Thanks.","ja":"うん…ありがと","zh-Hans":"嗯……谢谢","zh-Hant":"嗯……謝啦"},
    {"x":464,"y":185,"width":413,"size":24,"en":"But I do want my friends to be rich, cool\nand successful lol you know what I mean?","ja":"でも友達は金持ちでかっこよくて\nイケてる奴がいいじゃん笑 わかるっしょ","zh-Hans":"不过我希望我朋友又有钱又帅还混得好\n哈哈 你懂吧","zh-Hant":"但我希望朋友有錢又帥又混得好\n哈哈 你懂吧"},
    {"x":866,"y":420,"width":198,"size":24,"align":"end","en":"so fucking true lol","ja":"それなすぎるｗｗ","zh-Hans":"太他妈对了哈哈","zh-Hant":"幹超認同哈哈"},
    {"x":869,"y":445,"width":397,"size":21,"align":"end","en":"HAHAHAHAHAHAAAHAHHAHAHA","ja":"ｗｗｗｗｗｗｗｗｗｗｗｗｗｗｗｗｗ","zh-Hans":"哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈","zh-Hant":"哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈"},
    {"x":435,"y":493,"width":397,"size":22,"align":"end","en":"So we can’t be friends then? lolol\nHAHAHAHAHAHAHAAHAHHA","ja":"じゃあ俺ら友達になれなくね？ｗｗｗ\nｗｗｗｗｗｗｗｗｗｗｗｗｗｗｗｗｗ","zh-Hans":"那咱俩岂不是做不成朋友了？哈哈哈\n哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈","zh-Hant":"那我們不就當不成朋友了？哈哈哈\n哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈"},
    {"x":33,"y":703,"width":285,"size":27,"en":"no fr lmaoooo","ja":"マジそれなｗｗｗｗｗ","zh-Hans":"真的 笑死哈哈哈哈哈","zh-Hant":"真的欸 笑死哈哈哈哈哈"}
  ]},
  "1176": {height:900,mask:"masks/1176.png",
    original:"좋은 음악을 듣다보면 마음이 정화가 된다고 할까 나는 왜 이렇게 병든 생각만 하나 슬퍼질 때가 있다 내가 사람들에게 안 좋은 영향을 끼치는 거 아닐까 무서워 나도 이제 이런 폭력적인 만화 말고 사람들의 마음을 따뜻하게 어루만져주는 아름다운 것들을 만들고 싶다고 생각했다 아주 오래 전에",
    lines:[
    {"x":26,"y":194,"width":411,"size":23,"en":"Good music kind of cleanses my soul.\nSometimes it makes me sad. Why do I\nonly ever think such sick thoughts?","ja":"いい音楽を聴くと心が洗われるというか、\nなんで自分はこんなに病んだことばかり\n考えてるんだろうって悲しくなる時がある","zh-Hans":"听好音乐的时候，怎么说呢，像是心灵\n被净化了。有时会很难过，为什么我\n满脑子都是这么病态的想法","zh-Hant":"聽到好音樂的時候，該怎麼說，好像\n心靈都被洗滌了。有時會覺得好難過，\n為什麼我滿腦子都是這麼病態的念頭"},
    {"x":465,"y":194,"width":410,"size":23,"en":"I’m scared I might be a bad influence.\nI thought, instead of making these\nviolent comics, I’d like to start","ja":"人に悪い影響を与えてるんじゃないかって\n怖い。僕ももう、こんな暴力的な漫画は\nやめて","zh-Hans":"我怕自己会给别人带来不好的影响。\n我也想，以后别再画这种暴力漫画了，","zh-Hant":"我怕自己會帶給別人不好的影響。\n我也想，以後別再畫這種暴力的漫畫了，"},
    {"x":26,"y":506,"width":411,"size":24,"en":"making beautiful things that gently\nwarm people’s hearts.","ja":"人の心を優しく温めてくれるような\n美しいものを作りたいと思った","zh-Hans":"去创作一些美好的东西，\n温柔地抚慰人心。我是这么想的。","zh-Hant":"去創作一些美好的東西，\n溫柔地撫慰人心。我是這麼想的。"},
    {"x":465,"y":507,"width":410,"size":26,"en":"A very long time ago.","ja":"ずっと昔にね","zh-Hans":"在很久很久以前。","zh-Hant":"在很久很久以前。"}
  ]},
  "1189": {height:900,mask:"masks/1189.png",
    original:"평범한 인간들은 있는 그대로의 자신을 좋아하지 에잇! 쯧쯧쯔 영리한 인간들은 자신을 혐오하는 자신을 좋아해 헉! 파편처럼 흩어지는 자아 나를 혐오하는 나를 좋아하는 나를 혐오하는 나를 좋아하는 나를 혐오하는 나를 좋아하는 나를 혐오하는 나를 좋아하는 통하지 않는 공격 피융 피융 피융 피융",
    lines:[
    {"x":28,"y":188,"width":409,"size":24,"en":"Ordinary people like themselves\njust as they are.","ja":"凡人はありのままの自分が好き","zh-Hans":"普通人喜欢本来的自己","zh-Hant":"一般人喜歡原本的自己"},
    {"x":382,"y":394,"width":64,"size":22,"align":"middle","en":"Ugh!","ja":"えいっ！","zh-Hans":"哎！","zh-Hant":"唉！"},
    {"x":387,"y":423,"width":78,"size":20,"align":"middle","en":"Tsk tsk…","ja":"ちっちっち","zh-Hans":"啧啧啧","zh-Hant":"嘖嘖嘖"},
    {"x":464,"y":188,"width":412,"size":24,"en":"Clever people like the part of themselves\nthat hates them.","ja":"賢い人間は、自分を嫌悪する\n自分が好き","zh-Hans":"聪明人喜欢那个讨厌自己的自己","zh-Hant":"聰明人喜歡那個厭惡自己的自己"},
    {"x":845,"y":428,"width":39,"size":19,"align":"middle","en":"Oh!","ja":"はっ!","zh-Hans":"啊！","zh-Hant":"啊！"},
    {"x":26,"y":499,"width":409,"size":25,"en":"The self scatters into shards","ja":"破片のように飛び散る自我","zh-Hans":"碎片般四散的自我","zh-Hant":"如碎片般四散的自我"},
    {"x":24,"y":692,"width":415,"size":23,"en":"…I like the me who hates the me who likes\nthe me who hates the me who likes the me\nwho hates the me who likes the me who hates me…","ja":"…私を嫌う私を好きな私を嫌う\n私を好きな私を嫌う私を好きな\n私を嫌う私を好きな…","zh-Hans":"……喜欢那个讨厌那个喜欢那个讨厌\n那个喜欢那个讨厌那个喜欢那个讨厌\n我的我的我的我的我的我的我的我……","zh-Hant":"……喜歡那個討厭那個喜歡那個討厭\n那個喜歡那個討厭那個喜歡那個討厭\n我的我的我的我的我的我的我的我……"},
    {"x":464,"y":499,"width":410,"size":25,"en":"Attacks have no effect","ja":"通じない攻撃","zh-Hans":"攻击无效","zh-Hant":"攻擊無效"},
    {"x":466,"y":533,"width":88,"size":17,"angle":17,"en":"pew pew","ja":"ピュンピュン","zh-Hans":"咻 咻","zh-Hant":"咻 咻"},
    {"x":788,"y":533,"width":86,"size":17,"angle":-9,"en":"pew pew","ja":"ピュンピュン","zh-Hans":"咻 咻","zh-Hant":"咻 咻"}
  ]},
  "1193": {height:900,mask:"masks/1193.png",
    original:"현대인의 낮은 자존감 원인 1위 비대한 자아. 최근 이 비대한 자아를 위한 자아흡입수술이 성행하고 있는데요 먼저 각종 창작수업을 들으며 작업물에 자아를 투영합니다 완성된 작품 속에는 나에게서 떨어져 나간 자아가 단단하게 들어차있지요 독립출판 시집 뿌숩니다 쾅!!쾅!!쾅!!",
    lines:[
    {"x":26,"y":178,"width":412,"size":23,"en":"The #1 cause of low self-esteem today?\nAn inflated ego. A procedure called\nego-suction is all the rage these days.","ja":"現代人の自己肯定感が低い原因第１位、\n肥大した自我。最近、この肥大した自我の\nための「自我吸引手術」が大流行です","zh-Hans":"现代人自尊心低下的头号原因，\n自我过度膨胀。近来，针对这种症状的\n「自我抽吸术」正大行其道","zh-Hant":"現代人自尊心低落的頭號原因，\n自我過度膨脹。最近，專治這種症狀的\n「自我抽吸手術」正蔚為風潮"},
    {"x":465,"y":178,"width":411,"size":24,"en":"First, take a bunch of creative workshops\nand project your ego onto your work.","ja":"まずは色々な創作講座に通って、\n作品に自我を投影します","zh-Hans":"首先，参加各种创作课，\n把自我投射到作品里","zh-Hant":"首先，參加各種創作課程，\n把自我投射到作品裡"},
    {"x":26,"y":489,"width":411,"size":23,"en":"The finished work is now packed tight\nwith the ego you’ve shed.","ja":"完成した作品には、自分から抜け落ちた\n自我がぎっしり詰まっています","zh-Hans":"完成的作品里已经塞满了\n从你身上剥离出来的自我","zh-Hant":"完成的作品裡已經塞滿了\n從你身上剝離出來的自我"},
    {"x":436,"y":747,"width":144,"size":17,"align":"end","en":"Self-published poetry","ja":"自主出版の詩集","zh-Hans":"自费出版的诗集","zh-Hant":"獨立出版詩集"},
    {"x":464,"y":487,"width":164,"size":24,"en":"Smash it.","ja":"ぶっ壊します","zh-Hans":"砸烂它","zh-Hant":"砸爛它"},
    {"x":650,"y":494,"width":208,"size":29,"angle":14,"weight":700,"en":"BAM!! BAM!! BAM!!","ja":"ドン!!ドン!!ドン!!","zh-Hans":"砰!!砰!!砰!!","zh-Hant":"砰!!砰!!砰!!"}
  ]},
  "1196": {height:900,mask:"masks/1196.png",
    original:"속으로 나는 지금으로도 충분하다고 되뇌세요 나는 지금으로도 충분하다 나는 지금으로도 충분하다 나는 지금으로도 충… …금으로도 충 그리고 그만 되뇌세요. ※너무 많이 하면 무의식이 눈치챌 수 있기 때문 ※반대로 만약 무의식까지 속여넘어간다면 그것은 돌이킬 수 없는 결과를 불러오게 됩니다.",
    lines:[
    {"x":27,"y":179,"width":411,"size":24,"en":"Repeat to yourself, “I am enough\njust as I am.”","ja":"「今のままの私で十分」と\n心の中で繰り返しましょう","zh-Hans":"在心里默念「现在的我已经够好了」","zh-Hant":"在心裡默念「現在的我已經夠好了」"},
    {"x":327,"y":249,"width":103,"size":22,"en":"I am\nenough just\nas I am.","ja":"今のままの\n私で十分","zh-Hans":"现在的我\n已经够\n好了","zh-Hant":"現在的我\n已經夠\n好了"},
    {"x":464,"y":180,"width":412,"size":23,"en":"I am enough just as I am. I am enough","ja":"今のままの私で十分　今のままの私で十分","zh-Hans":"现在的我已经够好了 现在的我已经","zh-Hant":"現在的我已經夠好了 現在的我已經"},
    {"x":464,"y":211,"width":111,"size":22,"en":"just as I…","ja":"今のまま…","zh-Hans":"够好了 现…","zh-Hant":"夠好了 現…"},
    {"x":878,"y":211,"width":121,"size":22,"align":"end","en":"…enough…","ja":"…私で十分…","zh-Hans":"…的我已经…","zh-Hant":"…的我已經…"},
    {"x":27,"y":489,"width":407,"size":24,"en":"Now stop repeating it.","ja":"では、繰り返すのをやめてください。","zh-Hans":"然后就别再念了。","zh-Hant":"然後就別再念了。"},
    {"x":27,"y":716,"width":411,"size":23,"en":"※ Too many times and your subconscious\nmight catch on.","ja":"※やりすぎると無意識に勘づかれる\nおそれがあるため","zh-Hans":"※因为念太多遍，潜意识可能会察觉","zh-Hant":"※因為唸太多遍，潛意識可能會起疑"},
    {"x":466,"y":491,"width":408,"size":24,"en":"※ On the other hand, if you manage to\nfool even your subconscious, the\nconsequences will be irreversible.","ja":"※逆に、もし無意識まで騙しおおせたら、\n取り返しのつかない結果を招くことに\nなります。","zh-Hans":"※反过来，万一连潜意识都骗过去了，\n将会造成无法挽回的后果。","zh-Hant":"※反過來說，萬一連潛意識都騙過了，\n將會造成無法挽回的後果。"}
  ]},
  "1215": {height:900,mask:"masks/1215.png",
    original:"재능을 이야기할 때 노력을 강조하는 사람은 누군가는 무언가의 혜택을 본다는 사실 자체를 은폐하려는 의도가 있다고 볼 수 있지 재… 재능을 이야기하는 것은 곧 사회의 불공평함에 대한 논의의 도화선이 될 수 있으니 말이야 불공평함으로 민중들의 시선이 몰리는 것을 두려워하는 사람인 거야 …공평",
    lines:[
    {"x":24,"y":194,"width":414,"size":24,"en":"People who insist on talking about effort\nwhen the subject is talent…","ja":"才能の話をしてるのに努力を強調する\n人って、","zh-Hans":"一说到天赋就非要强调努力的人，","zh-Hant":"一講到天分就愛強調努力的人，"},
    {"x":462,"y":193,"width":415,"size":23,"en":"You could say they’re trying to hide the\nvery fact that some people get a head start.","ja":"誰かが何かの恩恵を受けているという事実\nそのものを隠そうとしてるとも言えるよね","zh-Hans":"可以说，他们就是想掩盖这样一个事实，\n有些人确实占了某种便宜","zh-Hant":"可以說，他們就是想掩蓋這個事實，\n有些人確實占了某種優勢"},
    {"x":590,"y":272,"width":58,"size":38,"weight":700,"en":"TA…","ja":"才…","zh-Hans":"天…","zh-Hant":"天…"},
    {"x":24,"y":505,"width":413,"size":24,"en":"Because talking about talent can light\nthe fuse on a debate about how unfair\nsociety is.","ja":"才能の話は、そのまま社会の不公平さを\nめぐる議論の火種になりかねないからね","zh-Hans":"因为谈论天赋，可能就成了引发社会\n不公问题大讨论的导火索","zh-Hant":"因為談天分，可能就成了引發大家\n討論社會不公的導火線"},
    {"x":462,"y":505,"width":414,"size":24,"en":"They’re afraid people will start looking\nright at that unfairness.","ja":"民衆の目が不公平さに向くのが\n怖いんだよ","zh-Hans":"他们害怕民众的目光都集中到\n这种不公平上","zh-Hant":"他們害怕民眾的目光都集中在\n這種不公平上"},
    {"x":634,"y":705,"width":181,"size":50,"weight":700,"en":"…FAIR","ja":"…公平","zh-Hans":"…公平","zh-Hant":"…公平"}
  ]},
  "1232": {height:900,mask:"masks/1232.png",
    original:"최근 한국의 사회문제로 대두되는 청년들의 우울증은, 자신이 특별하지 않다는 일종의 박탈감에서 연유한다고 하는데요 조선도 후기에 청년들의 박탈감이 얼마나 심했는지 서얼들의 허통 운동이 일어나기도 했었죠 그리고 멸망했습니다 정신건강이란・・・・・・・・ 사회질서(계급재생산)다",
    lines:[
    {"x":25,"y":193,"width":413,"size":23,"en":"Depression among young Koreans has\nbecome a social issue. We’re told it stems\nfrom a sense of deprivation on realizing\nthey’re nothing special.","ja":"最近、韓国で社会問題になっている若者の\nうつ病は、自分が特別な存在ではないという\n一種の剥奪感から来るそうです","zh-Hans":"近来，韩国年轻人的抑郁症成了社会问题。\n据说是因为觉得自己并不特别，\n从而产生了一种被剥夺感","zh-Hant":"最近，韓國年輕人的憂鬱症成了社會問題。\n據說是因為覺得自己並不特別，\n因而產生了一種被剝奪感"},
    {"x":464,"y":193,"width":412,"size":23,"en":"In late Joseon, young people felt so\ndeprived that the children of concubines\neven launched a movement to open\npublic office to them.","ja":"朝鮮王朝末期にも若者の剥奪感は相当で、\n庶孼たちが官職への道を開けと\n許通運動まで起こしましたよね","zh-Hans":"朝鲜王朝后期的年轻人被剥夺感有多强呢？\n庶孽们甚至掀起了争取入仕的\n「许通运动」","zh-Hant":"朝鮮王朝後期的年輕人被剝奪感有多強呢？\n庶孽們甚至發起了爭取入仕的\n「許通運動」"},
    {"x":27,"y":507,"width":409,"size":26,"en":"And the dynasty fell.","ja":"そして滅びました","zh-Hans":"然后就亡国了。","zh-Hant":"然後就亡國了。"},
    {"x":465,"y":507,"width":411,"size":26,"en":"Mental health is . . . . . . . .","ja":"メンタルヘルスとは・・・・・・・・","zh-Hans":"心理健康就是・・・・・・・・","zh-Hant":"心理健康就是・・・・・・・・"},
    {"x":876,"y":548,"width":409,"size":24,"align":"end","en":"social order (class reproduction).","ja":"社会秩序（階級の再生産）だ","zh-Hans":"社会秩序（阶级再生产）","zh-Hant":"社會秩序（階級再製）"}
  ]},
  "1277": {height:900,mask:"masks/1277.png",
    original:"불교에서 신(神)을 내세우지 않는 이유 마치 현대 신자유주의 사회에서는 모두가 평등한 것과 같은 이유입니다 지배계급의 점점 자신의 모습을 숨기고 싶은 맘 왜냐면 뒤지고 싶지 않기에 그리고 마지막 한 방은 미리 알고 정하신 하나님을 위하여...",
    lines:[
    {"x":35,"y":180,"width":400,"size":24,"en":"Why doesn’t Buddhism put a god\nfront and center?","ja":"仏教が神を前面に出さない理由","zh-Hans":"佛教为什么不把神推到台前？","zh-Hant":"佛教為什麼不把神推到檯面上？"},
    {"x":464,"y":180,"width":402,"size":24,"en":"For the very same reason everyone’s\nequal in today’s neoliberal society.","ja":"現代の新自由主義社会でみんなが\n平等なのと同じ理由です","zh-Hans":"原因跟当今新自由主义社会里\n人人平等的原因一样","zh-Hant":"原因就跟當今新自由主義社會裡\n人人平等的原因一樣"},
    {"x":35,"y":485,"width":402,"size":24,"en":"The ruling class would increasingly\nlike to make itself invisible.","ja":"支配階級の、どんどん自分の姿を\n隠したくなる気持ち","zh-Hans":"统治阶级越来越想把自己藏起来的\n那份心思","zh-Hant":"統治階級越來越想把自己藏起來的\n那份心思"},
    {"x":465,"y":484,"width":405,"size":24,"en":"’Cause they don’t wanna get whacked.","ja":"なぜなら、くたばりたくないから","zh-Hans":"因为他们不想嗝屁","zh-Hant":"因為他們不想掛掉"},
    {"x":699,"y":525,"width":168,"size":19,"en":"And this last one’s\nfor God, who knew\nand ordained it all\nin advance…","ja":"そして最後の一撃は\nあらかじめ知り、\n定めたもうた\n神のために…","zh-Hans":"这最后一下，\n献给那位早已\n预知并预定一切的\n上帝……","zh-Hant":"而這最後一下，\n獻給那位早已\n預知並預定一切的\n上帝……"}
  ]},
  "1311": {height:900,mask:"masks/1311.png",
    original:"헤엑! 뭐? 출근해서 돈을 번다고??? (너무 대단해서 기절함) 철푸닥 헤헹 그렇게까지 대단하게 생각해주다니 출근할 힘이 나는걸 심지어 15분 일찍 출근해주지ㅋ (택시타고ㅋ) 커헉 컥 부들부들 쿵 쾅 쿵 쾅 칭찬은 고래도 조출하게 한다",
    lines:[
    {"x":33,"y":184,"width":406,"size":24,"en":"WHAT?! You go to WORK and earn MONEY???","ja":"ええっ！ 何？ 出勤してお金を稼ぐの？？？","zh-Hans":"天哪！什么？你居然上班挣钱？？？","zh-Hant":"天啊！什麼？你居然去上班賺錢？？？"},
    {"x":465,"y":186,"width":208,"size":24,"en":"(Faints from\nsheer admiration)","ja":"（すごすぎて\n気絶）","zh-Hans":"（太了不起了，\n当场晕倒）","zh-Hant":"（太了不起了，\n當場昏倒）"},
    {"x":560,"y":294,"width":88,"size":23,"en":"FLOP","ja":"バタッ","zh-Hans":"扑通","zh-Hant":"撲通"},
    {"x":34,"y":488,"width":405,"size":24,"en":"Hehe. If you’re THAT impressed,\nI think I can get myself to work today.","ja":"えへへ、そんなにすごいと思ってくれる\nなんて、出勤する元気が湧いてきたよ","zh-Hans":"嘿嘿，你这么看得起我，\n我都有劲儿去上班了","zh-Hant":"嘿嘿，你這麼看得起我，\n我都有力氣去上班了"},
    {"x":465,"y":489,"width":402,"size":25,"en":"I’ll even clock in 15 minutes early lol","ja":"なんなら15分早く出勤しちゃうぞｗ","zh-Hans":"我甚至可以提前15分钟到岗哈哈","zh-Hant":"我乾脆提早15分鐘到班好了哈"},
    {"x":868,"y":515,"width":170,"size":19,"align":"end","en":"(I’ll take a cab lol)","ja":"（タクシーでｗ）","zh-Hans":"（打车去哈哈）","zh-Hant":"（搭計程車去哈）"},
    {"x":788,"y":569,"width":76,"size":16,"en":"Ghk! Ack","ja":"ぐはっ ゲホ","zh-Hans":"咳 嗬","zh-Hant":"咳 呃"},
    {"x":865,"y":630,"width":65,"size":14,"align":"end","en":"twitch twitch","ja":"ブルブル","zh-Hans":"抖抖","zh-Hant":"抖抖"},
    {"x":861,"y":735,"width":155,"size":18,"align":"end","en":"THUD THUD THUD THUD","ja":"ドス ドス ドス ドス","zh-Hans":"咚 隆 咚 隆","zh-Hant":"咚 隆 咚 隆"},
    {"x":875,"y":780,"width":478,"size":25,"align":"end","en":"Praise can make even a whale clock in early.","ja":"褒めればクジラだって早出する","zh-Hans":"夸两句，连鲸鱼都会提前上班","zh-Hant":"誇個兩句，連鯨魚都會提早上班"}
  ]},
  "1333": {height:900,mask:"masks/1333.png",
    original:"라파엘로처럼 그리는 데는 4년이 걸렸지만, 어린아이처럼 그리는 데는 평생이 걸렸다. 그래 시발놈아 다 가져가라 어린아이 \"어린아이처럼 그린 그림(하지만 어른이 그린)Yes Kids, but No Kids\" 1973년 피카소는 어린아이 사칭으로 사형을 당한다",
    lines:[
    {"x":34,"y":183,"width":403,"size":24,"en":"It took me four years to paint like\nRaphael, but a lifetime to paint\nlike a child.","ja":"ラファエロのように描くのに４年かかったが、\n子供のように描くには一生かかった。","zh-Hans":"我花了四年才画得像拉斐尔，\n却花了一辈子才画得像个孩子。","zh-Hant":"我花了四年才畫得像拉斐爾，\n卻花了一輩子才畫得像個孩子。"},
    {"x":464,"y":181,"width":403,"size":25,"en":"Sure, asshole. Take fucking everything.","ja":"ああクソ野郎、全部持ってけよ","zh-Hans":"行啊，王八蛋，全他妈拿去吧","zh-Hant":"好啊，王八蛋，全都他媽拿去啊"},
    {"x":632,"y":423,"width":98,"size":22,"align":"middle","en":"A child","ja":"子供","zh-Hans":"小孩","zh-Hant":"小孩"},
    {"x":236,"y":701,"width":406,"size":23,"align":"middle","en":"“Painted Like a Child (But by an Adult)\nYes Kids, but No Kids”","ja":"「子供のように描いた絵（ただし大人が描いた）\nYes Kids, but No Kids」","zh-Hans":"《画得像小孩画的画（但由大人画）\nYes Kids, but No Kids》","zh-Hant":"《畫得像小孩畫的畫（但由大人畫）\nYes Kids, but No Kids》"},
    {"x":666,"y":607,"width":373,"size":21,"align":"middle","fill":"#fff","stroke":"#000","en":"In 1973, Picasso is executed\nfor impersonating a child.","ja":"1973年、ピカソは子供をかたった罪で\n死刑に処される","zh-Hans":"1973年，毕加索因冒充儿童\n被处以死刑","zh-Hant":"1973年，畢卡索因冒充兒童\n被處以死刑"}
  ]},
  "1361": {height:900,mask:"masks/1361.png",
    original:"인류가 스스로 개발하고 직접 인간 의식에 꽂아넣은 선의(善意) 증폭 회로라고 생각하면 비록 조잡하지만은 종교에 대한 애틋한 맘을 가질 수 있을 듯 예수 천국 불신지옥 눈이 나쁘면 안경 쓰면 되는 것처럼 인간이 싸가지 없으면 교정시키면 된다는 순수함 다 죽일 것이 아니라",
    lines:[
    {"x":36,"y":182,"width":400,"size":23,"en":"Think of it as a circuit for amplifying\ngoodwill, built by humanity and wired\nstraight into human consciousness.","ja":"人類が自ら開発し、人間の意識に\n直接差し込んだ善意の増幅回路だと\n考えれば","zh-Hans":"如果把它看成人类自己开发、\n直接插进人类意识里的\n善意放大电路，","zh-Hant":"如果把它看成人類自己研發、\n直接插進人類意識裡的\n善意放大電路，"},
    {"x":464,"y":183,"width":402,"size":23,"en":"Crude as it is, I could almost\ngrow fond of religion.","ja":"ちゃちなものではあるけど、宗教にも\n愛着が湧きそう","zh-Hans":"虽说粗糙了点，倒也能对宗教\n生出几分怜爱来","zh-Hant":"雖然粗糙了點，倒也能對宗教\n生出幾分憐愛"},
    {"x":771,"y":234,"width":85,"size":15,"align":"middle","angle":26,"weight":700,"en":"JESUS = HEAVEN\nUNBELIEF = HELL","ja":"イエスで天国\n不信で地獄","zh-Hans":"信耶稣上天堂\n不信下地狱","zh-Hant":"信耶穌上天堂\n不信下地獄"},
    {"x":35,"y":487,"width":402,"size":23,"en":"That sweet, simple idea that you can\ncorrect an asshole’s behavior just like\nyou correct bad eyesight with glasses.","ja":"目が悪けりゃ眼鏡をかければいいように、\n人間の性根が悪けりゃ矯正すればいい\nという純粋さ","zh-Hans":"那份天真，以为就像视力不好可以\n戴眼镜一样，人要是混账，\n矫正一下就好","zh-Hant":"那份天真，覺得就像視力不好可以\n戴眼鏡一樣，人要是太機車，\n矯正一下就好"},
    {"x":466,"y":488,"width":400,"size":25,"en":"Instead of killing them all.","ja":"皆殺しにするんじゃなくて","zh-Hans":"而不是把他们全杀了","zh-Hant":"而不是把他們全殺了"}
  ]},
  "1399": {height:900,mask:"masks/1399.png",
    original:"계급 갈등을 해소한 것은 평등 사회가 아니라 나도 노력하면 남들 위에 올라탈 수 있다는 작은 희망이었던 것처럼 세상을 바꾸는 작은 아이디어 종 갈등 해결의 열쇠는 바로 그런 작은 희망에 있다 ☆♧세계 최초♧☆ 인권을 보장 받는 '바퀴벌레' \"기회는 공평해\"",
    lines:[
    {"x":35,"y":191,"width":403,"size":25,"en":"It wasn’t an equal society that put\nan end to class conflict.","ja":"階級間の対立を解消したのは\n平等な社会じゃなく、","zh-Hans":"消除阶级矛盾的并不是平等的社会，","zh-Hant":"化解階級衝突的並不是平等的社會，"},
    {"x":465,"y":192,"width":401,"size":24,"en":"It was that glimmer of hope that if I work\nhard, I too can climb on top of others.","ja":"自分も努力すれば人の上に乗っかれる\nという、ささやかな希望だったように","zh-Hans":"而是那一丝希望，只要努力，\n我也能骑到别人头上。","zh-Hant":"而是那一點希望，只要努力，\n我也能騎到別人頭上。"},
    {"x":34,"y":495,"width":402,"size":24,"en":"A little idea to change the world","ja":"世界を変える小さなアイデア","zh-Hans":"改变世界的小点子","zh-Hant":"改變世界的小點子"},
    {"x":463,"y":494,"width":405,"size":24,"en":"That same glimmer of hope is the key\nto ending conflict between species.","ja":"種を超えた対立を解く鍵も、まさに\nそんなささやかな希望にある","zh-Hans":"解决物种间冲突的关键，\n也就在于这样一丝希望","zh-Hant":"化解物種間衝突的關鍵，\n也就在這一點希望"},
    {"x":765,"y":649,"width":207,"size":21,"align":"middle","en":"☆♧ WORLD FIRST ♧☆","ja":"☆♧世界初♧☆","zh-Hans":"☆♧全球首例♧☆","zh-Hant":"☆♧全球首例♧☆"},
    {"x":765,"y":680,"width":205,"size":23,"align":"middle","en":"A “cockroach” with\nguaranteed human rights","ja":"人権を保障された\n「ゴキブリ」","zh-Hans":"人权得到保障的\n「蟑螂」","zh-Hant":"人權受到保障的\n「蟑螂」"},
    {"x":766,"y":745,"width":206,"size":24,"align":"middle","weight":700,"en":"“Everyone’s got a shot.”","ja":"「機会は平等」","zh-Hans":"“机会是平等的”","zh-Hant":"「機會是平等的」"}
  ]},
  "1407": {height:900,mask:"masks/1407.png",
    original:"\"내가 죽으면 사람들에게서 잊혀질 거라는 사실이 내 맘을 편안하게 합니다.\" RIP (죽음까지 갈 것도 없이 애진작에 잊혀진 사회적 약자들) \"지구는 우주에 떠있는 보잘 것 없는 존재에 불과함을 사람들에게 가르쳐주고 싶었다.\" Earth (실제로 집단에서 보잘 것 없는 취급 당하는 사람들)",
    lines:[
    {"x":32,"y":188,"width":406,"size":24,"en":"“It comforts me to know that people\nwill forget me when I die.”","ja":"「死んだら人々に忘れられると思うと、\n心が安らぎます」","zh-Hans":"“想到我死后人们就会忘了我，\n我心里就很平静。”","zh-Hant":"「想到我死後人們就會忘了我，\n我就覺得很安心。」"},
    {"x":463,"y":190,"width":403,"size":24,"en":"(The marginalized, forgotten long ago\nwithout even having to die first)","ja":"（死ぬまでもなく、とっくに\n忘れ去られた社会的弱者たち）","zh-Hans":"（根本不用等到死，早就被遗忘了的\n社会弱势群体）","zh-Hant":"（根本等不到死，早就被遺忘的\n社會弱勢族群）"},
    {"x":33,"y":494,"width":402,"size":24,"en":"“I wanted to show people that Earth\nis just an insignificant speck floating\nin space.”","ja":"「地球なんて宇宙に浮かぶちっぽけな\n存在にすぎないと、人々に\n教えたかったのです」","zh-Hans":"“我想让人们明白，地球不过是\n飘在宇宙中一个微不足道的存在。”","zh-Hant":"「我想讓大家知道，地球不過是\n飄浮在宇宙中一個微不足道的存在。」"},
    {"x":144,"y":621,"width":60,"size":22,"en":"Earth","ja":"地球","zh-Hans":"地球","zh-Hant":"地球"},
    {"x":464,"y":495,"width":402,"size":24,"en":"(People who actually get treated like\ninsignificant specks in their groups)","ja":"（実際に集団の中でちっぽけな存在として\n扱われている人々）","zh-Hans":"（在集体里真的被当成微不足道的\n存在的人们）","zh-Hant":"（在群體中真的被當成微不足道的\n存在的人們）"}
  ]},
  "1431": {height:900,mask:"masks/1431.png",
    original:"지상의 생명들이 불쌍하다고 나의 전능한 힘으로 도와줘도 되는 걸까? 나의 개입이 그들을 더 혼란하고 힘들게 만들 수도 있는 것을... 하지만 만약 내가 지상의 생명이 되어서 그들의 일부로서 돕는다면... 인간으로 태어남 헤헤.. 다 도와벌여~ 배고픈데 열매 없는 나무 발견 갈!!! !!!!!!",
    lines:[
    {"x":35,"y":192,"width":397,"size":23,"en":"Just because I pity the creatures of Earth,\nis it right to use my almighty power to\nhelp them? My intervention could bring\nthem even more confusion and suffering…\nBut if I became a creature of Earth and\nhelped them as one of their own…","ja":"地上の生き物が哀れだからといって、\n全能の力で助けていいものか？\n私が介入すれば、かえって彼らを混乱させ、\n苦しめるかもしれないのに…\nだが私も地上の生き物となり、\n仲間として助けるなら…","zh-Hans":"仅仅因为地上的生灵可怜，我就可以\n动用我全能的力量去帮他们吗？\n我的干预反而可能让他们更加迷茫，\n更加痛苦……可如果我也成为地上的\n生灵，以他们中一员的身份\n去帮他们……","zh-Hant":"只因為地上的生靈可憐，我就可以\n動用我全能的力量去幫他們嗎？\n我的介入反而可能讓他們更困惑、\n更痛苦……可是如果我也成為地上的\n生靈，以他們之中一員的身分\n去幫他們……"},
    {"x":466,"y":191,"width":196,"size":23,"en":"Born human","ja":"人間に生まれる","zh-Hans":"降生为人","zh-Hant":"降生為人"},
    {"x":729,"y":375,"width":137,"size":23,"en":"Hehe… I’ll\nhelp ’em all~","ja":"えへへ…みんな\n助けちゃうぞ〜","zh-Hans":"嘿嘿……全都\n帮个遍～","zh-Hant":"嘿嘿……通通\n幫一遍～"},
    {"x":36,"y":494,"width":401,"size":23,"en":"Hungry. Spots a tree with no fruit.","ja":"空腹時に実のない木を発見","zh-Hans":"饿着肚子，发现一棵没结果子的树","zh-Hant":"餓著肚子，發現一棵沒結果子的樹"},
    {"x":794,"y":562,"width":137,"size":36,"align":"middle","weight":900,"en":"HOW DARE","ja":"喝!!!","zh-Hans":"大胆!!!","zh-Hant":"大膽!!!"},
    {"x":794,"y":660,"width":134,"size":53,"align":"middle","weight":900,"en":"YOU!!!","ja":"!!!!!!","zh-Hans":"!!!!!!","zh-Hant":"!!!!!!"}
  ]},
  "1439": {height:900,mask:"masks/1439.png",
    original:"내가 평등한 사회를 꿈꾸는 이유 내 경쟁자가 나를 망상 속에 빠져 허우적거리다가 경쟁에 뒤쳐져서 낙오하게 하려고 발동시킨 환술에 걸렸기 때문 에잇!ㅋ 그걸 간파할 수 있었던 이유 해(解)!! 척 생각해보니까 나도 부자 되고 싶음 바퀴벌레도 걍 죽임 역시 상당한 실력자",
    lines:[
    {"x":35,"y":184,"width":400,"size":24,"en":"Why I dream of an equal society","ja":"僕が平等な社会を夢見る理由","zh-Hans":"我为什么梦想一个平等的社会","zh-Hant":"我為什麼夢想一個平等的社會"},
    {"x":462,"y":182,"width":405,"size":24,"en":"My rival put me under an illusion spell\nso I’d flounder around in my delusions,\nfall behind and drop out of the race.","ja":"ライバルが僕を妄想の中でもがかせて、\n競争に後れを取らせ、脱落させるために\n発動した幻術にかかったから","zh-Hans":"因为我中了竞争对手施的幻术，\n他想让我深陷妄想，苦苦挣扎，\n在竞争中落后，最终出局","zh-Hant":"因為我中了競爭對手施的幻術，\n他想讓我在妄想中掙扎，\n在競爭中落後，最後出局"},
    {"x":735,"y":409,"width":92,"size":22,"en":"Ha! lol","ja":"えいっｗ","zh-Hans":"嘿！哈","zh-Hant":"嘿！哈"},
    {"x":35,"y":486,"width":364,"size":24,"en":"How I saw through it","ja":"それを見破れた理由","zh-Hans":"我为什么能识破","zh-Hant":"我怎麼看穿的"},
    {"x":85,"y":555,"width":76,"size":23,"align":"middle","en":"Release!!","ja":"解!!","zh-Hans":"解!!","zh-Hant":"解!!"},
    {"x":137,"y":558,"width":65,"size":37,"weight":700,"en":"FWIP","ja":"サッ","zh-Hans":"唰","zh-Hant":"唰"},
    {"x":463,"y":484,"width":404,"size":24,"en":"Come to think of it, I wanna be rich too.\nI kill roaches without a second thought.","ja":"考えてみたら僕も金持ちになりたいし、\nゴキブリも普通に殺す","zh-Hans":"仔细一想，我也想当有钱人。\n看见蟑螂也照杀不误","zh-Hant":"想想我也想當有錢人，\n看到蟑螂也照殺不誤"},
    {"x":788,"y":685,"width":100,"size":19,"align":"middle","en":"I knew it.\nA real pro.","ja":"さすがの\n腕前だ","zh-Hans":"果然是个\n高手","zh-Hant":"果然是個\n高手"}
  ]},
  "1480": {height:900,mask:"masks/1480.png",
    original:"자 여러분 누군가를 사랑하고 싶은데 핑계가 없어서 불편하고 답답하셨죠? 제가 그럴 줄 알고 저를 사랑할 이유를 이만큼만큼 많이 가져왔습니다 아골 라골 라 아무거나골 라 아줌마도골 라 아저씨도골 라 아무때나 오는 기회가 아닙니다 나는 왜 자존감이 낮을까",
    lines:[
    {"x":34,"y":181,"width":405,"size":24,"en":"Folks, don’t you hate it when you want\nto love somebody but have no excuse?","ja":"皆さん、人を愛したいのに口実がなくて、\n歯がゆい思いをしてきましたよね？","zh-Hans":"各位，想爱个人却找不到借口，\n一直很憋屈、很闹心吧？","zh-Hant":"各位，想愛個人卻找不到藉口，\n很不方便、很鬱悶吧？"},
    {"x":464,"y":183,"width":403,"size":24,"en":"I had a feeling! So I brought you this\nbig ol’ pile of reasons to love ME!","ja":"そうだと思って、私を愛する理由を\nこ〜んなにたくさん持ってきました！","zh-Hans":"我就知道！所以我带来了这——么多\n爱我的理由！","zh-Hant":"我就知道！所以我帶來了這～～麼多\n愛我的理由！"},
    {"x":751,"y":359,"width":118,"size":20,"en":"Pick one!\nAny one!\nYou too, ma’am!\nYou too, sir!","ja":"さあ選んで！\nどれでもどうぞ！\n奥さんも！\n旦那さんも！","zh-Hans":"挑一挑嘞！\n随便挑嘞！\n大姐也来挑！\n大哥也来挑！","zh-Hant":"來喔挑喔！\n隨你挑喔！\n大姊也來挑！\n大哥也來挑！"},
    {"x":257,"y":656,"width":137,"size":17,"align":"middle","angle":10,"en":"Offers like this\ndon’t come often!","ja":"めったにない\nチャンスです","zh-Hans":"机会难得\n别错过","zh-Hant":"機會難得\n別錯過"},
    {"x":465,"y":486,"width":403,"size":24,"en":"Why is my self-esteem so low?","ja":"なんで僕はこんなに自己肯定感が低いんだろ","zh-Hans":"我为什么这么自卑呢","zh-Hant":"我為什麼這麼自卑呢"}
  ]},
  "0019": {height:900,mask:"masks/0019.png",
    original:"상대의 안목을 키워주는 사람들이 있다 인간은 ... 죽다 이야 너 좋은 책 읽네~ 작가가 그 책으로 비평가상 수상했잖아 그 십 년 뒤에 낸 게 이건데 그거 다 읽으면 이 책도 읽어봐 이것도 상 받은 거거든 아~ 웅웅ㅎ",
    lines:[
    {"x":27,"y":177,"width":411,"size":24,"en":"Some people help others develop\na more discerning eye.","ja":"人の見る目を養ってくれる\n人たちがいる","zh-Hans":"有些人能帮别人提高鉴赏力","zh-Hant":"有些人能幫別人培養鑑賞力"},
    {"x":274,"y":390,"width":37,"size":11,"angle":12,"en":"Man\n…\nDies","ja":"人は\n…\n死ぬ","zh-Hans":"人\n…\n会死","zh-Hant":"人\n…\n會死"},
    {"x":464,"y":175,"width":411,"size":24,"en":"Hey, good book you’ve got there!\nThe author won a critics’ award for it.","ja":"おっ、いい本読んでるね〜\nその作家、それで批評家賞取ったよね","zh-Hans":"哟，挺会挑书嘛～\n作者就是靠这本书拿的评论家奖","zh-Hant":"唷，很會挑書嘛～\n作者就是靠這本書拿到評論家獎的"},
    {"x":26,"y":485,"width":414,"size":24,"en":"This one came out ten years later.\nGive it a read when you’re done\nwith that one. This one won\nan award too.","ja":"その十年後に出したのがこれ。\nそれ読み終わったらこっちも\n読んでみて。これも賞取ってるんだ","zh-Hans":"这本是十年后出的。那本看完了\n也看看这本吧，这本也拿过奖","zh-Hant":"這本是十年後出的。那本看完了\n也看看這本吧，這本也得過獎"},
    {"x":437,"y":740,"width":134,"size":23,"align":"end","en":"Oh~ uh-huh, heh","ja":"あ〜うんうんっ","zh-Hans":"啊～嗯嗯嘿嘿","zh-Hant":"啊～嗯嗯嘿嘿"}
  ]},
  "0144": {height:952.5,mask:"masks/0144.png",
    original:"잠깐... 지금 우리가 왜 싸우는 거지? 관계에서 중요한 건 누가 옳고 누가 그른가가 아니잖아 우린 결국 소모적인 자존심 싸움만 하고 있을 뿐이야... 그래 맞아... 미안해. 아냐 내가 미안해 으앙~!! 와락 흑흑...ㅠㅠ (그렇게하여 마지막에 옳은 자는 내가 되었고 나는 그렇게 승리하였다) 흑흑",
    lines:[
    {"x":26,"y":45,"width":412,"size":22,"en":"Wait... Why are we even fighting?\nWhat matters in a relationship\nisn’t who’s right and who’s wrong.","ja":"待って…今、何でケンカしてるの？\n二人にとって大事なのは、どっちが\n正しくてどっちが間違ってるかじゃないよね","zh-Hans":"等等…咱俩到底在吵什么？\n两个人在一起，重要的又不是\n谁对谁错","zh-Hant":"等一下…我們到底在吵什麼？\n兩個人在一起，重要的又不是\n誰對誰錯"},
    {"x":464,"y":47,"width":411,"size":23,"en":"We’re just wearing each other out\nover our stupid pride...","ja":"結局、意地を張り合って\nお互いに疲れるだけだよ…","zh-Hans":"说到底，咱俩就是为了争口气，\n白白折腾彼此…","zh-Hant":"說穿了，我們只是為了爭一口氣，\n搞得彼此都累…"},
    {"x":734,"y":105,"width":123,"size":22,"align":"middle","en":"You’re right...","ja":"そうだね…","zh-Hans":"嗯，你说得对…","zh-Hant":"嗯，你說得對…"},
    {"x":259,"y":359,"width":109,"size":22,"align":"middle","en":"I’m sorry.","ja":"ごめんね。","zh-Hans":"对不起。","zh-Hant":"對不起。"},
    {"x":190,"y":615,"width":228,"size":22,"align":"middle","en":"No, I’m sorry.","ja":"ううん、こっちこそ","zh-Hans":"不，该说对不起的是我","zh-Hant":"不，該說對不起的是我"},
    {"x":619,"y":376,"width":160,"size":25,"align":"middle","en":"Waaah!!","ja":"わあ〜ん!!","zh-Hans":"哇啊～!!","zh-Hant":"哇啊～!!"},
    {"x":704,"y":577,"width":71,"size":21,"align":"middle","en":"HUG","ja":"ぎゅっ","zh-Hans":"抱紧","zh-Hant":"抱緊"},
    {"x":251,"y":692,"width":180,"size":22,"en":"Sob... T_T","ja":"ぐすっ…(泣)","zh-Hans":"呜呜…T_T","zh-Hant":"嗚嗚…T_T"},
    {"x":468,"y":669,"width":404,"size":23,"en":"(And so, in the end, I was right.\nAnd thus, I emerged victorious.)","ja":"（かくして最後に正しさを証明したのは\n私だ。こうして私は勝利を収めた）","zh-Hans":"（就这样，最后对的人是我。\n我就这样取得了胜利。）","zh-Hant":"（就這樣，最後對的人是我。\n我就這樣取得了勝利。）"},
    {"x":669,"y":846,"width":57,"size":21,"en":"Sob","ja":"ぐすっ","zh-Hans":"呜呜","zh-Hant":"嗚嗚"}
  ]},
  "0175": {height:718.125,mask:"masks/0175.png",
    original:"나는 구부러진 포크고 이 정도까진 아니겠지만 남들처럼 포크질을 할 수가 없다 내가 스스로 대충 터득한 방법을 써야 함 구부러진 걸 펼 수도 있겠지만 그러다가 부러지면 그나마의 기능도 잃어버릴 거야 할 수 있다고 해도 하기 싫다 여러가지 이유로 싫은데 만화 끝나서 안 씀 구부러진 걸로만 할 수 있는 게 있다",
    lines:[
    {"x":437,"y":77,"width":346,"size":25,"align":"end","en":"I’m a bent fork.","ja":"僕は曲がったフォークで","zh-Hans":"我是一把弯了的叉子","zh-Hant":"我是一把彎掉的叉子"},
    {"x":431,"y":294,"width":310,"size":21,"align":"end","en":"Probably not quite this bent.","ja":"さすがにここまでじゃないけど","zh-Hans":"应该还没弯成这样","zh-Hant":"應該還沒彎成這樣"},
    {"x":464,"y":77,"width":411,"size":23,"en":"I can’t use a fork like everyone else.\nI have to do it my own way, which\nI sort of figured out as I went.","ja":"みんなと同じようには使えない。\n自分でなんとなく編み出したやり方で\n使うしかない","zh-Hans":"我没法像别人那样用叉子，\n只能用自己瞎琢磨出来的办法","zh-Hant":"我沒辦法像別人那樣用叉子，\n只能用自己摸索出來的方法"},
    {"x":26,"y":386,"width":411,"size":24,"en":"I could try to straighten it out,\nbut if it snaps, I’ll lose what little\nuse I still get out of it.","ja":"まっすぐに直せるかもしれないけど、\n途中で折れたら、今かろうじて\nできてることすらできなくなる","zh-Hans":"也许能掰直，可要是掰断了，\n就连现在这点用处都没了","zh-Hant":"也許能扳直，可是萬一扳斷了，\n就連現在這點用處都沒了"},
    {"x":876,"y":388,"width":407,"size":24,"align":"end","en":"Even if I could, I don’t want to.","ja":"直せても直したくない","zh-Hans":"就算能掰直，我也不想","zh-Hant":"就算能扳直，我也不想"},
    {"x":466,"y":422,"width":407,"size":23,"en":"Lots of reasons why. Won’t list ’em.\nComic’s over.","ja":"理由はいろいろあるけど\n漫画が終わるので書かない","zh-Hans":"理由挺多的，漫画完了，就不写了","zh-Hant":"理由很多，漫畫結束了，就不寫了"},
    {"x":671,"y":644,"width":407,"size":23,"align":"middle","en":"Some things take a bent fork.","ja":"曲がってるからこそできることがある","zh-Hans":"有些事，只有弯叉子才做得到","zh-Hant":"有些事，只有彎叉子才做得到"}
  ]},
  "0181": {height:900,mask:"masks/0181.png",
    original:"나보고 재능 없다고 그냥 때려치래 씨발 그건 개 생각이지! 니가 어떻게 생각하냐가 중요한 거잖아 무시해무시해 있지. 심지어 난 말야 속으로 니가 여기에 발을 들인 것부터 쳐 말이 안 되는 상황이라고 생각해. 존나 생각할수록 어이가 없어서 웃음이 나온다니까 근데 그거 알아? 이건 씨발존나 내 생각일 뿐이야!!!!!!!!!!!!!!!",
    lines:[
    {"x":26,"y":178,"width":413,"size":25,"en":"They said I’ve got no talent\nand I should just quit.","ja":"才能ないからもうやめろって\n言われた","zh-Hans":"人家说我没天分，趁早别干了","zh-Hant":"人家說我沒天分，乾脆別做了"},
    {"x":467,"y":178,"width":409,"size":24,"en":"Fuck, that’s just what THEY think!\nWhat matters is what YOU think.\nForget ’em, forget ’em.","ja":"はあ？んなもんそいつの意見だろ！\n大事なのはお前がどう思うかだろ。\nほっとけほっとけ","zh-Hans":"操，那是人家的想法！\n重要的是你自己怎么想啊。\n别理他别理他","zh-Hant":"幹，那是人家的想法！\n重要的是你自己怎麼想啊。\n別理他別理他"},
    {"x":27,"y":485,"width":407,"size":23,"en":"Hell, even I secretly think it’s\nfucking ridiculous you ever got\ninto this line of work. The more\nI think about it, the harder\nI fucking laugh.","ja":"あのさ。俺だって内心、お前が\nこの世界に足突っ込んだこと自体\nクソほどありえねえって思ってんだよ。\n考えれば考えるほどバカバカしくて\nマジで笑えてくるんだよ","zh-Hans":"跟你说，就连我心里都觉得，\n你当初会踏进这一行就他妈离谱。\n越想越他妈觉得荒唐，\n都给我逗笑了","zh-Hant":"跟你說，連我心裡都覺得，\n你當初會踏進這一行就他媽扯。\n越想越他媽荒謬，\n我都笑出來了"},
    {"x":464,"y":488,"width":413,"size":25,"en":"But you know what? That’s just\nwhat I fucking think!!!!!!!!!!!!!!!","ja":"でもな？それだってクソほど\n俺個人の意見なんだよ!!!!!!!!!!!!!!!","zh-Hans":"可你知道吗？这他妈也只是\n我自己的想法啊!!!!!!!!!!!!!!!","zh-Hant":"可是你知道嗎？這他媽也只是\n我自己的想法啊!!!!!!!!!!!!!!!"}
  ]},
  "0223": {height:900,mask:"masks/0223.png",
    original:"이들은 예리한 감각 때문에 보통사람에 비해 훨씬 많은 감정을 동반합니다 우리 사회에서 이런 감정적인 사람은 '충동적이다. 미성숙한 사람이다'라는 취급을 받기 쉽습니다 그리고 우리는 이걸 빅데이터라고 부르죠 BIG Data 생각이 많은 걸까요 칠판이 좁은 걸까요 그건 알 수 없습니다",
    lines:[
    {"x":26,"y":178,"width":412,"size":23,"en":"Their keen senses mean they feel\nfar more emotions than the\naverage person does.","ja":"感覚が鋭いぶん、こうした人たちは\n普通の人よりはるかに多くの感情を\n抱きます","zh-Hans":"由于感知敏锐，他们体验到的情绪\n比一般人多得多","zh-Hant":"由於感官敏銳，他們感受到的情緒\n比一般人多得多"},
    {"x":465,"y":178,"width":410,"size":23,"en":"In our society, people this emotional\nare easily dismissed as “impulsive”\nor “immature.”","ja":"この社会では、こういう感情豊かな人は\n「衝動的だ」「未熟な人だ」と\n決めつけられがちです","zh-Hans":"在我们的社会里，感情这么丰富的人\n很容易就被贴上“冲动”“不成熟”的标签","zh-Hant":"在我們的社會裡，情感這麼豐富的人\n很容易被貼上「衝動」「不成熟」的標籤"},
    {"x":26,"y":490,"width":411,"size":24,"en":"And we call this big data.","ja":"これをビッグデータと呼びます","zh-Hans":"而我们把这叫作大数据","zh-Hant":"而我們稱之為大數據"},
    {"x":463,"y":487,"width":414,"size":23,"en":"Too many thoughts? Too little board?\nThere’s no way to tell.","ja":"考えが多いのか、黒板が狭いのか。\nそれはわかりません","zh-Hans":"是想法太多，还是黑板太小？\n我们无从得知","zh-Hant":"是想法太多，還是黑板太小？\n我們無從得知"}
  ]},
  "0317": {height:900,mask:"masks/0317.png",
    original:"인생을 내 멋대로 자유롭게 산다고 그게 내가 가진 거의 유일하고 진정한 자유라고 생각하고 그 일환으로 인생을 망치는 중이라고 하지만 그건 사실 나 아닌 누군가 궤도 밖으로 밀어버려 언덕 아래로 굴러떨어지고 있는 인생을 허겁지겁 뒤쫓는 것에 지나진 않는지 그래서 내게 남은 자유는 사실상 존재하지 않는 것이 아닐지 뿌뿌",
    lines:[
    {"x":27,"y":172,"width":411,"size":22,"en":"I say I’m free to live my life as I please,\nthat it’s just about the only real freedom\nI have, and that I’m exercising it\nby ruining my life. But","ja":"人生は好き勝手に生きてるし、それが\n自分にあるほぼ唯一の本当の自由で、\nその一環で人生を台無しにしてるんだ\nなんて言ってるけど","zh-Hans":"我说我爱怎么活就怎么活，\n这几乎是我唯一真正拥有的自由，\n而我正在行使这份自由，\n把人生搞砸。可是","zh-Hant":"我說我愛怎麼活就怎麼活，\n這幾乎是我唯一真正擁有的自由，\n而我正在行使這份自由，\n把人生搞砸。可是"},
    {"x":465,"y":172,"width":411,"size":22,"en":"what if someone else pushed my life\noff the tracks, and all I’m doing is\nscrambling after it as it tumbles\ndown the hill?","ja":"本当は誰かに人生を線路の外に\n突き落とされて、坂を転がり落ちる\n自分の人生を大慌てで追いかけてる\nだけなんじゃないか","zh-Hans":"会不会其实是别人把我的人生\n推出了轨道，而我只是在后头\n手忙脚乱地追着那一路滚下山的\n人生？","zh-Hant":"會不會其實是別人把我的人生\n推出了軌道，而我只是在後頭\n手忙腳亂地追著那一路滾下山的\n人生？"},
    {"x":27,"y":480,"width":409,"size":23,"en":"What if, in fact, I’ve got no freedom\nleft at all?","ja":"だとしたら、僕に残された自由なんて\n実はもうないんじゃないか","zh-Hans":"那我是不是其实连一点自由\n都没剩下？","zh-Hant":"那我是不是其實連一點自由\n都沒剩下？"},
    {"x":465,"y":485,"width":173,"size":25,"en":"Choo choo","ja":"ポッポー","zh-Hans":"呜呜","zh-Hant":"嗚嗚"}
  ]},
  "0372": {height:900,mask:"masks/0372.png",
    original:"개똥밭에 굴러도 이승이 낫다라는 말이 있다. 왜 그런 말이 생겼는지는 니가 살아가며 경험해봐라. 나는 경험했고, 너도 그 경험을 하길 바란다. 그래서 경험한 결과가 이거잖아요ㅠ 그게 뭐 어쨌다는 거지? 그것이 바로 인.생.이다. \"삶이 당신을 죽이기 전에, 당신이 먼저 그의 목을 매달아라\"",
    lines:[
    {"x":27,"y":174,"width":409,"size":22,"en":"“Better to roll in dog shit than be dead,”\nas the saying goes. Live a little and\nfind out for yourself why they say that.\nI did, and I hope you’ll get to\nexperience it too.","ja":"「犬のクソにまみれてもあの世より\nこの世」と言う。なぜそう言うのか、\n生きて自分で味わってみなさい。\n私は味わった。君にもぜひ\n味わってほしい。","zh-Hans":"俗话说，哪怕在狗屎堆里打滚，\n也比死了强。为什么这么说，\n你活下去，自己体会体会。\n我体会过了，希望你也能体会到。","zh-Hant":"俗話說，就算在狗屎堆裡打滾，\n也比死了好。為什麼這麼說，\n你活下去，自己體會看看。\n我體會過了，希望你也能體會到。"},
    {"x":471,"y":176,"width":403,"size":23,"en":"I did, and look where it got me… T_T","ja":"味わった結果がこれですよぉ…","zh-Hans":"我体会了，结果就这样了啊呜呜","zh-Hant":"我體會了，結果就變這樣了啊嗚嗚"},
    {"x":27,"y":487,"width":411,"size":24,"en":"And your point is? That’s called\nL. I. F. E.","ja":"それがどうした？ それこそが\n人・生・だ。","zh-Hans":"那又怎样？这就叫\n人。生。","zh-Hant":"那又怎樣？這就叫\n人。生。"},
    {"x":469,"y":490,"width":404,"size":25,"weight":700,"en":"“Before life kills you,\nhang him by the neck first.”","ja":"「人生に殺される前に、\nこっちから奴の首を吊ってやれ」","zh-Hans":"“趁生活还没弄死你，\n先把他吊死。”","zh-Hant":"「趁人生還沒弄死你，\n先把他吊死。」"}
  ]},
  "0398": {height:900,mask:"masks/0398.png",
    original:"트라우마가 치료되지 않으면, 타인의 고통에 공감할 수 없다. 왜냐하면 그 끔찍한 고통에 계속 매몰되어 있기 그럼 타인의 고통에 공감하지 못하는 사람이 아니라 그들을 비난하는 사람이 진짜 싸이코패스 예비흉악범죄자 사회의 암 만악의 근원이라는 말인가요? 네. 뛰는 공감무능력자 위에 나는 공감무능력자 있다",
    lines:[
    {"x":25,"y":180,"width":253,"size":21,"en":"With untreated trauma,\nyou can’t empathize\nwith others’ pain.\nThat’s because you’re\nstill buried in that\nawful pain of your own—","ja":"トラウマが癒えないと、\n他人の痛みに共感でき\nません。なぜなら、\nあのひどい苦しみに\nずっと埋もれたまま","zh-Hans":"创伤得不到治疗，\n就无法对他人的痛苦\n感同身受。因为你\n一直深陷在那种\n可怕的痛苦之中，","zh-Hant":"創傷沒得到治療，\n就無法對他人的痛苦\n感同身受。因為你\n一直深陷在那種\n可怕的痛苦之中，"},
    {"x":465,"y":179,"width":412,"size":22,"en":"So the real psychopaths, violent criminals\nin the making, cancers on society and\nroots of all evil aren’t the people who\ncan’t empathize with others’ pain, but\nthe ones who condemn them?","ja":"じゃあ本当のサイコパスで凶悪犯予備軍で\n社会のガンで諸悪の根源なのは、\n他人の痛みに共感できない人じゃなくて\nそういう人を責める人ってことですか？","zh-Hans":"那真正的变态、潜在的重刑犯、\n社会的毒瘤、万恶之源，\n不是那些无法对别人的痛苦感同身受的人，\n而是指责他们的人吗？","zh-Hant":"所以真正的變態、未來的凶惡罪犯、\n社會的毒瘤、萬惡之源，\n不是那些無法對別人的痛苦感同身受的人，\n而是譴責他們的人嗎？"},
    {"x":157,"y":606,"width":242,"size":115,"align":"middle","en":"Yes.","ja":"はい。","zh-Hans":"对。","zh-Hant":"對。"},
    {"x":464,"y":493,"width":411,"size":24,"en":"For every heartless soul who runs,","ja":"共感力ゼロが走れば","zh-Hans":"没有共情能力的人在跑，","zh-Hant":"沒有同理心的人在跑，"},
    {"x":862,"y":534,"width":396,"size":24,"align":"end","en":"another flies overhead.","ja":"その上を共感力ゼロが飛ぶ","zh-Hans":"上头还有个没共情能力的在飞","zh-Hant":"上頭還有個沒同理心的在飛"}
  ]},
  "0442": {height:900,mask:"masks/0442.png",
    original:"야 보통사람은 자신이 왜 살아야 되는지 고민하지 않고 당연하게 살아간대 어케 그러지 난 하루일과가 그건데 그럼 삶의 이유를 고민하는 사람은 살아야 할 이유도 없는데 굳이 그걸 꾸역꾸역 비굴하게 사는 건가? 그래 맞아 치명적인 존재의 위기 속에서도 꿋꿋이 살아가는 우리야말로 이 생태계의 진정한 적자(適者)인 것이다.",
    lines:[
    {"x":28,"y":187,"width":410,"size":22,"en":"Hey, apparently normal people just live.\nThey don’t sit around wondering why\nthey should. How do they do that?\nThat’s my whole day.","ja":"なあ、普通の人ってなんで生きなきゃ\nいけないかなんて悩まずに、当たり前に\n生きてるんだって。どうやって？\n俺なんかそれで一日終わるのに","zh-Hans":"哎，听说一般人根本不琢磨自己\n为什么要活着，就那么理所当然地活着。\n怎么做到的？我一天到晚\n就琢磨这个了","zh-Hant":"欸，聽說一般人根本不會去想自己\n為什麼要活著，就這麼理所當然地活著。\n怎麼辦到的？我光想這個\n一天就過去了"},
    {"x":468,"y":187,"width":405,"size":22,"en":"So people who wonder why they live\nhave no reason to, but they still go on\npathetically clinging to life?","ja":"じゃあ生きる理由に悩む奴って、\n生きる理由もないのにわざわざ\nみっともなく生にしがみついてんの？","zh-Hans":"那琢磨为什么要活着的人，\n就是明明没理由活下去，\n还非要死皮赖脸地活着呗？","zh-Hant":"所以會想為什麼要活著的人，\n就是明明沒理由活下去，\n還硬要死皮賴臉地活著嗎？"},
    {"x":28,"y":498,"width":215,"size":24,"en":"Yeah, exactly.","ja":"うん、そうだよ","zh-Hans":"对，没错","zh-Hant":"對，沒錯"},
    {"x":465,"y":498,"width":411,"size":23,"en":"We who soldier on in the face of a\nlife-threatening existential crisis are,\nin this ecosystem, truly the fittest.","ja":"命にかかわる存在の危機にも屈せず\n生き抜く我々こそ、この生態系の\n真の適者なのである。","zh-Hans":"在致命的生存危机中仍顽强活着的\n我们，才是这个生态系统里\n真正的适者。","zh-Hant":"面對致命的存在危機仍頑強活下去的\n我們，才是這個生態系裡\n真正的適者。"}
  ]},
  "0448": {height:900,mask:"masks/0448.png",
    original:"현대사회엔 스스로 죽음을 선택하는 사람이 너무나 많아 공부 열심히 해서 내가 꼭 자살은 질병이라는 것을 과학적으로 밝혀내고 완벽히 치료해냄으로써 태어나는 것은 물론이고 죽을 때마저도 인간에게 자유의지란 없다는 것, 자아라는 것은 허상이라는 것을 깨닫게 해주지... 케케!",
    lines:[
    {"x":26,"y":177,"width":410,"size":23,"en":"Far too many people today choose\nto end their own lives.","ja":"今の世の中、自ら死を選ぶ人が\nあまりにも多い","zh-Hans":"如今这社会，选择自我了断的人\n实在太多了","zh-Hant":"現代社會裡，選擇自我了結的人\n實在太多了"},
    {"x":463,"y":177,"width":414,"size":23,"en":"I’ll study hard, prove scientifically\nthat suicide is a disease and find\na way to cure it completely.","ja":"猛勉強して、必ず自殺が病気だと\n科学的に証明して、完治させることで","zh-Hans":"我要好好学习，一定要用科学证明\n自杀是一种病，再把它彻底治好","zh-Hant":"我要好好念書，一定要用科學證明\n自殺是一種病，再把它徹底治好"},
    {"x":25,"y":489,"width":414,"size":23,"en":"That’ll show them they have no free\nwill, even in death, let alone in birth.\nThat the self is an illusion...","ja":"生まれる時はもちろん、死ぬ時ですら\n人間に自由意志などないこと、\n自我など幻想だと思い知らせてやる…","zh-Hans":"好让他们明白，别说出生了，\n人就连死的时候都没有自由意志，\n所谓的自我不过是个幻觉…","zh-Hant":"好讓他們明白，別說出生了，\n人就連死的時候都沒有自由意志，\n所謂的自我不過是個幻象…"},
    {"x":464,"y":512,"width":132,"size":53,"weight":700,"en":"Keke!","ja":"ケケ！","zh-Hans":"桀桀！","zh-Hant":"嘿嘿！"}
  ]},
  "0471": {height:900,mask:"masks/0471.png",
    original:"동물권신장운동이란 인공지능과 알고리즘으로 대체당해 경제적 효용을 잃은 일반대중계급이 생명공학의 발달로 출현한 초인류에 대한 대비책으로써 적극적으로 전개했던 운동으로 그 옛날 선조들의 치열한 투쟁 덕분에 오늘날 우리는 초인류의 부양을 받으며 놀고 먹으면서도 적절한 개체 수를 유지할 수 있게 되었답니다",
    lines:[
    {"x":26,"y":165,"width":408,"size":25,"en":"The animal rights movement","ja":"動物の権利向上運動とは","zh-Hans":"所谓动物权益运动，","zh-Hant":"所謂的動物權運動，"},
    {"x":466,"y":163,"width":409,"size":22,"en":"was championed by the masses after\nAI and algorithms replaced them,\nleaving them of no economic use.","ja":"人工知能とアルゴリズムに取って\n代わられ、経済的価値を失った大衆が","zh-Hans":"是被人工智能和算法取代、\n失去了经济价值的普通大众","zh-Hant":"是被人工智慧和演算法取代、\n失去經濟價值的一般大眾"},
    {"x":27,"y":473,"width":409,"size":22,"en":"They fought hard for it to prepare for\nthe rise of the superhumans made\npossible by advances in\nbiotechnology.","ja":"生命工学の発達で出現した超人類に\n備えて積極的に繰り広げた\n運動のことです","zh-Hans":"为了应对生物工程的发展所催生的\n超人类，而大力推动的一场运动。","zh-Hant":"為了因應生物科技發展所催生的\n超人類，而積極推動的一場運動。"},
    {"x":465,"y":473,"width":412,"size":23,"en":"Thanks to our ancestors’ heroic struggle,\nthe superhumans now provide for us.\nWe get to eat and play all day and\nstill maintain a healthy population.","ja":"その昔、ご先祖様が必死に闘ったおかげで\n今では超人類に養ってもらいながら、\n遊んで暮らしても適正な個体数を\n保てるようになったんですよ","zh-Hans":"多亏当年祖先们拼命抗争，\n如今我们有超人类养着，\n成天吃喝玩乐，也能把种群数量\n维持在合适的水平呢","zh-Hant":"多虧當年祖先們奮力抗爭，\n現在有超人類養著我們，\n整天吃喝玩樂，還能維持適當的\n族群數量呢"}
  ]},
  "0473": {height:900,mask:"masks/0473.png",
    original:"신이 죽은 후에 평등권은 근거를 잃어버린 것처럼 보였지만 가면이 벗겨진 그 민낯이 바로 평등의 진정한 토대였습니다 나보다 잘난 사람의 존재를 용납하지 못하는 마음은 우리가 본능적으로 평등을 지향한다는 것을 말해주는 것입니다 현대의 평등사회는 낮은 자존감으로 지탱되고 있다고 해도 과언이 아닙니다",
    lines:[
    {"x":26,"y":175,"width":411,"size":23,"en":"When God died, the right to equality\nseemed to have lost its foundation.","ja":"神の死後、平等権はその根拠を\n失ったかに見えましたが","zh-Hans":"上帝死后，平等权似乎失去了依据","zh-Hant":"上帝死後，平等權似乎失去了依據"},
    {"x":466,"y":175,"width":409,"size":23,"en":"But when the mask came off, the face\nit revealed turned out to be the true\nfoundation of equality.","ja":"仮面が剥がれて現れたその素顔こそが\n平等の真の土台だったのです","zh-Hans":"可面具摘下后露出的那张脸，\n才是平等真正的根基","zh-Hant":"但面具底下露出的那張臉，\n才是平等真正的根基"},
    {"x":26,"y":485,"width":411,"size":23,"en":"The fact that we can’t stand the very\nexistence of anyone better than us\nshows that we instinctively strive\nfor equality.","ja":"自分より優れた人間の存在が許せない。\nこの気持ちこそ、我々が本能的に\n平等を求めている証拠なのです","zh-Hans":"我们连比自己强的人存在都容忍不了，\n这恰恰说明我们本能地追求平等","zh-Hant":"我們連比自己優秀的人存在都無法容忍，\n這正說明了我們追求平等是出於本能"},
    {"x":465,"y":485,"width":411,"size":23,"en":"It’s fair to say that what holds up our\negalitarian society today is low self-esteem.","ja":"現代の平等社会を支えているのは\n低い自尊心だと言っても過言ではありません","zh-Hans":"可以毫不夸张地说，支撑着当今这个\n平等社会的，正是自卑感","zh-Hant":"可以毫不誇張地說，支撐現代平等社會的\n正是自卑感"}
  ]},
  "0532": {height:900,mask:"masks/0532.png",
    original:"니가 작업으로 돈을 못 버는 이유를 알았어 사회에서 예술가의 지위를 비전문적으로 만들기 위해 예술가의 불필요성과 관객의 자족성을 증명해야 하며 무엇이든 예술이 될 수 있고 누구나 예술을 할 수 있다는 것을 증명해야 하기 때문이야 헉.. 그렇다면 내가 전위예술가?? 어 맞아 처.절.하게... 증명해주자...!!",
    lines:[
    {"x":26,"y":171,"width":411,"size":23,"en":"I figured out why you can’t make\nany money off your art.","ja":"お前が作品で稼げない理由、\nわかったよ","zh-Hans":"我知道你为什么靠创作赚不到钱了","zh-Hant":"我知道你為什麼靠創作賺不到錢了"},
    {"x":463,"y":170,"width":413,"size":22,"en":"Because to strip the artist of professional\nstatus in society, you have to prove that\nartists are superfluous and audiences\nself-sufficient, that anything can be art\nand anyone can make it.","ja":"社会における芸術家の専門職としての\n地位をなくすには、芸術家が不要で\n観客は自給自足できること、そして\n何でも芸術になり得るし、誰にでも\n芸術ができることを証明しなきゃ\nいけないからだよ","zh-Hans":"因为要让艺术家在社会上不再是\n一种专业身份，就必须证明艺术家\n是多余的，观众可以自给自足，\n还得证明什么都能成为艺术，\n谁都能搞艺术","zh-Hant":"因為要讓藝術家在社會上不再是\n一種專業身分，就必須證明藝術家\n是多餘的，觀眾可以自給自足，\n還得證明什麼都能成為藝術，\n人人都能搞藝術"},
    {"x":26,"y":483,"width":411,"size":23,"en":"Gasp.. So I’m an avant-garde artist??","ja":"はっ…じゃあ俺、前衛芸術家なの？？","zh-Hans":"啊…那我岂不是先锋艺术家？？","zh-Hant":"啊…那我不就是前衛藝術家？？"},
    {"x":434,"y":538,"width":110,"size":22,"align":"end","en":"Yep.","ja":"そうだよ","zh-Hans":"对啊","zh-Hant":"對啊"},
    {"x":467,"y":481,"width":385,"size":23,"en":"However. Much. It. Hurts...","ja":"こ・れ・で・も・かと…","zh-Hans":"再。惨。也。要…","zh-Hant":"再。慘。也。要…"},
    {"x":878,"y":535,"width":303,"size":38,"align":"end","fill":"#aaa","stroke":"#aaa","en":"LET’S PROVE IT...!!","ja":"証明してやろう…!!","zh-Hans":"证明给他们看…!!","zh-Hant":"證明給他們看…!!"},
    {"x":865,"y":527,"width":303,"size":38,"align":"end","weight":700,"en":"LET’S PROVE IT...!!","ja":"証明してやろう…!!","zh-Hans":"证明给他们看…!!","zh-Hant":"證明給他們看…!!"}
  ]},
  "0546": {height:900,mask:"masks/0546.png",
    original:"받았던 사랑에 보답하기 위해, 나는 그림으로 희망을 주는 사람이 되고 싶어 미술을 한낱 너의 도구로 전락시키지 마!!! 와!! 그날로서 예술은 주관적인 감정에 대한 의존과 자연 대상물의 재현에 내재한 가치 체계로부터 해방되어 자유를 얻고 그 자체의 법칙을 따를 권리를 얻게 되었다 <서양미술아는척하기>",
    lines:[
    {"x":26,"y":171,"width":411,"size":22,"en":"I want to give people hope through my art\nto repay the love I’ve been given.","ja":"もらった愛にお返しがしたいんだ。\n絵で人に希望を与えられる人になりたい","zh-Hans":"为了回报我得到的爱，\n我想用画给人带来希望","zh-Hant":"為了回報我得到的愛，\n我想用畫讓人看見希望"},
    {"x":464,"y":174,"width":408,"size":24,"weight":700,"en":"Don’t reduce art to a mere tool\nof yours!!!","ja":"芸術をお前の道具なんかに\nするな!!!","zh-Hans":"别把美术贬低成你个人的工具!!!","zh-Hant":"別把美術貶低成你個人的工具!!!"},
    {"x":764,"y":503,"width":94,"size":43,"align":"middle","weight":700,"angle":4,"en":"Wow!!","ja":"わあ!!","zh-Hans":"哇!!","zh-Hant":"哇!!"},
    {"x":464,"y":603,"width":413,"size":21,"en":"That day, art broke free of its reliance on\nsubjective emotion and the value system\ninherent in the depiction of natural objects,\ngaining the right to obey its own laws.","ja":"その日、芸術は主観的な感情への依存と、\n自然物の再現に内在する価値体系から\n解放され、自由を手にし、それ自体の\n法則に従う権利を得た","zh-Hans":"从那天起，艺术摆脱了对主观情感的依赖，\n也摆脱了再现自然物所固有的价值体系，\n获得了自由，取得了遵循自身法则的权利","zh-Hant":"從那天起，藝術擺脫了對主觀情感的依賴，\n也擺脫了再現自然物所固有的價值體系，\n獲得了自由，取得了遵循自身法則的權利"},
    {"x":876,"y":741,"width":409,"size":21,"align":"end","en":"〈How to Bluff Your Way Through Western Art〉","ja":"〈西洋美術を知ったかぶる〉","zh-Hans":"《装懂西方美术》","zh-Hant":"《裝懂西洋美術》"}
  ]},
  "0578": {height:900,mask:"masks/0578.png",
    original:"이달의 작가 Q. 배도 고프고 미래도 불안한 그 고된 세월을 어떻게 버티셨죠? 버티는 사람이 프로가 된다는 선배 예술가분들의 말씀을 항상 속으로 되뇌며 희망을 잃지 않았습니다 Q. 얼마나 그런 생활을 해오신 건가요? 한 20~21년 정도 됐네요 허허~ Q. 정말 대단하십니다 그럼 앞으로도 쭉 버텨주세요",
    lines:[
    {"x":233,"y":221,"width":349,"size":45,"align":"middle","weight":700,"en":"Artist of the Month","ja":"今月の作家","zh-Hans":"本月艺术家","zh-Hant":"本月藝術家"},
    {"x":484,"y":179,"width":374,"size":23,"en":"Q. How did you hang in there all those\nyears, hungry and unsure of the future?","ja":"Q. 空腹と将来への不安を抱えたあの辛い\n日々を、どうやって耐え抜いたんですか？","zh-Hans":"问：那些年吃不饱，又看不到未来，\n那么苦，您是怎么熬过来的？","zh-Hant":"問：那些年吃不飽，又對未來感到不安，\n那麼苦，您是怎麼撐過來的？"},
    {"x":465,"y":364,"width":411,"size":23,"en":"I never lost hope. I kept telling myself\nwhat older artists always said. “The ones\nwho hang in there are the ones who go pro.”","ja":"「耐え抜いた奴がプロになる」という\n先輩芸術家たちの言葉をいつも胸の中で\n繰り返し、希望を捨てませんでした","zh-Hans":"我心里一直默念着艺术家前辈们的话，\n“熬得住的人才能成为职业艺术家”，\n从没放弃过希望","zh-Hant":"我一直在心裡默念前輩們說的那句話，\n「撐得住的人才能成為職業藝術家」，\n始終沒放棄希望"},
    {"x":56,"y":493,"width":347,"size":23,"en":"Q. How long have you been\nliving like that?","ja":"Q. そんな生活をどれくらい\n続けてこられたんですか？","zh-Hans":"问：这样的日子，\n您过了多久了？","zh-Hant":"問：這樣的日子，\n您過了多久了？"},
    {"x":26,"y":738,"width":409,"size":22,"en":"Oh, about 20, 21 years now. Ha ha!","ja":"かれこれ20、21年ですかね。ははっ","zh-Hans":"差不多二十、二十一年了吧，哈哈～","zh-Hant":"大概二十、二十一年了吧，哈哈～"},
    {"x":489,"y":493,"width":367,"size":23,"en":"Q. Truly remarkable. Well then,\ndo keep hanging in there.","ja":"Q. 実に立派ですね。ではこれからも\nずっと耐え続けてください","zh-Hans":"问：您真了不起。\n那就请您一直熬下去吧","zh-Hant":"問：您真了不起。\n那以後也請您一直撐下去吧"}
  ]},
  "0632": {height:900,mask:"masks/0632.png",
    original:"길바닥의 토사물이나 누가 물 안 내리고 간 변기 안의 똥이 그 주인의 강렬한 경험을 관객에게 전달해줄 수 있나? 니 그림을 보면 너가 정말로 이 그림을 그리고 싶어서 그렸다는 게 느껴져 똥을 보면 아 정말 이 똥이 마려웠겠구나 싶은 것처럼 아. 와.. 얼마나 마려웠을까... 그리고 그 이상의 사고가 진행되지 않아",
    lines:[
    {"x":27,"y":169,"width":412,"size":23,"en":"Can vomit on the sidewalk or a turd\nsomeone forgot to flush convey to\nan audience the intensity of its\ncreator’s experience?","ja":"道端のゲロや、誰かが流し忘れた\n便器の中のクソは、その主の強烈な体験を\n観客に伝えられるだろうか？","zh-Hans":"路边的呕吐物，或是马桶里\n谁没冲走的一坨屎，能把主人那番\n强烈的体验传达给观众吗？","zh-Hant":"路邊的嘔吐物，或是馬桶裡\n誰沒沖掉的一坨屎，能把主人那番\n強烈的體驗傳達給觀眾嗎？"},
    {"x":465,"y":170,"width":411,"size":23,"en":"Looking at your drawing, I can tell you\ndrew it because you really had to.","ja":"お前の絵を見ると、本当に描きたくて\nたまらなくて描いたんだなって伝わってくる","zh-Hans":"看你的画，能感觉到你是真的\n憋不住想画，才画出来的","zh-Hant":"看你的畫，感覺得出來你是真的\n憋不住想畫，才畫出來的"},
    {"x":27,"y":475,"width":412,"size":20,"en":"Like when I see a turd and think, “Wow,\nthey really had to go.” Oh. Man..\nHow bad they must’ve had to go...","ja":"クソを見て、ああ本当に出したくて\nたまらなかったんだなって思うように。\nああ。うわ…さぞかし…","zh-Hans":"就像看到一坨屎，就想，啊，\n这是真憋不住了啊。哇…\n这得憋成什么样啊…","zh-Hant":"就像看到一坨屎就會想，啊，\n這下真的憋不住了。哇…\n這得憋得多難受啊…"},
    {"x":465,"y":478,"width":411,"size":23,"en":"And that’s as far as my thoughts go.","ja":"で、それ以上は何も思わない","zh-Hans":"然后我的思考就到此为止了","zh-Hant":"然後我的思考就到此為止了"}
  ]},
  "0694": {height:900,mask:"masks/0694.png",
    original:"사회적 지지는 자살에 대한 생각과 행동을 가장 크게 줄여주는 요인 중 하나예요. 자살 충동을 겪을 땐 나를 사랑하고 지지하는 사람들과 시간을 보내도록 해보세요 그런 사람이... 없는 경우엔 어떡하죠? 어떻게 하고 싶은데요. 제가 밥도 떠먹여드리고 똥도 닦아드릴까요? ㅋㅋ 농담 까르르까르르",
    lines:[
    {"x":28,"y":171,"width":409,"size":23,"en":"Social support is one of the strongest\nprotective factors against suicidal\nthoughts and behavior. When you feel\nsuicidal, try spending time with people\nwho love and support you.","ja":"周囲の支えは、自殺願望や自殺行動を\n減らすうえで特に大きな力になります。\n死にたい衝動に駆られた時は、\nあなたを愛し、支えてくれる人たちと\n一緒に過ごしてみましょう","zh-Hans":"社会支持是减少自杀念头和行为\n最有效的因素之一。\n当你有自杀冲动时，试着花点时间\n和爱你、支持你的人待在一起吧","zh-Hant":"社會支持是減少自殺意念和行為\n最重要的因素之一。\n當你有自殺衝動時，試著花點時間\n跟愛你、支持你的人待在一起吧"},
    {"x":468,"y":172,"width":403,"size":24,"en":"What if I... don’t have anyone\nlike that?","ja":"そういう人が…いない場合は\nどうしたらいいですか？","zh-Hans":"要是…根本没有这样的人呢？","zh-Hant":"要是…根本沒有這種人呢？"},
    {"x":26,"y":478,"width":411,"size":23,"en":"What would you like me to do? Spoon-feed\nyou and wipe your ass for you too?","ja":"どうなさりたいんですか？ ご飯も食べさせて\nお尻も拭いて差し上げましょうか？","zh-Hans":"那您想怎么样呢？要不要我把饭喂到\n您嘴里，再帮您把屁股也擦了？","zh-Hant":"那您想怎麼樣呢？要不要我餵您吃飯，\n再幫您把屁股也擦一擦？"},
    {"x":471,"y":484,"width":209,"size":24,"en":"Haha, kidding.","ja":"ふふっ 冗談です","zh-Hans":"哈哈，开玩笑的","zh-Hant":"哈哈，開玩笑的"},
    {"x":862,"y":508,"width":173,"size":23,"align":"end","en":"Ahahahaha!","ja":"あははははっ","zh-Hans":"咯咯咯咯","zh-Hant":"咯咯咯咯"}
  ]},
  "0713": {height:689.375,mask:"masks/0713.png",
    original:"내가 생각하는 나의 결점들 때문에 주위의 시선이 두렵고 자존감은 점점 낮아지지? 두려워하지 마 대개는 모르는 척 넘어가주니까 너도 그 배려에 응해 안 그런 척하면 돼 그러나 누군가 대놓고 지적한다면? 진짜 걱정 마! 그럴 때를 대비해서 이미 자존감을 존나 낮춰놨잖니 ㅎㅎ간지럽군요? 모두들 인간관계의 안전띠인 낮은 자존감을 기르자",
    lines:[
    {"x":26,"y":67,"width":411,"size":23,"en":"Scared of what people think of all\nthose flaws you see in yourself?\nSelf-esteem sinking by the day?","ja":"自分で欠点だと思ってるところが気になって、\n人の目が怖くて、どんどん自分に\n自信がなくなっていくよね？","zh-Hans":"总觉得自己这不好那不好，\n害怕别人的眼光，自尊也\n越来越低了吧？","zh-Hant":"總覺得自己這裡不好、那裡不好，\n害怕別人的眼光，\n自尊也越來越低了吧？"},
    {"x":465,"y":67,"width":408,"size":23,"en":"Relax. Most people are kind enough\nto pretend they haven’t noticed. Return\nthe favor. Pretend you have none.","ja":"大丈夫。大抵は気づかないふりをして\nくれるから、その気遣いに応えて君も\n欠点なんてないふりをすればいい","zh-Hans":"别怕，大家一般都会好心装没看见。\n你也配合一下，装作没那些\n毛病就好","zh-Hant":"別怕，大家通常都會好心裝沒看見。\n你也配合一下，裝作沒那些\n毛病就好"},
    {"x":435,"y":376,"width":408,"size":23,"align":"end","en":"But what if someone points them out?","ja":"でも誰かに面と向かって言われたら？","zh-Hans":"可要是有人当面指出来呢？","zh-Hant":"可是要是有人當面講出來呢？"},
    {"x":319,"y":523,"width":105,"size":19,"en":"You’re so","ja":"ほんと","zh-Hans":"你可真","zh-Hant":"你還真"},
    {"x":28,"y":595,"width":410,"size":23,"en":"Don’t worry! That’s why you set your\nself-esteem so fucking low in advance.","ja":"大丈夫！ そんな時のために、もう自尊心を\nクソほど低くしておいたじゃないか","zh-Hans":"别担心！不就是为了这时候，\n才提前把自尊降到他妈这么低的吗","zh-Hant":"別擔心！不就是為了這種時候，\n才事先把自尊降到他媽這麼低的嗎"},
    {"x":875,"y":380,"width":217,"size":24,"align":"end","en":"Heh heh. That tickles?","ja":"ふふっ くすぐったいですね？","zh-Hans":"呵呵，有点痒呢？","zh-Hant":"呵呵，有點癢耶？"},
    {"x":465,"y":593,"width":408,"size":23,"en":"Let’s all cultivate low self-esteem,\nthe seat belt of human relationships.","ja":"みんなで育てよう、低い自尊心。\n人間関係のシートベルトだ","zh-Hans":"让我们一起培养低自尊，\n系好人际关系的安全带","zh-Hant":"大家一起培養低自尊吧，\n它就是人際關係的安全帶"}
  ]},
  "1081": {height:900,mask:"masks/1081.png",
    original:"비참한 삶, 개망한 인생도 예술이라는 이름으로 구원 받을 수 있어 그래 예술가의 삶이란 원래 이런 거야!!!!! 쪽팔리는 광대짓도 자랑스럽지 그것처럼 좋은 명분이 또 있을까 저 예술 할래요 허이구 경사 났네 할 말이 없는 사람들아 모두 예술을 하자 경 동네 85467번째 예술가 탄생 대잔치 축 북작북작",
    lines:[
    {"x":26,"y":177,"width":411,"size":23,"en":"Even a miserable, totally fucked-up life\ncan be redeemed in the name of art.","ja":"惨めでクソみたいに終わってる人生も\n芸術の名のもとに救われる","zh-Hans":"再悲惨、再他妈失败的人生，\n也能以艺术之名得到救赎","zh-Hant":"再悲慘、再他媽失敗的人生，\n也能以藝術之名得到救贖"},
    {"x":293,"y":373,"width":142,"size":22,"en":"Yeah! This is\nhow artists\nlive!!!!!","ja":"そう、芸術家の\n人生ってこう\nいうもんだ!!!!!","zh-Hans":"没错，这就是\n艺术家的\n人生!!!!!","zh-Hant":"沒錯，這就是\n藝術家的\n人生!!!!!"},
    {"x":465,"y":179,"width":410,"size":24,"en":"You can even take pride in making\na complete ass of yourself.","ja":"恥ずかしい道化っぷりさえ誇らしい","zh-Hans":"连丢人现眼地耍宝都能引以为傲","zh-Hant":"連丟人現眼地耍寶都能引以為傲"},
    {"x":28,"y":490,"width":410,"size":23,"en":"Could there be a better excuse?","ja":"これ以上の大義名分があるだろうか","zh-Hans":"上哪儿找这么好的借口？","zh-Hant":"還有比這更好的藉口嗎？"},
    {"x":222,"y":560,"width":188,"size":22,"align":"end","en":"I wanna make art.","ja":"僕、芸術やります","zh-Hans":"我要搞艺术","zh-Hant":"我要搞藝術"},
    {"x":35,"y":708,"width":207,"size":23,"en":"Well, well.\nCause to celebrate.","ja":"おやまあ\nめでたいねえ","zh-Hans":"哎哟喂，\n大喜事啊","zh-Hant":"哎喲喂，\n大喜事耶"},
    {"x":466,"y":489,"width":404,"size":23,"en":"All you people with nothing to say,\nlet’s make art!","ja":"言いたいことが何もない者たちよ、\nみんなで芸術をやろう","zh-Hans":"没话说的人们，咱们都来搞艺术吧","zh-Hant":"沒話說的人們，大家一起來搞藝術吧"},
    {"x":678,"y":587,"width":23,"size":17,"align":"middle","en":"Hip","ja":"祝","zh-Hans":"欢","zh-Hant":"歡"},
    {"x":756,"y":580,"width":103,"size":13,"align":"middle","angle":6,"en":"Celebrating our\nneighborhood’s\n85,467th artist","ja":"町内85,467人目の\n芸術家誕生\n大祝賀会","zh-Hans":"本地第85467位\n艺术家诞生\n庆典","zh-Hant":"本地第85467位\n藝術家誕生\n慶典"},
    {"x":829,"y":594,"width":24,"size":16,"align":"middle","en":"Hip!","ja":"賀","zh-Hans":"庆","zh-Hant":"慶"},
    {"x":476,"y":627,"width":95,"size":19,"angle":-12,"en":"Hubbub","ja":"ざわざわ","zh-Hans":"闹哄哄","zh-Hant":"鬧哄哄"}
  ]},
  "1086": {height:900,mask:"masks/1086.png",
    original:"봐 이 음악을 만든 사람은 이미 죽었지만 여기 이곳에서 재생되어 돌아가는 행위를 통해 다시 살아났지 판에 박힌 듯 똑같이 반복되는 내 삶도 어떤 행위를 함으로써 의미가 드러날 수 있어 그래서 나는 책을 쓸거야 내가 죽어도 내 책은 사람들에게 읽힘으로써 계속 살아갈 테니까 그럼 그냥 자식을 낳으면 되잖아",
    lines:[
    {"x":26,"y":171,"width":412,"size":23,"en":"See, whoever made this music is long\ndead, but the very act of playing this\nrecord here and now brings them\nback to life.","ja":"ほら、この曲を作った人はもう死んでるけど、\n今ここでレコードを回して再生することで\nまた生き返っただろ","zh-Hans":"你看，写这首曲子的人已经死了，\n可现在唱片在这儿一转，音乐一响，\n人就又活过来了","zh-Hant":"你看，寫這首曲子的人已經死了，\n可現在唱片在這裡一轉，音樂一響，\n人就又活過來了"},
    {"x":464,"y":171,"width":411,"size":22,"en":"Even my life, stuck on repeat, can take\non meaning through something I do.\nSo I’m going to write a book. Even after\nI die, my book will live on every time\nsomeone reads it.","ja":"同じことの繰り返しの僕の人生も、何かを\nすることで意味が見えてくる。だから僕は\n本を書くよ。僕が死んでも、僕の本は\n人に読まれることで生き続けるから","zh-Hans":"我的人生也像唱片一样一遍遍重复，\n但做点什么就能让它显出意义来。\n所以我要写书。就算我死了，\n只要有人读，我的书就能一直活下去","zh-Hant":"我的人生也像唱片一樣一遍遍重播，\n但做點什麼就能讓它顯出意義來。\n所以我要寫書。就算我死了，\n只要有人讀，我的書就能一直活下去"},
    {"x":437,"y":485,"width":401,"size":25,"align":"end","en":"Then why not just have a kid?","ja":"じゃあ子供作ればいいじゃん","zh-Hans":"那你直接生个孩子不就得了","zh-Hant":"那你生個小孩不就好了"}
  ]},
  "1142": {height:900,mask:"masks/1142.png",
    original:"자기가 좋아하는 걸 하라는 건 뭐냐면, 다른 것보다는 더 열심히 할 거 같으니까 하는 말이래요 결국은 그냥 노력을 존나 하라는 거예요 하지만 좋아한다고 딱히 다른 것보다 더 열심히 할 거 같진 않다거나 오히려 더 싫어졌다 하는 사람은 그냥 남들에게 떠밀려살다가 죽을 때 돼서 죽으면 된다고 하네요 자본가들",
    lines:[
    {"x":28,"y":179,"width":409,"size":23,"en":"Apparently, the reason they tell you to\n“do what you love” is that they figure\nyou’ll work harder at it than at\nanything else.","ja":"「好きなことをやれ」っていうのは、\n他のことより頑張ってくれそうだから\nそう言うんだそうです","zh-Hans":"听说，之所以叫你“做自己喜欢的事”，\n是因为他们觉得这样你会比做别的事\n更卖力","zh-Hant":"聽說，之所以叫你「做自己喜歡的事」，\n是因為他們覺得這樣你會比做其他事\n更賣力"},
    {"x":466,"y":180,"width":407,"size":24,"en":"So basically, they’re just telling you\nto work your fucking ass off.","ja":"要するに、死ぬほど努力しろって\nだけの話です","zh-Hans":"说白了，就是叫你他妈的拼命干","zh-Hant":"說穿了，就是叫你他媽的拚命幹"},
    {"x":27,"y":488,"width":412,"size":23,"en":"But if loving it won’t make you work\nany harder, or if you’ve grown to hate it,\nthey say you can just let other people\nshove you along through life","ja":"でも、好きだからって別に他より頑張れそうに\nないとか、むしろ嫌いになったって人は、\nそのまま周りに押されて流されて生きて","zh-Hans":"可要是你喜欢归喜欢，也没打算\n多卖力，甚至干着干着反倒讨厌了，\n那就让别人推着你过一辈子，","zh-Hant":"可是如果你喜歡歸喜歡，也沒打算\n多賣力，甚至做著做著反而更討厭了，\n那就讓別人推著你過一輩子，"},
    {"x":467,"y":491,"width":409,"size":23,"en":"and die when it’s time to die.","ja":"死ぬ時が来たら死ねばいいそうです","zh-Hans":"等该死的时候死了就行。他们是这么说的","zh-Hant":"等該死的時候死掉就好。他們是這麼說的"},
    {"x":619,"y":588,"width":119,"size":16,"align":"end","en":"Capitalists","ja":"資本家たち","zh-Hans":"资本家们","zh-Hant":"資本家們"}
  ]},
  "1143": {height:900,mask:"masks/1143.png",
    original:"표준의 밖에서 성공할 수 있는 건 아직 체계가 없는 덕분 가까운 미래에 개인의 노력은 컨베이어벨트 위의 정교함을 절대 따라잡을 수 없을 것이고 새 지평을 개척하는 것은 오로지 시스템의 역할이 될 것입니다 나만의 길이란 개념은 조만간 사라지고 더 이상 아무도 네가 좋아하는 일이라고 속이지 않는 날이 오는 거죠",
    lines:[
    {"x":29,"y":186,"width":408,"size":23,"en":"You can succeed outside the norm\nonly because there’s no system in\nplace there yet.","ja":"規格外でも成功できるのは、そこには\nまだ仕組みがないおかげです","zh-Hans":"在标准之外还能成功，\n是因为那里还没形成体系","zh-Hant":"在標準之外還能成功，\n是因為那裡還沒形成體系"},
    {"x":466,"y":186,"width":410,"size":23,"en":"Soon, no amount of individual effort\nwill ever match the precision of the\nassembly line.","ja":"近い将来、個人の努力ではベルトコンベアの\n上の精密さには絶対に追いつけなくなり、","zh-Hans":"不久的将来，个人再怎么努力，\n也绝对赶不上流水线上的精密程度，","zh-Hant":"不久的將來，個人再怎麼努力，\n也絕對趕不上生產線上的精密程度，"},
    {"x":28,"y":497,"width":407,"size":23,"en":"Breaking new ground will be the sole\ndomain of the system.","ja":"新たな地平を切り開くのはシステムだけの\n役割になるでしょう","zh-Hans":"开拓新天地将完全由系统负责","zh-Hant":"開拓新天地將完全由系統負責"},
    {"x":467,"y":499,"width":409,"size":22,"en":"The very idea of “your own path” will soon\nbe gone. Then no one will bother lying\nto you that this is “what you love.”","ja":"「自分だけの道」なんて概念もじきに消え、\n「これが君の好きな仕事だよ」なんて\n誰も嘘をつかなくなる日が来るんです","zh-Hans":"“自己的路”这个概念很快就会消失。\n到那时，再也没人会骗你说，\n“这就是你喜欢做的事。”","zh-Hant":"「自己的路」這個概念很快就會消失。\n到時候，再也沒人會騙你說，\n「這就是你喜歡做的事。」"}
  ]},
  "1149": {height:900,mask:"masks/1149.png",
    original:"혼자 있고 싶은 맘에 달팽이처럼 내면으로 깊이 파고들다보면 그곳엔 모두가 있어 우리는 모두 균사체처럼 서로 연결되어있다는 것을 느끼게 되지 차단막은 내려지지 않으며 아무리 숨어도 언제나 니 옆엔 누군가가 한숨을 쉬고 누군가는 울고 있을 것이다 이것이 너의 삶에 완벽한 고요의 순간이란 절대 오지 않는다는 연기의 법칙",
    lines:[
    {"x":26,"y":183,"width":410,"size":23,"en":"When you want to be alone and retreat\ndeep into yourself like a snail,","ja":"一人になりたくて、カタツムリみたいに\n自分の奥深くへ引っ込んでいくと","zh-Hans":"想独处的时候，像蜗牛一样\n缩进自己内心深处，","zh-Hant":"想獨處的時候，像蝸牛一樣\n縮進自己內心深處，"},
    {"x":465,"y":182,"width":410,"size":22,"en":"everyone else is already there. You feel\nhow we’re all connected, like threads\nof mycelium.","ja":"そこにはみんながいる。僕らはみんな\n菌糸体みたいにつながってるんだって\n感じるよ","zh-Hans":"就会发现大家全在那儿。你能感觉到，\n我们就像菌丝体一样，\n彼此相连","zh-Hant":"就會發現大家全在那裡。你會感覺到，\n我們就像菌絲體一樣，\n彼此相連"},
    {"x":26,"y":494,"width":413,"size":23,"en":"The barrier never comes down. No matter\nwhere you hide, there’ll always be someone\nbeside you sighing, someone crying.","ja":"遮断幕は下りない。どんなに隠れても、\n君の隣ではいつも誰かがため息をつき、\n誰かが泣いているだろう","zh-Hans":"隔帘不会落下。再怎么躲，\n你身边也总会有人叹气，\n有人哭泣","zh-Hant":"隔簾不會放下來。再怎麼躲，\n你身邊總有人在嘆氣，\n有人在哭"},
    {"x":466,"y":493,"width":407,"size":22,"en":"You’ll never know a moment of true quiet\nin your life. That’s the law of dependent\norigination.","ja":"人生で完全な静寂が訪れることは\n一瞬たりともない。これが縁起の法則","zh-Hans":"你这辈子连一刻彻底的清静都不会有。\n这就是缘起法则","zh-Hant":"你這輩子連一刻徹底的清靜都不會有。\n這就是緣起法則"}
  ]},
  "1150": {height:900,mask:"masks/1150.png",
    original:"예수는 성령이란 개념을 통해 일반 시민들이 지배권력을 내재화하는 시대가 도래할 것을 예견하였습니다 우리는 더 이상 단순한 피지배자가 아니라 이 권력구조 그 자체가 되었다 도대체 우리 민중을 고난에 빠트리는 자가 누구인가를 찾아 거슬러 올라가다보면 그곳엔 우리 모두가 연결되어있는 것입니다",
    lines:[
    {"x":28,"y":168,"width":410,"size":22,"en":"Through the concept of the Holy Spirit,\nJesus foresaw an age when ordinary people\nwould internalize the power of their rulers.","ja":"イエスは聖霊という概念を通して、\n一般市民が支配権力を内面化する時代の\n到来を予見しました","zh-Hans":"耶稣通过圣灵这一概念，预见到\n普通民众会将统治权力内化的\n时代终将来临","zh-Hant":"耶穌透過聖靈這個概念，預見了\n一般民眾將統治權力內化的\n時代會來臨"},
    {"x":464,"y":168,"width":410,"size":23,"en":"We’re no longer simply the ruled.\nWe’ve become the power structure itself.","ja":"我々はもう単に支配される側ではない。\nこの権力構造そのものになったのだ","zh-Hans":"我们不再只是被统治者，\n我们成了这个权力结构本身","zh-Hant":"我們不再只是被統治者，\n我們成了這個權力結構本身"},
    {"x":27,"y":481,"width":410,"size":23,"en":"Follow the thread all the way back to find\nout who on earth is making us ordinary\npeople suffer,","ja":"いったい誰が我々民衆を苦しめているのか、\nその糸をたどっていくと","zh-Hans":"顺着这条线往回找，想看看到底\n是谁在让我们老百姓受苦，","zh-Hant":"沿著這條線往回找，想看看到底\n是誰在讓我們老百姓受苦，"},
    {"x":464,"y":480,"width":415,"size":23,"en":"and there we all are, tied together.","ja":"そこで我々全員がつながっているのです","zh-Hans":"却发现我们所有人都连在一起","zh-Hant":"卻發現我們所有人都連在一起"}
  ]},
  "1156": {height:900,mask:"masks/1156.png",
    original:"자기연민은 독이다! 마치 전갈처럼 인간이 세계를 대적하기 위해 집어든 무기 단순한 생의 욕구를 넘어서 자기연민의 능력을 통해 인간은 지구 생태계의 최상위 포식자가 될 수 있었고 나보다 불쌍한 것은 없어... 이제 지구마저도 인류에 맞서싸우지만 불쌍한 인간은 결코 멸종하지 않는다",
    lines:[
    {"x":26,"y":177,"width":407,"size":26,"en":"Self-pity is venom!","ja":"自己憐憫は毒だ！","zh-Hans":"自怜是毒！","zh-Hant":"自憐是毒！"},
    {"x":463,"y":176,"width":413,"size":23,"en":"Like a scorpion, we took up this weapon\nto take on the world.","ja":"サソリのように、人類が世界に立ち向かう\nために手にした武器","zh-Hans":"就像蝎子一样，这是人类为了\n对抗世界而拿起的武器","zh-Hant":"就像蠍子一樣，這是人類為了\n對抗世界而拿起的武器"},
    {"x":26,"y":484,"width":410,"size":23,"en":"It took more than the will to live to make\nus Earth’s apex predator. It took the\nability to feel sorry for ourselves.","ja":"ただ生きたいという欲求を超え、自分を\n哀れむ能力によって、人類は地球の\n生態系の頂点に立つ捕食者となり、","zh-Hans":"除了单纯的求生欲，人类还靠着\n自怜的本事，成了地球生态系统的\n顶级捕食者，","zh-Hant":"除了單純的求生慾，人類還靠著\n自憐的本事，成了地球生態系的\n頂級掠食者，"},
    {"x":392,"y":615,"width":73,"size":19,"align":"middle","en":"Nobody’s\nas pitiful\nas me...","ja":"僕より\nかわいそう\nなものは\nない…","zh-Hans":"没谁\n比我更\n可怜了…","zh-Hant":"沒誰\n比我更\n可憐了…"},
    {"x":465,"y":486,"width":409,"size":23,"en":"Now even Earth is fighting back. But poor,\npitiful humanity will never go extinct.","ja":"今や地球すら人類に立ち向かうが、\nかわいそうな人類は決して滅びない","zh-Hans":"如今连地球都在反抗人类，\n可怜的人类却绝不会灭绝","zh-Hant":"如今連地球都在反抗人類，\n可憐的人類卻絕不會滅絕"}
  ]},
  "1162": {height:900,mask:"masks/1162.png",
    original:"세상에는, 나만 이렇게 불행한 게 아니라는 사실에 위로를 받는 사람과 나처럼 고통 받는 사람들이 이렇게나 많다는 사실에 분노하는 사람, 이렇게 두 가지 부류가 있습니다 그렇다면 과연 둘 중 누가 더 이 부조리한 구조를 재생산하는 데 일조하는 사람일까요 기차가 선로를 따라 달려오고 있고, 당신은 이제 선택을 내려야 합니다",
    lines:[
    {"x":27,"y":178,"width":408,"size":21,"en":"Some people find comfort in knowing\nthey’re not alone in their misery,","ja":"世の中には、自分だけがこんなに\n不幸なわけじゃないと慰められる人と、","zh-Hans":"世上有两种人。一种人发现这么不幸的\n不止自己一个，心里就有了安慰，","zh-Hant":"世上有兩種人。一種人發現這麼不幸的\n不只自己一個，心裡就有了安慰，"},
    {"x":465,"y":182,"width":411,"size":23,"en":"others are furious that so many suffer\njust as they do. Those are the two\nkinds of people in this world.","ja":"自分と同じように苦しんでる人が\nこんなに大勢いることに憤る人、\nこの二種類がいます","zh-Hans":"另一种人发现竟然有这么多人\n跟自己一样痛苦，心里就充满了愤怒","zh-Hant":"另一種人發現竟然有這麼多人\n跟自己一樣痛苦，心裡就充滿了憤怒"},
    {"x":26,"y":492,"width":412,"size":23,"en":"Now, which of the two does more\nto keep this absurd system going?","ja":"さて、この理不尽な仕組みを再生産するのに\nより貢献しているのはどちらでしょう","zh-Hans":"那么，究竟哪种人对这套荒唐的体制\n不断自我复制贡献更大呢？","zh-Hant":"那麼，究竟哪一種人對這套荒謬體制的\n不斷再製貢獻更大呢？"},
    {"x":465,"y":492,"width":410,"size":23,"en":"A train is barreling down the tracks.\nYou must now make your choice.","ja":"列車が線路を走ってきます。\nさあ、あなたは選ばなければなりません","zh-Hans":"列车正沿着铁轨驶来。\n现在，你必须做出选择","zh-Hant":"列車正沿著鐵軌駛來。\n現在，你必須做出選擇"}
  ]},
  "1167": {height:900,mask:"masks/1167.png",
    original:"동화에는 그런 힘이 있어 Walt Disney 세상이 아주 좆밥처럼 느껴지게 만들지 인생은 살 만한 것이구나 가드 올릴 틈도 없게 그렇게 느닷없이 처맞다가 정신 차릴 때쯤이면 어느새 다 늙어서 죽을 때가 오는 거야 아 세월 빠르다",
    lines:[
    {"x":29,"y":190,"width":405,"size":25,"en":"That’s the power of fairy tales.","ja":"おとぎ話にはそんな力がある","zh-Hans":"童话就有这种魔力","zh-Hant":"童話就是有這種魔力"},
    {"x":465,"y":188,"width":410,"size":24,"en":"They make the world look like a\nfucking pushover.","ja":"世の中がクソほどチョロく\n見えるんだ","zh-Hans":"让你觉得这世界他妈的也太好对付了","zh-Hant":"讓你覺得這世界他媽的也太好對付了"},
    {"x":546,"y":271,"width":136,"size":22,"align":"middle","en":"Life’s worth\nliving after all.","ja":"人生、捨てた\nもんじゃないな","zh-Hans":"原来活着\n还挺不错的","zh-Hant":"原來活著\n還挺不錯的"},
    {"x":26,"y":498,"width":219,"size":22,"en":"No time to put your guard up.","ja":"ガードする暇もない","zh-Hans":"连防都来不及防","zh-Hant":"連防都來不及防"},
    {"x":464,"y":496,"width":413,"size":22,"en":"Then out of nowhere you’re getting the shit\nkicked out of you. By the time you come to,\nyou’re old and it’s time to die.","ja":"そうやっていきなりボコボコにされて、\n我に返る頃にはすっかり年を取って\nもう死ぬ時間だ","zh-Hans":"就这么猝不及防地挨了一顿又一顿打，\n等你回过神来，人已经老了，\n也该死了","zh-Hant":"就這麼莫名其妙挨了一頓又一頓揍，\n等你回過神來，人都老了，\n也該死了"},
    {"x":805,"y":630,"width":105,"size":22,"align":"middle","en":"Ah, how\ntime flies.","ja":"ああ、時が\n経つのは早い","zh-Hans":"啊，时间\n过得真快","zh-Hant":"啊，時間\n過得真快"}
  ]},
  "1186": {height:900,mask:"masks/1186.png",
    original:"예술의 본질이 재현(mimesis)이라는 관점에서 봤을 때는 원본이 돼버리면 더 이상 재현이 아니기 때문에 실체에 닿지 못하는 그 한계가 곧 예술이라고 할 수 있죠 곤충의 의태처럼 정체를 숨기려는, 세상을 향한 필사적인 거짓말과 처절한 뻔뻔함이 예술의 본질이라는 말이에요 그 숨기려는 정체가 뭐가 됐든 -당신은~",
    lines:[
    {"x":28,"y":182,"width":410,"size":23,"en":"If you take the view that the essence\nof art is representation (mimesis),","ja":"芸術の本質は再現（ミメーシス）だ\nという立場からすれば、","zh-Hans":"如果认为艺术的本质是再现（mimesis），","zh-Hant":"如果認為藝術的本質是再現（mimesis），"},
    {"x":468,"y":181,"width":406,"size":22,"en":"then once it becomes the original, it ceases\nto be a representation. You could say that\nfalling short of the real thing is itself art.","ja":"本物になったらもう再現ではないので、\n実体に届かないというその限界こそが\n芸術だと言えますよね","zh-Hans":"一旦成了原物本身，就不再是再现了。\n所以，恰恰是这种无法触及实体的局限，\n可以说就是艺术","zh-Hant":"一旦成了原物本身，就不再是再現了。\n所以，恰恰是這種無法觸及實體的侷限，\n可以說就是藝術"},
    {"x":26,"y":492,"width":412,"size":23,"en":"Like an insect in disguise, you lie to the\nworld to hide what you are. That desperate\nlie and the sheer gall it takes are the\nessence of art.","ja":"昆虫の擬態のように正体を隠すため、\n世界を相手に必死で嘘をつく。\nその嘘と痛々しいまでの厚かましさが\n芸術の本質なんです","zh-Hans":"就像昆虫的拟态，为了掩饰自己的真面目，\n拼了命地对全世界撒谎。\n这种谎言和近乎悲壮的厚颜无耻，\n就是艺术的本质","zh-Hant":"就像昆蟲的擬態，為了隱藏自己的真面目，\n拚了命地對全世界撒謊。\n這種謊言和近乎悲壯的厚顏無恥，\n就是藝術的本質"},
    {"x":467,"y":496,"width":409,"size":24,"en":"Whatever it is you’re trying to hide.","ja":"隠そうとしてる正体が何であれ","zh-Hans":"不管你想掩饰的真面目是什么","zh-Hant":"不管你想隱藏的真面目是什麼"},
    {"x":639,"y":747,"width":198,"size":31,"align":"middle","weight":700,"en":"—You are~","ja":"―あなたは〜","zh-Hans":"—你是～","zh-Hant":"—你是～"}
  ]},
  "1209": {height:900,mask:"masks/1209.png",
    original:"더 이상 거대서사로 일관성 있게 설명할 수 없는 현실세계를 재현하기 위해 파편화가 등장한 이유는 \"자연이란, 전체가 없는 부분들\" 사회가 복잡해져서라기보다, 우리가 자라면서 이 사회의 톱니에 맞추어져 홈이 패여 개인의 동력으로는 움직이지 못하게 되는 바람에 세상의 표면만을 부유하다가 죽기 때문입니다",
    lines:[
    {"x":27,"y":183,"width":410,"size":21,"en":"Why did fragmentation emerge as a way\nto depict a world that no grand narrative\ncould explain coherently anymore?","ja":"もはや大きな物語では一貫した説明が\nつかない現実世界を再現するために、\nなぜ断片化という手法が登場したのか","zh-Hans":"为了再现一个再也无法用宏大叙事\n连贯解释的现实世界，\n为什么会出现碎片化这种手法？","zh-Hant":"為了再現一個再也無法用宏大敘事\n連貫解釋的現實世界，\n為何會出現碎片化的手法？"},
    {"x":233,"y":445,"width":411,"size":25,"align":"middle","en":"“Nature is parts without a whole”","ja":"「自然とは、全体なき部分である」","zh-Hans":"“自然，就是没有整体的部分”","zh-Hant":"「自然，就是沒有整體的部分」"},
    {"x":465,"y":187,"width":409,"size":23,"en":"Less because society got more complex\nthan because growing up cuts grooves in us\nto fit its gears,","ja":"社会が複雑になったからというより、\n成長するにつれ社会の歯車に合うよう\n溝を刻まれ、","zh-Hans":"与其说是因为社会变复杂了，不如说是\n因为我们在成长中被刻出一道道凹槽，\n好咬合社会的齿轮，","zh-Hant":"與其說是社會變複雜了，不如說是\n我們在成長中被刻出一道道凹槽，\n好咬合社會的齒輪，"},
    {"x":28,"y":501,"width":408,"size":23,"en":"leaving us unable to move under\nour own power,","ja":"個人の力だけでは動けなくなったせいで、","zh-Hans":"弄得我们再也没法靠自己的力量转动，","zh-Hant":"弄得我們再也沒辦法靠自己的力量轉動，"},
    {"x":465,"y":501,"width":410,"size":23,"en":"so we drift along the surface of the world\nuntil we die.","ja":"世界の表面を漂うだけで死んでいくからです","zh-Hans":"只能在世界的表面漂浮，直到死去","zh-Hant":"只能在世界的表面漂浮，直到死去"}
  ]},
  "1218": {height:900,mask:"masks/1218.png",
    original:"스스로를 과소평가하는 사람들은 칭찬을 받으면 자신에 대한 동정이나 자비라고 여기고 받아들이지 않는다고 해요 그들에겐 타인의 동정과 자비 덕분에 살아가는 집단에 대한 혐오가 내재되어 있나보네요 사랑의 모금함 네 어쩌면 계급을 나누고 그 집단을 낮은 계급이라고 생각하는지도요 그럼 과소평가가 아니군요 전혀요",
    lines:[
    {"x":26,"y":195,"width":412,"size":23,"en":"They say people who underestimate\nthemselves can’t take a compliment.\nThey think it’s pity or charity.","ja":"自分を過小評価する人は、褒められても\n同情やお情けだと思って、素直に\n受け取れないそうです","zh-Hans":"听说低估自己的人，别人夸他，\n他也不接受，觉得那只是\n别人对他的同情或施舍","zh-Hant":"聽說低估自己的人，別人稱讚他，\n他也不接受，覺得那只是\n別人對他的同情或施捨"},
    {"x":464,"y":195,"width":411,"size":22,"en":"Deep down, they must despise people\nwho get by on other people’s pity\nand charity.","ja":"他人の同情やお情けで生きている人たちを\n心の底では嫌悪してるんでしょうね","zh-Hans":"看来他们骨子里就厌恶那些靠别人的\n同情和施舍过活的人啊","zh-Hant":"看來他們骨子裡就厭惡那些靠別人的\n同情和施捨過活的人啊"},
    {"x":746,"y":347,"width":141,"size":18,"align":"middle","en":"Give with Love","ja":"愛の募金箱","zh-Hans":"爱心募捐箱","zh-Hant":"愛心募款箱"},
    {"x":26,"y":505,"width":411,"size":23,"en":"Yes. Maybe they divide people into classes\nand see those people as lower class.","ja":"ええ。人を階級で分けて、その人たちを\n下の階級だと思ってるのかも","zh-Hans":"对，可能他们把人分成三六九等，\n觉得那些人低人一等","zh-Hant":"是啊，或許他們把人分成三六九等，\n覺得那些人低人一等"},
    {"x":877,"y":505,"width":404,"size":23,"align":"end","en":"Then they’re not underestimating themselves.","ja":"じゃあ過小評価じゃないですね","zh-Hans":"那他们可没低估自己啊","zh-Hant":"那他們可沒低估自己啊"},
    {"x":618,"y":757,"width":121,"size":23,"en":"Not a bit.","ja":"全然。","zh-Hans":"一点也没","zh-Hant":"完全沒有"}
  ]},
  "1268": {height:900,mask:"masks/1268.png",
    original:"도대체 그렇게 살고 싶어하는 이유가 뭐야! 왜 스스로를 괴롭히는 거야! 모르겠어 그냥 막... 살고 싶어 삶이 두렵지가 않아... 차라리 죽는 것보다 나을 거 같아 제발... 살아서... 아무렇게나 살아서 민폐를 끼치고... 남들에게 짐이 되고 싶어 쩝쩝 그리고... 예술가가 되고 싶어 우웩!!!",
    lines:[
    {"x":33,"y":184,"width":406,"size":24,"en":"Why the hell do you want to live so badly?!\nWhy are you doing this to yourself?!","ja":"どうしてそこまで生きたいんだよ！\nなんで自分を苦しめるんだよ！","zh-Hans":"你到底为什么就这么想活着！\n为什么要折磨自己！","zh-Hant":"你到底為什麼就這麼想活著！\n為什麼要折磨自己！"},
    {"x":464,"y":181,"width":402,"size":23,"en":"I don’t know. I just... wanna live.\nI’m not scared of life...\nIt might even be\nbetter than dying.","ja":"わかんない。ただもう…生きたいんだ。\n生きるのが怖くないんだ…\n死ぬよりは\nマシな気がして","zh-Hans":"不知道。我就是…想活着。\n我不怕活着了…\n感觉总比死了\n要好一点","zh-Hant":"不知道。我就是…想活著。\n我不怕活著了…\n總覺得比死了\n還好一點"},
    {"x":701,"y":395,"width":102,"size":24,"en":"Please...","ja":"頼むよ…","zh-Hans":"求你了…","zh-Hant":"拜託…"},
    {"x":34,"y":485,"width":404,"size":23,"en":"I wanna live... live any damn way I please,\nbe a nuisance... be a burden to others.","ja":"生きて…いい加減に生きて迷惑かけて…\n人のお荷物になりたい","zh-Hans":"我想活着…稀里糊涂地活着，给人添麻烦…\n成为别人的累赘","zh-Hant":"我想活著…隨隨便便活著，給人添麻煩…\n成為別人的負擔"},
    {"x":193,"y":709,"width":53,"size":16,"align":"middle","en":"smack","ja":"くちゃ","zh-Hans":"吧唧吧唧","zh-Hant":"吧唧吧唧"},
    {"x":464,"y":487,"width":308,"size":23,"en":"And... I wanna be an artist.","ja":"それで…芸術家になりたい","zh-Hans":"还有…我想当艺术家","zh-Hant":"還有…我想當藝術家"},
    {"x":868,"y":518,"width":146,"size":39,"align":"end","weight":700,"en":"BLERGH!!!","ja":"オエッ!!!","zh-Hans":"呕噗!!!","zh-Hant":"嘔噗!!!"}
  ]},
  "1287": {height:900,mask:"masks/1287.png",
    original:"타인은 놀랄 만큼 당신에게 관심 없다 근데 관심 존나 많아서 악플로 사람 죽임 근데 또 약자들한텐 관심 없어서 말려죽임 안내문 금일 예정된 장애인단체의 불법시위(휠체어 승하차)로 인하여 이용시민의 안전과 시설물 보호를 위하여 엘리베이터 운행을 일시 중지합니다. 많은 양해를 부탁드립니다. 서울교통공사 혜화역장 납작한 인간 입체적으로 빻은",
    lines:[
    {"x":30,"y":141,"width":838,"size":30,"en":"You’d be surprised how little other people care about you.","ja":"他人は驚くほどあなたに関心がない","zh-Hans":"别人对你有多不感兴趣，你根本想不到","zh-Hant":"別人對你有多不感興趣，你根本想不到"},
    {"x":35,"y":185,"width":402,"size":23,"en":"Except they care so fucking much they\nhound people to death in the comments.","ja":"でもクソほど関心があって、\n誹謗中傷で人を殺す","zh-Hans":"可又他妈关心得要死，\n靠恶评把人逼死","zh-Hant":"可是又他媽的關心得要命，\n用惡意留言把人逼死"},
    {"x":465,"y":185,"width":400,"size":23,"en":"But they care so little for the vulnerable\nthey leave them to wither and die.","ja":"でも弱者には無関心で、\n見殺しにする","zh-Hans":"可对弱势群体又漠不关心，\n活活把人耗死","zh-Hant":"可對弱勢族群又漠不關心，\n活活把人耗死"},
    {"x":670,"y":238,"width":162,"size":22,"align":"middle","en":"NOTICE","ja":"お知らせ","zh-Hans":"通知","zh-Hant":"公告"},
    {"x":662,"y":272,"width":344,"size":18,"align":"middle","angle":-3,"en":"Due to today’s scheduled illegal protest by\na disability rights group (boarding and exiting\nin wheelchairs), elevator service is temporarily\nsuspended for passenger safety and to protect\nstation facilities. Thank you for understanding.","ja":"本日予定されている障害者団体の\n違法デモ（車椅子での乗降）に伴い、\nお客様の安全確保と施設保護のため、\nエレベーターの運転を一時休止いたします。\n何卒ご理解のほどお願い申し上げます。","zh-Hans":"因残障人士团体今日计划进行非法示威\n（乘轮椅上下车），为确保乘客安全，\n保护车站设施，现暂停电梯运行。\n敬请谅解。","zh-Hant":"因身障團體今日預定進行非法示威\n（以輪椅上下車），為維護旅客安全\n及保護站內設施，電梯暫停運轉。\n敬請見諒。"},
    {"x":594,"y":421,"width":241,"size":16,"angle":-4,"en":"Seoul Metro · Hyehwa Stationmaster","ja":"ソウル交通公社　恵化駅長","zh-Hans":"首尔交通公社　惠化站站长","zh-Hant":"首爾交通公社　惠化站站長"},
    {"x":36,"y":491,"width":392,"size":26,"en":"A two-dimensional person","ja":"薄っぺらい人間","zh-Hans":"扁平的人","zh-Hant":"扁平的人"},
    {"x":461,"y":490,"width":261,"size":25,"en":"Fucked up in 3D.","ja":"立体的にクズ","zh-Hans":"立体地烂透了","zh-Hant":"立體地爛透了"}
  ]},
  "1299": {height:900,mask:"masks/1299.png",
    original:"뭐냐면 예술이라는 것은 인간 내면의 쌍끌이 어선이다 황폐화된 현대 사회에 대한 책임은 인간 내면을 고갈시키는 예술의 남획 때문인 것 케켁.,, 예술가에게,, 의미없는 경험이란,, 없,,다,.,.고,,., ㅋ 모조리,,., 소재로,,.,. 케케케케,...,.,, 예술가를 보호하는 동안 우리는 속으로 조금씩 죽어갑니다",
    lines:[
    {"x":34,"y":185,"width":404,"size":23,"en":"See, art is a pair of boats dragging a\ntrawl net through the human soul.","ja":"つまり芸術とは、人間の内面をさらう\n二艘引きの底引き網漁船だ","zh-Hans":"说白了，艺术就是在人类内心世界\n合拉一张网的两艘拖网渔船","zh-Hant":"說穿了，藝術就是在人類內心世界\n合拉一張網的兩艘拖網漁船"},
    {"x":464,"y":186,"width":404,"size":23,"en":"Who laid waste to modern society?","ja":"現代社会を荒廃させたのは","zh-Hans":"现代社会变得如此荒芜，责任在谁？","zh-Hant":"現代社會變得如此荒蕪，責任在誰？"},
    {"x":33,"y":491,"width":405,"size":22,"en":"Art. It’s fished our inner lives to the point\nof depletion.","ja":"人間の内面を枯渇させるほどの\n芸術による乱獲なのだ","zh-Hans":"在艺术。它滥捕滥捞，\n把人的内心都捞空了","zh-Hant":"在藝術。它濫捕濫撈，\n把人的內心都撈空了"},
    {"x":33,"y":571,"width":201,"size":20,"en":"Kheh,, for an artist,,\nno experience is,,\nmean,,ing,,less... heh","ja":"ケケッ、、芸術家に、、\n無意味な経験など、、\nな、、い、、のさ、、クッ","zh-Hans":"嘿嘿，，对艺术家来说，，\n没有哪段经历，，\n是，，没意义的，，嘿","zh-Hant":"嘿嘿，，對藝術家來說，，\n沒有哪段經歷，，\n是，，沒意義的，，嘿"},
    {"x":124,"y":711,"width":99,"size":21,"en":"All of it,,,","ja":"何もかも、、","zh-Hans":"全都，，，","zh-Hant":"全都，，，"},
    {"x":124,"y":742,"width":252,"size":21,"en":"material,,, kekekeke,,,","ja":"ネタに、、ケケケケ、、、","zh-Hans":"当素材，，，嘿嘿嘿嘿，，，","zh-Hant":"當素材，，，嘿嘿嘿嘿，，，"},
    {"x":465,"y":492,"width":403,"size":23,"en":"While we protect artists, we’re slowly\ndying inside.","ja":"芸術家を保護している間に、私たちは\n内側から少しずつ死んでいきます","zh-Hans":"在我们保护艺术家的同时，\n我们的内心正一点点死去","zh-Hant":"在我們保護藝術家的同時，\n我們的內心正一點一點死去"}
  ]},
  "1339": {height:900,mask:"masks/1339.png",
    original:"기독교는 원죄라는 개념을 통해서 인간 내면 깊숙한 곳에 무기력을 심어왔다 아담과 이브 무단투기 인간은 악이 산불처럼 번지는 숲의 나무. 죄로 타오르는 것 외에는 아무것도 할 수 없음 그래서 가능한 게 뭔지 몰라 그냥 소모만 끝없는 불가능 반복되는 좌절만 있는",
    lines:[
    {"x":34,"y":181,"width":403,"size":22,"en":"Through the idea of original sin, Christianity\nhas planted a sense of helplessness deep\ninside us.","ja":"キリスト教は原罪という概念を通じて\n人間の心の奥深くに無力感を\n植えつけてきた","zh-Hans":"基督教通过原罪这个概念，\n把无力感种进了人类的内心深处","zh-Hant":"基督教透過原罪這個概念，\n把無力感種進了人類的內心深處"},
    {"x":223,"y":435,"width":310,"size":17,"align":"middle","en":"Adam and Eve, littering","ja":"アダムとイヴのポイ捨て","zh-Hans":"亚当和夏娃乱扔烟头","zh-Hant":"亞當和夏娃亂丟菸蒂"},
    {"x":463,"y":181,"width":405,"size":22,"en":"We’re trees in a forest where evil spreads\nlike wildfire. All we can do is burn\nwith sin.","ja":"人間は悪が山火事のように広がる森の木。\n罪に燃え上がることしか\nできない","zh-Hans":"人是林子里的树，恶像山火一样蔓延。\n除了在罪中燃烧，\n什么也做不了","zh-Hant":"人是森林裡的樹，惡像野火一樣蔓延。\n除了在罪中燃燒，\n什麼也做不了"},
    {"x":33,"y":485,"width":407,"size":23,"en":"So we have no idea what’s possible.\nWe just burn ourselves out.","ja":"だから何ができるかわからない。\nただ消耗するだけ","zh-Hans":"所以不知道什么是可能的，\n只是一味地消耗","zh-Hant":"所以不知道什麼是可能的，\n只是不斷地消耗"},
    {"x":462,"y":485,"width":405,"size":22,"en":"Nothing but endless impossibility and\none defeat after another","ja":"果てしない不可能と繰り返す挫折だけがある","zh-Hans":"只有无尽的不可能和一次次的挫败","zh-Hant":"只有無盡的不可能和一次次的挫敗"}
  ]},
  "1353": {height:900,mask:"masks/1353.png",
    original:"만약 우리 뇌, 우리 신체가 사실 극단적 전체주의 집단이라는 것이 밝혀지고 자살해~ 자살~ 세포자살 X 세포학살 O 이 사회의 문제가 바로 실존하는 우리 몸 자체에 있다는 사실이 드러난다면 우리는 거대한 폭력으로 유지되는 이 몸 체제를 전복하고 민주주의로 재구성할 수 있을까?",
    lines:[
    {"x":34,"y":182,"width":403,"size":21,"en":"Suppose our brains, our very bodies,\nturned out to be totalitarian regimes\nof the most extreme kind,","ja":"もしも脳が、私たちの身体が、実は極端な\n全体主義の集団だと判明し、","zh-Hans":"假如有一天发现，我们的大脑，\n我们的身体，其实是极端的极权主义集体，","zh-Hant":"假如有一天發現，我們的大腦，\n我們的身體，其實是極端的極權主義集體，"},
    {"x":316,"y":374,"width":69,"size":16,"align":"middle","en":"Kill yourself~\nGo on~","ja":"自殺しろ〜\n自殺〜","zh-Hans":"自杀呀～\n自杀～","zh-Hant":"自殺呀～\n自殺～"},
    {"x":435,"y":440,"width":398,"size":23,"align":"end","en":"Cell suicide ✕   Cell massacre ○","ja":"細胞の自殺×　細胞の虐殺○","zh-Hans":"细胞自杀×　细胞屠杀○","zh-Hant":"細胞自殺×　細胞屠殺○"},
    {"x":464,"y":186,"width":405,"size":22,"en":"and society’s problems were found to lie\nin the very bodies we inhabit.","ja":"この社会の問題がまさに今ここにある\n私たちの身体そのものにあるとわかったら","zh-Hans":"而这个社会的问题，恰恰就出在我们\n实实在在的身体本身，","zh-Hant":"而這個社會的問題，恰恰就出在我們\n實實在在的身體本身，"},
    {"x":34,"y":491,"width":403,"size":23,"en":"Could we overthrow this bodily regime,\nheld together by immense violence,\nand rebuild it as a democracy?","ja":"すさまじい暴力で維持されるこの身体の\n体制を覆し、民主主義のもとで再構築する\nことができるだろうか？","zh-Hans":"我们能推翻这个靠巨大暴力维持的\n身体体制，再把它重建为民主体制吗？","zh-Hant":"我們能推翻這個靠龐大暴力維持的\n身體體制，再把它重建成民主體制嗎？"}
  ]},
  "1364": {height:900,mask:"masks/1364.png",
    original:"어느 미래 와우 뻐킹 애니멀페이스 동물농장 조지오웰 ... ... 동물을 의인화하거나, 인간을 동물모습으로 묘사한 콘텐츠 등, 동물을 인간 임의로 해석하고 재창조한 모든 콘텐츠들이 전부 인류의 언피씨하고 개빻았던 흑역사로서 폐기됨",
    lines:[
    {"x":34,"y":188,"width":251,"size":29,"en":"Sometime in the future","ja":"いつかの未来","zh-Hans":"未来的某一天","zh-Hant":"未來的某一天"},
    {"x":330,"y":210,"width":104,"size":22,"en":"Wow.\nFucking\nanimalface.","ja":"うわっ\nクソみたいな\nアニマル\nフェイス","zh-Hans":"哇，操。\n居然扮\n动物脸。","zh-Hant":"哇，幹。\n居然扮\n動物臉。"},
    {"x":603,"y":250,"width":79,"size":13,"angle":-29,"en":"Animal Farm\nGeorge Orwell","ja":"動物農場\nジョージ・\nオーウェル","zh-Hans":"动物农场\n乔治·奥威尔","zh-Hant":"動物農莊\n喬治・歐威爾"},
    {"x":465,"y":488,"width":402,"size":22,"en":"Anything that gave animals human traits,\nportrayed humans as animals, or otherwise\nreimagined animals however humans saw fit\nwas scrapped, consigned to the dustbin of\nhumanity’s deeply un-PC, fucked-up past.","ja":"動物を擬人化したり、人間を動物の姿で\n描いたり、人間が勝手に動物を解釈し\n作り替えたコンテンツはすべて、人類の\nポリコレ無視でクソほど終わってた頃の\n黒歴史として廃棄された","zh-Hans":"把动物拟人化，把人画成动物……\n凡是人类按自己的意思解读、重塑动物的\n作品，统统被当作人类政治不正确、\n烂得要死的黑历史，全部销毁","zh-Hant":"把動物擬人化，把人畫成動物……\n凡是人類擅自詮釋、重新塑造動物的作品，\n通通被當成人類政治不正確、\n爛到家的黑歷史，全部銷毀"}
  ]},
  "1367": {height:900,mask:"masks/1367.png",
    original:"또 하나 나를 산만하게 만드는 점은 내가 주위에 거미처럼 천천히 둘러놓은 공간이 이제야 서서히 젖어드는 안정감이 힘없이 흐드득 뜯겨나갈 때 새삼 깨닫는 연약함 내가 지금껏 기대서 쉬던 난간에 기대지 마시오라고 써져있는 거를 사실 알고 있는 거 기대지 마시오 기대…",
    lines:[
    {"x":33,"y":182,"width":406,"size":24,"en":"Another thing that keeps distracting me","ja":"もう一つ、僕の気を散らすのは","zh-Hans":"还有一件让我分心的事","zh-Hant":"還有一件讓我分心的事"},
    {"x":463,"y":182,"width":404,"size":23,"en":"is this space I’ve slowly spun around me\nlike a spider,","ja":"クモみたいに、ゆっくりと自分の周りに\n張り巡らせた空間が","zh-Hans":"就是我像蜘蛛一样，一点一点\n在周围织出来的空间，","zh-Hant":"就是我像蜘蛛一樣，慢慢在自己周圍\n織出來的空間，"},
    {"x":33,"y":481,"width":406,"size":21,"en":"the sense of safety just starting to sink in.\nIt all comes apart with the faintest tug,\nreminding me how fragile it all is.","ja":"やっと少しずつ染みてきた安心感が、\nあっけなくプツプツと剥がれていく時、\n改めて思い知る、その脆さ","zh-Hans":"那份好不容易才慢慢渗进心里的安全感，\n噗噗几下就被扯掉。每到这时候\n才又发现，这一切有多脆弱","zh-Hant":"那份好不容易才慢慢滲進心裡的安全感，\n啪啦幾下就被扯掉。每到這時候\n才又發現，這一切有多脆弱"},
    {"x":463,"y":482,"width":405,"size":22,"en":"The fact that all along I’ve known the railing\nI’ve been leaning on to rest says\n“DO NOT LEAN.”","ja":"ずっと寄りかかって休んできた手すりに\n「寄りかかるな」と書いてあるのを、実は\n知っていること","zh-Hans":"其实我一直都知道，我靠着歇脚的栏杆上\n写着“请勿倚靠”","zh-Hant":"其實我一直都知道，我靠著休息的欄杆上\n寫著「請勿倚靠」"},
    {"x":515,"y":617,"width":90,"size":15,"angle":41,"en":"DO NOT LEAN","ja":"寄りかかるな","zh-Hans":"请勿倚靠","zh-Hant":"請勿倚靠"},
    {"x":660,"y":733,"width":32,"size":12,"angle":23,"en":"DO…","ja":"寄り…","zh-Hans":"请勿…","zh-Hant":"請勿…"}
  ]},
  "1401": {height:900,mask:"masks/1401.png",
    original:"세상을 감싸던 신화(Myth)가 사라지고 별빛이 그 길을 환히 밝혀주던 시대는 얼마나 행복했던가? 홀로 세상에 내팽개쳐진 인간들이 우울증과 자살에 시달린다 근데 그 말이 좀 그럴듯하게 들리려면 애초에 신화가 없던 바퀴벌레들도 자살을 해야 맞죠 (사실 인간은 바퀴벌레의 조력자살을 위해 진화되었다)",
    lines:[
    {"x":35,"y":185,"width":402,"size":23,"en":"The myths that once wrapped the world\nin their embrace are gone.","ja":"世界を包んでいた神話（Myth）が消え、","zh-Hans":"曾经包裹着世界的神话（Myth）消失后，","zh-Hant":"曾經包覆世界的神話（Myth）消失後，"},
    {"x":339,"y":218,"width":99,"size":16,"en":"How happy\nwere the days\nwhen starlight\nlit the way?","ja":"星の光が道を\n照らした頃は\nどれほど幸せ\nだったか？","zh-Hans":"星光照亮\n前路的时代\n是何等幸福\n啊？","zh-Hant":"星光照亮\n前路的時代\n是何等幸福\n啊？"},
    {"x":464,"y":186,"width":405,"size":23,"en":"Humans, cast all alone into the world,\nare plagued by depression and suicide.","ja":"世界に独り放り出された人間たちは\nうつ病と自殺に苦しんでいる","zh-Hans":"被孤零零抛到世上的人类\n饱受抑郁症和自杀的困扰","zh-Hant":"被孤零零拋到世上的人類\n深受憂鬱症和自殺所苦"},
    {"x":35,"y":488,"width":402,"size":22,"en":"But for that to make any sense, roaches,\nwho never had myths to begin with,\nwould have to kill themselves too.","ja":"でもその話がちょっとでも成り立つには、\nもともと神話なんてなかったゴキブリも\n自殺しなきゃおかしいですよね","zh-Hans":"可这话要想有点道理，从来就没有过\n神话的蟑螂也该自杀才对吧","zh-Hant":"可是這話要說得通，從來就沒有過\n神話的蟑螂也該自殺才對吧"},
    {"x":465,"y":494,"width":403,"size":24,"en":"(In fact, humans evolved to provide\nassisted suicide for cockroaches.)","ja":"（実は人間はゴキブリの自殺を幇助する\nために進化した）","zh-Hans":"（其实人类是为了协助蟑螂自杀\n才进化出来的）","zh-Hant":"（其實人類是為了協助蟑螂自殺\n才演化出來的）"}
  ]},
  "1428": {height:675,mask:"masks/1428.png",
    original:"네 컷 정신건강 #얼룩말에게 위궤양이 생기지 않는 이유 헤헤 사자한테 안 잡혔다 풀 뜯어 먹어야징 스트레스 상황이 종료된 얼룩말 저기요 혹시 종평등에 대해 들어보셨나요? <위궤양 발생> 사실 지어낸 말입니다 ㅋㅋ 그런 건 없어용~ <위 뚫림>",
    lines:[
    {"x":271,"y":42,"width":300,"size":32,"align":"middle","weight":800,"en":"Mental Health\nin Four Panels","ja":"４コマでわかる\n心の健康","zh-Hans":"四格漫画\n心理健康","zh-Hant":"四格漫畫\n心理健康"},
    {"x":769,"y":43,"width":329,"size":27,"align":"end","weight":700,"en":"#Why Zebras Don’t\nGet Ulcers","ja":"＃シマウマが胃潰瘍に\nならない理由","zh-Hans":"＃斑马为什么\n不会得胃溃疡","zh-Hant":"＃斑馬為什麼\n不會得胃潰瘍"},
    {"x":371,"y":119,"width":131,"size":19,"align":"middle","en":"Hehe, the lion\ndidn’t get me!","ja":"へへっ ライオンに\n捕まらなかった","zh-Hans":"嘿嘿，狮子\n没抓到我","zh-Hant":"嘿嘿，獅子\n沒抓到我"},
    {"x":403,"y":205,"width":74,"size":16,"align":"middle","en":"Gonna eat\nsome grass~","ja":"草でも\n食べよっと","zh-Hans":"吃草草去","zh-Hant":"吃草草去"},
    {"x":348,"y":306,"width":169,"size":19,"align":"middle","weight":700,"en":"The zebra’s stressful\nordeal is over.","ja":"ストレス状況を\n脱したシマウマ","zh-Hans":"斑马已经脱离\n应激情境","zh-Hant":"斑馬已脫離\n壓力情境"},
    {"x":461,"y":113,"width":367,"size":21,"en":"Excuse me, have you heard of equality\nbetween species?","ja":"あの、種の平等って聞いたこと\nあります？","zh-Hans":"打扰一下，您听说过物种平等吗？","zh-Hant":"不好意思，您聽過物種平等嗎？"},
    {"x":630,"y":345,"width":277,"size":26,"align":"middle","weight":700,"en":"〈Ulcer develops〉","ja":"〈胃潰瘍発生〉","zh-Hans":"〈出现胃溃疡〉","zh-Hant":"〈出現胃潰瘍〉"},
    {"x":68,"y":391,"width":259,"size":21,"en":"I made that up, lol.\nNo such thing~","ja":"今作った言葉です（笑）\nそんなのないで〜す","zh-Hans":"其实是我编的哈哈\n才没那回事呢～","zh-Hant":"其實是我瞎掰的哈哈\n才沒這種事咧～"},
    {"x":835,"y":663,"width":329,"size":26,"align":"end","weight":700,"en":"〈Stomach perforated〉","ja":"〈胃に穴が開く〉","zh-Hans":"〈胃穿孔〉","zh-Hant":"〈胃穿孔〉"}
  ]},
  "1441": {height:900,mask:"masks/1441.png",
    original:"야! 너 마지막으로 스스로에게 칭찬해준 적이 언제야! 잘 기억이 안 나ㅠ 긍정적인 말로 나와의 대화를 나누는 것만으로도 자기 긍정감과 존중감이 높아지고, 어떠한 상황에서도 무너지지 않는 단단함과 살아가는 힘을 얻게 된다고! 그래 오늘부터 스스로를 칭찬해야지! 자동화설비기능사 합격입니다. 국가기술자격증 대한민국",
    lines:[
    {"x":34,"y":178,"width":260,"size":23,"en":"Hey! When was the last\ntime you gave yourself\na compliment?!","ja":"なあ！ 最後に自分を\n褒めてやったのって\nいつだよ！","zh-Hans":"喂！你上次夸自己\n是什么时候！","zh-Hant":"欸！你上次稱讚自己\n是什麼時候！"},
    {"x":335,"y":178,"width":104,"size":21,"en":"I can’t\nremember\nT_T","ja":"覚えて\nないよぉ","zh-Hans":"记不清了\nT_T","zh-Hant":"想不起來\nT_T"},
    {"x":464,"y":180,"width":405,"size":23,"en":"Just talking to yourself in a positive way\ncan raise your self-esteem and self-worth,\ngive you the strength to keep going and\nmake you unshakable, no matter what\nlife throws at you!","ja":"自分に前向きな言葉をかけるだけでも\n自己肯定感と自尊心が高まって、\nどんな状況でも折れない強さと\n生きていく力が身につくんだぞ！","zh-Hans":"光是用积极的话语和自己对话，\n就能提高自我认同感和自尊心，\n让你有力量活下去，\n不管遇到什么都打不垮！","zh-Hant":"光是用正面的話跟自己對話，\n就能提升自我認同和自尊，\n讓你有力量活下去，\n不管遇到什麼都打不倒！"},
    {"x":35,"y":484,"width":401,"size":23,"en":"Right! Starting today, I’ll praise myself!","ja":"よし、今日から自分を褒めてやるぞ！","zh-Hans":"好！从今天起我要夸自己！","zh-Hant":"好！從今天起我要稱讚自己！"},
    {"x":464,"y":480,"width":404,"size":21,"en":"You’ve passed the Automation Equipment\nTechnician exam.","ja":"自動化設備技能士、合格です。","zh-Hans":"自动化设备技能士考试，您通过了。","zh-Hant":"自動化設備技術士考試，您合格了。"},
    {"x":550,"y":614,"width":83,"size":11,"angle":-16,"en":"National Skills\nCertificate","ja":"国家技術資格証","zh-Hans":"国家技术资格证","zh-Hant":"國家技術資格證"},
    {"x":589,"y":704,"width":61,"size":10,"angle":-16,"en":"Republic of Korea","ja":"大韓民国","zh-Hans":"大韩民国","zh-Hant":"大韓民國"}
  ]},
  "1257": {height:900,mask:"masks/1257.png",
    original:"해탈의 경지에 도달하지 못한 사람은 그 깨달음, 경지 또는 구원된 상태에 도달할 때까지 계속하여 이 세상으로 재탄생한다. 마치 태어나 태어나! 죽어 죽어! 죽어! 다시, 태어나 태어나!! 동작봐라 목소리 그것밖에 안 나옵니깟! ㅠ아닙니다! 얼차려",
    transcript:{"en":"Those who have yet to attain liberation are reborn into this world again and again until they reach that state of enlightenment or salvation. Just like Be born Be born! Die Die! Die! Again, be born Be born!! Look alive! Is that as loud as you GET! T_T No, sir! punishment drills.","ja":"解脱に至らぬ者は、その悟りの境地、あるいは救われた状態に至るまで、何度でもこの世に生まれ変わる。まるで 生まれろ 生まれろ！ 死ね 死ね！ 死ね！ もう一度、生まれろ 生まれろ!! なんだその動き！声はそれしか出ないのかッ！ (泣) 違います！ 懲罰訓練","zh-Hans":"尚未解脱的人，会一遍遍地重生于这个世界，直到达到觉悟的境界或获得救赎。就像 出生 出生！ 死 死！ 死！ 再来，出生 出生!! 看看这动作！你们的声音就这么小吗！ T_T 报告，不是！ 罚操","zh-Hant":"尚未解脫的人，會一次又一次重生於這個世上，直到達到覺悟的境界或獲得救贖。就像 出生 出生！ 死 死！ 死！ 再來，出生 出生!! 看看這動作！你們的聲音就這麼小嗎！ T_T 報告，不是！ 罰操"},
    lines:[
    {"x":34,"y":183,"width":403,"size":21,"en":"Those who have yet to attain liberation are\nreborn into this world again and again until\nthey reach that state of enlightenment or\nsalvation. Just like","ja":"解脱に至らぬ者は、その悟りの境地、\nあるいは救われた状態に至るまで、\n何度でもこの世に生まれ変わる。\nまるで","zh-Hans":"尚未解脱的人，会一遍遍地\n重生于这个世界，直到达到\n觉悟的境界或获得救赎。\n就像","zh-Hant":"尚未解脫的人，會一次又一次\n重生於這個世上，直到達到\n覺悟的境界或獲得救贖。\n就像"},
    {"x":194,"y":332,"width":84,"size":22,"align":"middle","en":"Be born","ja":"生まれろ","zh-Hans":"出生","zh-Hant":"出生"},
    {"x":157,"y":431,"width":105,"size":24,"align":"middle","en":"Be born!","ja":"生まれろ！","zh-Hans":"出生！","zh-Hant":"出生！"},
    {"x":526,"y":194,"width":65,"size":25,"align":"middle","en":"Die","ja":"死ね","zh-Hans":"死","zh-Hant":"死"},
    {"x":669,"y":219,"width":83,"size":26,"align":"middle","en":"Die!","ja":"死ね！","zh-Hans":"死！","zh-Hant":"死！"},
    {"x":595,"y":421,"width":83,"size":26,"align":"middle","en":"Die!","ja":"死ね！","zh-Hans":"死！","zh-Hant":"死！"},
    {"x":373,"y":503,"width":74,"size":21,"align":"middle","en":"Again,\nbe born","ja":"もう一度、\n生まれろ","zh-Hans":"再来，\n出生","zh-Hant":"再來，\n出生"},
    {"x":231,"y":692,"width":114,"size":25,"align":"middle","en":"Be born!!","ja":"生まれろ!!","zh-Hans":"出生!!","zh-Hant":"出生!!"},
    {"x":463,"y":488,"width":180,"size":25,"en":"Look alive!\nIs that as loud","ja":"なんだその動き！\n声はそれしか","zh-Hans":"看看这动作！\n你们的声音","zh-Hant":"看看這動作！\n你們的聲音"},
    {"x":463,"y":556,"width":87,"size":25,"en":"as you","ja":"出ないの","zh-Hans":"就这么小","zh-Hant":"就這麼小"},
    {"x":550,"y":553,"width":52,"size":24,"stroke":"none","en":"GET!","ja":"かッ！","zh-Hans":"吗！","zh-Hant":"嗎！"},
    {"x":555,"y":562,"width":63,"size":31,"weight":700,"en":"GET!","ja":"かッ！","zh-Hans":"吗！","zh-Hant":"嗎！"},
    {"x":482,"y":708,"width":155,"size":23,"en":"T_T No, sir!","ja":"(泣) 違います！","zh-Hans":"T_T 报告，不是！","zh-Hant":"T_T 報告，不是！"},
    {"x":870,"y":741,"width":218,"size":23,"align":"end","en":"punishment drills.","ja":"懲罰訓練","zh-Hans":"罚操","zh-Hant":"罰操"}
  ]},
  "0006": {height:724.375,mask:"masks/0006.png",
    original:"오글거린다는 건 무슨 말일까 남의 소중한 감정을 오글거린다는 말로 폄하하지 맛!! 남들 다 거쳐간 걸 뒤늦게 경험하면서 뭐지 이 감정...? 난 아픈 것일까...? 아니, 혹시 난 특별한 것...? 동네방네 자기 기분이 어떤지 떠들고 다닐 때 보통 오글거린다고 합니다 내 특별한 감정 좀 보고 감탄해주세요 씨발새끼들아",
    lines:[
    {"x":438,"y":82,"width":402,"size":27,"align":"end","en":"What does “cringe” mean?","ja":"「イタい」ってどういうこと？","zh-Hans":"什么叫“尬”？","zh-Hant":"什麼叫「尷尬」？"},
    {"x":234,"y":273,"width":204,"size":23,"en":"Don’t call someone’s\nprecious feelings\n“cringe”!!","ja":"人の大切な気持ちを\nイタいの一言で\n片づけるなよ！！","zh-Hans":"别用一个“尬”字\n来贬低别人珍贵的\n感情啊！！","zh-Hant":"別用「尷尬」兩個字\n貶低別人珍貴的\n感情啊！！"},
    {"x":464,"y":79,"width":411,"size":24,"en":"When you finally feel something everyone\nelse went through ages ago…","ja":"みんながとっくに通った道を今さら通って","zh-Hans":"当你终于体验到别人早就经历过的事，","zh-Hant":"當你終於體驗到別人早就經歷過的事，"},
    {"x":23,"y":389,"width":415,"size":25,"en":"What is this feeling…? Am I hurting…?\nNo, wait. Could I be… special…?","ja":"何だろう、この気持ち…？ 苦しいのかな…？\nいや、もしかして僕って特別…？","zh-Hans":"这是什么感觉…？我是在痛苦吗…？\n不，难道我很特别…？","zh-Hant":"這是什麼感覺…？我在痛苦嗎…？\n不，難道我很特別…？"},
    {"x":876,"y":389,"width":410,"size":24,"align":"end","en":"…and tell the world how you feel,\nwe usually call that “cringe.”","ja":"自分が今どんな気分かをそこら中に\n言いふらすことを、普通イタいと言います","zh-Hans":"还到处嚷嚷自己是什么感受，\n这一般就叫“尬”。","zh-Hant":"還到處嚷嚷自己是什麼感受，\n這通常就叫「尷尬」。"},
    {"x":878,"y":464,"width":184,"size":22,"align":"end","en":"Please marvel at\nmy special feelings,\nyou fuckers.","ja":"僕の特別な感情に\n感心してくださいよ\nクソ野郎ども","zh-Hans":"请各位欣赏一下\n我这特别的感情，\n你们这帮傻逼","zh-Hant":"請各位讚嘆一下\n我這特別的感情，\n你們這群混蛋"}
  ]},
  "0045": {height:958.125,mask:"masks/0045.png",precompose:true,
    original:"고통 없이 죽었을까요? 원래 죽음엔 고통이 없소 고통이 아닌 달콤함이지 독약이나 상처로 생긴 고통은 삶의 잔여물인 거요 아 죄송합니다 제가 지금 당신의 그 좆 같은 인생철학에 대해 물었었나요? 뒤질 때 아팠겠냐고 안 아팠겠냐고 이 씨발로마 아 존나 빡치네 이런 새끼들 왜케 죽이고 싶지 삶의 잔여물 존나 남겨벌라 씨발",
    lines:[
    {"x":26,"y":52,"width":405,"size":25,"en":"Do you think it was painless?","ja":"苦しまずに死ねたんでしょうか？","zh-Hans":"死的时候没受苦吧？","zh-Hant":"死的時候沒受苦吧？"},
    {"x":465,"y":51,"width":405,"size":23,"en":"Death itself is quite painless.\nSweet, in fact.","ja":"死そのものに苦痛はないよ。\n苦痛どころか甘美なものだ","zh-Hans":"死亡本身并无痛苦。\n非但不痛苦，反而甘甜","zh-Hant":"死亡本身並無痛苦。\n非但不痛苦，反而甘甜"},
    {"x":26,"y":364,"width":409,"size":24,"en":"The pain of poison or injury\nis merely the residue of life.","ja":"毒や傷による苦痛は生の\n残りかすにすぎんのだよ","zh-Hans":"毒药或伤口带来的痛苦，\n不过是生命的残渣罢了","zh-Hant":"毒藥或傷口帶來的痛苦，\n不過是生命的殘渣罷了"},
    {"x":26,"y":668,"width":409,"size":23,"en":"Oh, I’m sorry. Did I ask for your\nbullshit philosophy of life?\nDid it fucking hurt to die or not,\nasshole?","ja":"あ、すみません。今あんたのクソみたいな\n人生哲学の話、聞きましたっけ？\nくたばる時痛かったかどうか\n聞いてんだよクソ野郎","zh-Hans":"啊，不好意思。我刚才问的是你那套\n狗屁人生哲学吗？我他妈问你，\n咽气的时候到底疼不疼，\n傻逼","zh-Hant":"啊，不好意思。我剛才問的是你那套\n狗屁人生哲學嗎？我他媽是問你\n嚥氣的時候到底痛不痛，\n幹你娘"},
    {"x":465,"y":668,"width":411,"size":23,"en":"Fuck, why do I always wanna kill\npricks like this? I’ll leave him a\nshitload of fucking residue.","ja":"あー腹立つ。こういう奴見るとなんで\nぶっ殺したくなるんだろうな。生の\n残りかす山ほど残してやろうかクソが","zh-Hans":"妈的气死我了，怎么一见这种傻逼\n就想弄死他呢。老子非给他留下\n一大堆生命的残渣不可，操","zh-Hant":"幹，氣死我了。怎麼一看到這種白痴\n就想弄死他啊。老子給他留一大堆\n生命的殘渣好了，幹"}
  ]},
  "0057": {height:966.25,mask:"masks/0057.png",
    original:"그래 자살이 해결방안의 하나가 될 수 있다는 점은 나도 인정해 하지만 아마 유일한 해결책은 아닐거야 같이 한번 찾아보자 로또당첨.. 초능력.. 살인.. 하하... 그럴듯하네 쫌 더 현실적인 방안은 없을까? 나를 돌봐야 할 도덕적 의무 때문에 떠날 수 없는 주변 사람들 정신피폐하게 만들어서 병들게 하기... 처절하게",
    lines:[
    {"x":24,"y":52,"width":414,"size":23,"en":"Okay, I’ll admit suicide could be one\nsolution. But it’s probably not the only\none. Let’s look for another one together.","ja":"うん、自殺も解決策の一つだってことは\n僕も認めるよ。でも、それしかないって\nわけじゃないと思う。一緒に探してみよう","zh-Hans":"好吧，我承认自杀也算一种解决办法。\n但这应该不是唯一的办法，\n我们一起想想别的吧","zh-Hant":"好吧，我承認自殺也算一種解決辦法。\n但這應該不是唯一的辦法，\n我們一起想想別的吧"},
    {"x":876,"y":57,"width":405,"size":24,"align":"end","en":"Win the lottery… Get superpowers… Murder…","ja":"宝くじに当たる… 超能力… 殺人…","zh-Hans":"中彩票… 超能力… 杀人…","zh-Hant":"中樂透… 超能力… 殺人…"},
    {"x":25,"y":363,"width":411,"size":24,"en":"Haha… Sure. Anything a little more\nrealistic?","ja":"はは… なるほどね。もうちょっと現実的な\n方法はないかな？","zh-Hans":"哈哈… 有道理。有没有稍微现实一点的\n办法？","zh-Hant":"哈哈… 有道理。有沒有稍微實際一點的\n辦法？"},
    {"x":874,"y":364,"width":406,"size":23,"align":"end","en":"Mentally exhaust the people who can’t leave\nbecause they feel morally obliged to care for me\nuntil I make them sick…","ja":"僕の面倒を見るのが道義的な義務だと思って\n離れられない周りの人たちの心をすり減らして\n病気にする…","zh-Hans":"身边的人觉得照顾我是道义上的责任，\n没法离开我，那就把他们的精神耗垮，\n折磨到生病…","zh-Hant":"身邊的人覺得照顧我是道義上的責任，\n沒辦法離開我，那就把他們的精神耗垮，\n折磨到生病…"},
    {"x":466,"y":677,"width":405,"size":25,"en":"Severely.","ja":"それはもう、悲惨なほどに","zh-Hans":"病得很惨很惨","zh-Hant":"病得很慘很慘"}
  ]},
  "0117": {height:969.375,mask:"masks/0117.png",
    original:"친구따위 필요없어 씨발!! 인생은 혼자 사는 거야 평생 고독에서 도망칠 수 없어!! 힘들지? 다 알아... 많이 외로웠을거야 혼자서 꿋꿋이 버티느라고 지쳐있는 게 느껴져... 와락 왈칵 흑흑 사실 너무 힘들었어 ㅠㅠ 나의 이 의도적인 우울과 냉소는 상처를 가리기 위한 가면이었나봐 ㅠ 우엥~ 알아. 그래서 존나 좆밥 같았어",
    lines:[
    {"x":27,"y":64,"width":407,"size":28,"en":"Fuck friends!! You’re on your own\nin this life! You’ll never escape\nthe loneliness!!","ja":"友達なんかいらねえよクソが！！\n人生は一人で生きるもんだ\n一生孤独からは逃げられないんだ！！","zh-Hans":"老子才他妈不需要朋友！！\n人生就是一个人过的\n这辈子都逃不掉孤独！！","zh-Hant":"老子才他媽不需要朋友！！\n人生就是一個人過的\n這輩子都逃不掉孤獨！！"},
    {"x":464,"y":62,"width":411,"size":27,"en":"It’s hard, huh? I know… You must’ve\nbeen so lonely. I can tell how tired\nyou are of being strong all alone…","ja":"つらいよね。わかるよ… 寂しかったよね\nずっと一人で踏ん張ってきて、もう\nくたくたなの、伝わってくるよ…","zh-Hans":"很辛苦吧？我都懂… 一定很孤单吧\n我能感觉到，你一个人硬撑到现在，\n已经累坏了…","zh-Hant":"很辛苦吧？我都懂… 一定很孤單吧\n我感覺得到，你一個人硬撐到現在，\n已經累壞了…"},
    {"x":231,"y":398,"width":71,"size":22,"align":"middle","en":"HUG","ja":"ぎゅっ","zh-Hans":"抱紧","zh-Hant":"抱緊"},
    {"x":725,"y":382,"width":78,"size":22,"align":"middle","en":"GUSH","ja":"ぶわっ","zh-Hans":"哗","zh-Hant":"嘩"},
    {"x":26,"y":675,"width":411,"size":24,"en":"*sob* It’s been so hard ㅠㅠ I guess\nall that gloom and cynicism I put on\nwas just a mask to hide how much\nI hurt ㅠ Waaaah","ja":"ぐすっ 本当はすごくつらかったんだ ㅠㅠ\nわざと暗くして何でも冷めた目で見てたのは\n傷ついた自分を隠すための仮面だったのかも\nㅠ うえ〜ん","zh-Hans":"呜呜，其实我真的好辛苦 ㅠㅠ\n我故意装得那么忧郁、那么愤世嫉俗，\n大概只是戴了张面具，好遮住自己的伤吧\nㅠ 呜哇～","zh-Hant":"嗚嗚，其實我真的好辛苦 ㅠㅠ\n我故意裝得那麼憂鬱、那麼憤世嫉俗，\n大概只是戴了張面具，好遮住自己的傷吧\nㅠ 嗚哇～"},
    {"x":465,"y":678,"width":411,"size":25,"en":"I know. That’s why you looked so fucking pathetic.","ja":"知ってる。だからクッソ雑魚っぽかった","zh-Hans":"知道啊。所以你看着才他妈那么窝囊","zh-Hant":"我知道啊。所以你看起來才他媽那麼廢"}
  ]},
  "0384": {height:900,mask:"masks/0384.png",
    original:"이세계(異世界) 생물 도감 *기부악마* 사회구조개혁을 통해 다뤄야 할 문제를 개개인의 양심에 떠맡기는 행정기법인 기부 문화에 적극 가담함으로써 순간적이고 휘발성 강한 자아충족감에 사회발전의 기회를 팔아넘기는 세력 현상의 본질을 돈으로 덮어 시민의 눈을 가리는 역할을 하는, 후기자본주의 사회의 가장 충직한 부역자들이다",
    lines:[
    {"x":25,"y":190,"width":415,"size":32,"en":"A Field Guide to Otherworldly Creatures","ja":"異世界生物図鑑","zh-Hans":"异世界生物图鉴","zh-Hant":"異世界生物圖鑑"},
    {"x":469,"y":206,"width":315,"size":39,"weight":700,"en":"*Charity Demons*","ja":"＊寄付の悪魔＊","zh-Hans":"＊捐款恶魔＊","zh-Hant":"＊捐款惡魔＊"},
    {"x":465,"y":273,"width":409,"size":22,"en":"Eager proponents of charity, a government\ntechnique for foisting problems that call for\nstructural reform onto individual consciences.\nThey sell out society’s chance at progress\nfor a brief, rapidly evaporating sense of\npersonal fulfillment.","ja":"社会構造の改革で解決すべき問題を個人の\n良心に丸投げする行政手法、それが寄付文化。\nこれに積極的に加担し、たちまち消え失せる\n一瞬の自己満足と引き換えに、社会が前進する\n機会を売り渡す勢力。","zh-Hans":"捐款文化是一种行政手段，它把本该通过\n社会结构改革来解决的问题推给个人良心。\n这群恶魔积极参与其中，为了换取\n转瞬即逝的自我满足，不惜出卖\n社会进步的机会。","zh-Hant":"捐款文化是一種行政手段，把本該透過\n社會結構改革來解決的問題推給個人良心。\n這群惡魔積極參與其中，為了換取\n轉瞬即逝的自我滿足，不惜出賣\n社會進步的機會。"},
    {"x":463,"y":495,"width":410,"size":24,"en":"They bury the truth under money, blinding\nthe public to what’s really going on.\nLate capitalism has no more loyal\ncollaborators.","ja":"物事の本質を金で覆い、市民の目を\nくらませる役目を担う、後期資本主義社会の\n最も忠実な協力者たちである。","zh-Hans":"他们用金钱掩盖现象的本质，蒙蔽民众的\n双眼，是晚期资本主义社会\n最忠实的帮凶。","zh-Hant":"他們用金錢掩蓋現象的本質，蒙蔽民眾的\n雙眼，是晚期資本主義社會\n最忠實的幫凶。"}
  ]},
  "0424": {height:900,mask:"masks/0424.png",
    original:"다시 말하자면 내면이란 개체들을 방호복처럼 두르고 세계를 마주하는 인류라는 하나의 거대한 흐름. 그 흐름의 일부로서의 나를 말하는 것이고 진짜 나는 피상에 머물 뿐 세계와 내면(인류) 사이에서 갈리고 너덜너덜해져 없어지는 것입니다 드득 드득 흔히 말하는 내면의 갈등이란 결국 전체를 위한 개인의 희생을 유도하는 과정에 불과했던 것이죠",
    lines:[
    {"x":26,"y":176,"width":245,"size":24,"en":"To put it another way,\nwhat we call the inner self","ja":"言い換えれば、内面とは","zh-Hans":"换句话说，所谓的内在","zh-Hant":"換句話說，所謂的內在"},
    {"x":464,"y":174,"width":410,"size":23,"en":"is the part of me that belongs to a vast\ncurrent called humanity, which faces\nthe world clad in a protective suit\nof individuals.","ja":"個々人を防護服のようにまとって\n世界と向き合う、人類という巨大な流れ。\nその流れの一部としての私のことであり","zh-Hans":"就是那个身为洪流一部分的我。\n这股名为人类的洪流，\n把一个个个体当作防护服穿在身上，\n面对世界","zh-Hant":"就是那個身為洪流一部分的我。\n這股名為人類的洪流，\n把一個個個體當成防護衣穿在身上，\n面對世界"},
    {"x":27,"y":484,"width":408,"size":23,"en":"The real me is only skin-deep. The world\nand my inner self (humanity) grind me\nbetween them until I’m torn to shreds and gone.","ja":"本当の私は表面にしか存在せず、\n世界と内面（人類）の間ですり潰され、\nぼろぼろになって消えていくのです","zh-Hans":"真正的我只停留在表面，\n夹在世界和内在（人类）之间，\n被磨得破破烂烂，直至消失","zh-Hant":"真正的我只停留在表面，\n夾在世界和內在（人類）之間，\n被磨得破破爛爛，直到消失"},
    {"x":259,"y":666,"width":115,"size":20,"angle":21,"en":"GRRND GRRND","ja":"ギリ ギリ","zh-Hans":"嘎吱 嘎吱","zh-Hant":"嘎吱 嘎吱"},
    {"x":464,"y":484,"width":410,"size":23,"en":"So what we call inner conflict is really\njust the process of getting individuals\nto sacrifice themselves for the whole.","ja":"いわゆる内面の葛藤とは、結局のところ\n全体のために個人が自らを犠牲にするよう\n仕向ける過程にすぎなかったのです","zh-Hans":"所以，所谓的内心冲突，\n归根结底不过是引导个体\n为整体牺牲自己的过程","zh-Hant":"所以，所謂的內心衝突，\n說到底不過是引導個人\n為全體犧牲自己的過程"}
  ]},
  "0425": {height:900,mask:"masks/0425.png",
    original:"괜찮아문학을 싸구려라고 욕할 게 아니라 그들이 현 사회체제의 안정을 위해 쏟고 있는 노고를 치하하는 게 맞지 않나요? 괜찮아, 괜찮아 만약 지금 이대로도 괜찮다고 말해주는 사람이 있었다면 동학농민혁명이 일어났을까요? 와 정말 위로가 되네요 혁명은 다음 세대로 넘기겠습니다 만약 작가님 감사합니다!!! 위로가 됐어요",
    lines:[
    {"x":23,"y":174,"width":415,"size":24,"en":"Why call “It’s Okay” literature cheap trash?\nShouldn’t we applaud these writers for\nall the work they do to keep the current\nsocial order stable?","ja":"「大丈夫」文学を安っぽいとけなすより、\n今の社会体制の安定のために尽くしている\n彼らの労をねぎらうべきでは\nありませんか？","zh-Hans":"与其骂“没关系”文学廉价，\n我们难道不该表扬这些作者\n为了维持现有社会体制的稳定\n所付出的辛劳吗？","zh-Hant":"與其罵「沒關係」文學廉價，\n我們難道不該表揚這些作者\n為了維持現有社會體制的穩定\n所付出的辛勞嗎？"},
    {"x":136,"y":345,"width":187,"size":42,"angle":-9,"en":"It’s okay,\nit’s okay","ja":"大丈夫、\n大丈夫","zh-Hans":"没关系，\n没关系","zh-Hant":"沒關係，\n沒關係"},
    {"x":465,"y":174,"width":409,"size":24,"en":"Would the Donghak Peasant Revolution\nhave happened if someone had told them\nit was okay to leave things as they were?","ja":"もし今のままでも大丈夫だと言ってくれる人が\nいたら、東学農民革命は起きたでしょうか？","zh-Hans":"要是当年有人告诉他们，维持现状也\n没关系，还会有东学农民革命吗？","zh-Hant":"要是當年有人告訴他們，維持現狀也\n沒關係，還會有東學農民革命嗎？"},
    {"x":664,"y":369,"width":211,"size":20,"en":"Wow, that’s such a comfort.\nI’ll leave the revolution\nto the next generation.","ja":"いやあ、救われました。\n革命は次の世代に\nお任せします","zh-Hans":"哇，真是太治愈了。\n革命就交给\n下一代吧","zh-Hant":"哇，真是太療癒了。\n革命就交給\n下一代吧"},
    {"x":25,"y":486,"width":250,"size":26,"en":"What if","ja":"もし","zh-Hans":"如果","zh-Hant":"如果"},
    {"x":465,"y":507,"width":157,"size":41,"weight":700,"en":"THANK YOU\nFOR YOUR\nBOOK!!!","ja":"先生、\nありがとう\nございます!!!","zh-Hans":"谢谢\n作者\n大大！！！","zh-Hant":"謝謝\n作者\n大大！！！"},
    {"x":465,"y":663,"width":176,"size":22,"en":"It was such a comfort.","ja":"救われました","zh-Hans":"我被治愈了","zh-Hant":"我被療癒了"}
  ]},
  "0472": {height:674.79452,mask:"masks/0472.png",
    original:"'자살'을 거꾸로 읽으면 \"살자\" 殺自",
    lines:[
    {"x":26,"y":69,"width":402,"size":33,"en":"Read the Korean for suicide","ja":"韓国語で自殺は","zh-Hans":"韩语里的“自杀”","zh-Hant":"韓文的「自殺」"},
    {"x":28,"y":143,"width":199,"size":71,"weight":700,"en":"자살","ja":"자살","zh-Hans":"자살","zh-Hant":"자살"},
    {"x":430,"y":150,"width":210,"size":29,"align":"end","en":"backwards…","ja":"逆から読むと","zh-Hans":"倒过来念就是","zh-Hant":"倒過來唸就是"},
    {"x":465,"y":419,"width":230,"size":71,"weight":700,"en":"“살자”","ja":"「살자」","zh-Hans":"“살자”","zh-Hant":"「살자」"},
    {"x":466,"y":459,"width":212,"size":34,"weight":700,"en":"LET’S LIVE","ja":"生きよう","zh-Hans":"活下去吧","zh-Hant":"活下去吧"},
    {"x":465,"y":503,"width":186,"size":39,"fill":"#b7b7b7","en":"殺自","ja":"殺自","zh-Hans":"殺自","zh-Hant":"殺自"},
    {"x":466,"y":535,"width":180,"size":26,"fill":"#b7b7b7","en":"KILL SELF","ja":"自らを殺す","zh-Hans":"杀死自己","zh-Hant":"殺死自己"}
  ]},
  "0479": {height:900,mask:"masks/0479.png",
    original:"도대체 왜 사람들은 남들이 자살을 못 하게 막는 거죠? 자살자는 조금씩 침식당해서 깎여나가는 사회의 가장자리 같은 거기 때문에 죽고 싶은 사람이 다 죽어버리면 다음 차례는 자기가 될까봐 무서워서 그런 거 아닐까? 으 씨발 역겨운 새끼들 자살하지 마세요!! 자살하지 마세요!! 생명은 소중합니다!! 딸랑 딸랑",
    lines:[
    {"x":26,"y":188,"width":405,"size":25,"en":"Why do people even try to stop\nother people from killing themselves?","ja":"なんでみんな他人の自殺を\n止めるんですか？","zh-Hans":"人们到底为什么要阻止别人自杀呢？","zh-Hant":"大家到底為什麼要阻止別人自殺呢？"},
    {"x":464,"y":188,"width":411,"size":25,"en":"People who kill themselves are like\nthe outer edge of society, slowly\nbeing worn away. Maybe people are\nscared that if everyone who wants\nto die dies, they’ll be next.","ja":"自殺する人たちって、少しずつ侵食されて\n削れていく社会の端っこみたいなもんで、\n死にたい人がみんな死んじゃったら\n次は自分の番になるんじゃないかって\n怖いんじゃないかな？","zh-Hans":"自杀的人就像社会的边缘，\n一点点被侵蚀、被削掉。\n要是想死的人都死光了，\n他们大概是怕下一个\n就轮到自己了吧？","zh-Hant":"自殺的人就像社會的邊緣，\n一點一點被侵蝕、被削掉。\n要是想死的人全死光了，\n他們大概是怕下一個\n就輪到自己了吧？"},
    {"x":26,"y":499,"width":408,"size":25,"en":"Ugh. Disgusting fuckers.","ja":"うわ、クッソ反吐が出るなそいつら","zh-Hans":"呕，这帮傻逼真他妈恶心","zh-Hant":"噁，這群混蛋真他媽噁心"},
    {"x":464,"y":500,"width":245,"size":24,"en":"Please don’t kill yourself!!\nPlease don’t kill yourself!!","ja":"自殺しないでください！！\n自殺しないでください！！","zh-Hans":"请不要自杀！！\n请不要自杀！！","zh-Hant":"請不要自殺！！\n請不要自殺！！"},
    {"x":732,"y":500,"width":143,"size":24,"en":"Life is\nprecious!!","ja":"命は\n大切です！！","zh-Hans":"生命是\n宝贵的！！","zh-Hant":"生命是\n寶貴的！！"},
    {"x":877,"y":626,"width":123,"size":21,"align":"end","en":"DING DING","ja":"チリン チリン","zh-Hans":"叮铃 叮铃","zh-Hant":"叮鈴 叮鈴"}
  ]},
  "0529": {height:900,mask:"masks/0529.png",
    original:"\"장담하건데, 분명 기회는 올거야. 하지만 적어도 그 기회를 잡으려면 준비가 되어 있어야 한다네.\" 교수님의 그때 그 말씀이 지금껏 저를 붙잡아주었습니다. 덕분에 중간에 포기하지 않고 기회를 기다릴 수 있었어요 허허... 그저 학생들에게 낙담하지 말라고 항상 하는 이야기였을 뿐이라네 씨발 난 진짜 기다리고 있었다고!!!",
    lines:[
    {"x":30,"y":180,"width":402,"size":28,"en":"“Mark my words, your chance will come.\nBut if you want to seize it,\nyou’ll have to be ready.”","ja":"「必ずチャンスは来る。私が保証するよ。\nただ、それをつかむには、せめて\n準備だけはしておかないとね」","zh-Hans":"“我敢保证，机会一定会来的。\n但要抓住那个机会，\n你至少得先做好准备。”","zh-Hant":"「我敢保證，機會一定會來的。\n但要把握那個機會，\n你至少得先做好準備。」"},
    {"x":467,"y":181,"width":405,"size":27,"en":"Professor, what you told me that day\nhas kept me going all this time.\nIt’s thanks to you I never gave up\nwaiting for my chance.","ja":"先生、あの時のお言葉がずっと\n僕の支えでした。おかげで\n途中で諦めずにチャンスを\n待ち続けられました","zh-Hans":"教授，您当年那番话\n一直支撑着我走到今天。\n多亏了您，我才能一直等着\n那个机会，没在半路放弃","zh-Hant":"教授，您當年那番話\n一直支撐著我走到今天。\n多虧了您，我才能一直等著\n那個機會，沒在半路放棄"},
    {"x":30,"y":489,"width":402,"size":26,"en":"Heh heh… I just say that to all my\nstudents to keep their spirits up.","ja":"ほっほっ… 学生が気を落とさんように\nいつもみんなに言ってるだけだよ","zh-Hans":"呵呵… 那只是我怕学生们灰心，\n总挂在嘴边的一句话罢了","zh-Hant":"呵呵… 那只是我怕學生們灰心，\n常掛在嘴邊的一句話罷了"},
    {"x":467,"y":493,"width":402,"size":34,"weight":700,"en":"I WAS ACTUALLY\nFUCKING WAITING!!!","ja":"こっちはマジで待ってたんだぞ\nクソが！！！","zh-Hans":"老子他妈的\n真在等啊！！！","zh-Hant":"幹，老子真的\n在等耶！！！"}
  ]},
  "0562": {height:900,mask:"masks/0562.png",
    original:"머릿속에서 희미하게 부유하던 생각 누가 명확하게 표현해놓은 것을 발견했을 때의 희열 그건 바로 고유성이 파괴되면서 느끼는 고통이 피학성을 만나 쾌감으로 전환된 것입니다 의존과 종속을 통해 고독과 불안으로부터 도망치려 하는 노예본능이 여전히 우리의 삶을 지배하는 것이죠 오늘도 내면은 포착되지 않기 위해 덜덜 떨고 있습니다",
    lines:[
    {"x":28,"y":186,"width":407,"size":25,"en":"That rush when you find someone’s put\ninto words, perfectly, a thought that’s\nbeen floating hazily around your head.","ja":"頭の中をぼんやり漂っていた考えを\n誰かがはっきりと言葉にしているのを\n見つけたときのあの喜び","zh-Hans":"当你发现有人把你脑海里\n隐隐约约飘着的念头说得清清楚楚，\n那一瞬间的狂喜","zh-Hant":"當你發現有人把你腦海裡\n隱隱約約飄著的念頭說得清清楚楚，\n那一瞬間的狂喜"},
    {"x":466,"y":183,"width":410,"size":24,"en":"That’s the pain of having your uniqueness\ndestroyed, turned into pleasure by\nyour masochistic streak.","ja":"あれは自分の独自性を破壊された痛みが\n被虐性と出会い、快感に変わったもの\nなのです","zh-Hans":"那是你的独特性遭到摧毁时的痛苦，\n碰上了你的受虐倾向，\n转化成了快感","zh-Hant":"那是你的獨特性遭到摧毀時的痛苦，\n碰上了你的受虐傾向，\n轉化成了快感"},
    {"x":27,"y":496,"width":410,"size":25,"en":"The slave instinct still rules our lives.\nWe seek dependence and submission\nto escape loneliness and anxiety.","ja":"依存と従属によって孤独と不安から\n逃れようとする奴隷の本能が、今もなお\n私たちの人生を支配しているのです","zh-Hans":"想靠依赖和服从来逃避孤独与不安，\n这种奴隶本能至今仍支配着\n我们的生活","zh-Hant":"想靠依賴與服從來逃避孤獨和不安，\n這種奴隸本能至今仍支配著\n我們的生活"},
    {"x":464,"y":494,"width":410,"size":25,"en":"Today, once again, the inner self trembles,\ntrying not to be caught.","ja":"今日も内面は捕まるまいと\nぶるぶる震えています","zh-Hans":"今天，内心依旧为了不被捕获\n而瑟瑟发抖","zh-Hant":"今天，內心依舊為了不被捕捉\n而瑟瑟發抖"}
  ]},
  "0702": {height:900,mask:"masks/0702.png",
    original:"죽고 싶어... 인생에 무슨 의미가 있겠어 죽고 싶으면 죽어야지... 나는 널 존중하니까 니가 어떤 선택을 해도 받아들일거야. 그리고 나도 자주 죽고 싶어서 너에게 차마 죽지 말란 말은 못 하겠다ㅎ.. 삶이란 덧 없는 것... 죽고 싶어... 시발 안돼!! 죽지 마ㅠㅠ 죽지 마 시발 차라리 날 죽여!!!!",
    lines:[
    {"x":26,"y":178,"width":402,"size":26,"en":"I wanna die…","ja":"死にたい…","zh-Hans":"好想死…","zh-Hant":"好想死…"},
    {"x":464,"y":176,"width":411,"size":24,"en":"What’s the point of living, anyway?\nIf you wanna die, you might as well…\nI respect you. Whatever you choose,\nI’ll accept it. Besides, I wanna die\npretty often myself, so I can hardly\ntell you not to, heh…","ja":"人生に何の意味があるってんだろうな。\n死にたいなら死ぬしかないよな…\nお前のこと尊重してるから、どんな選択を\nしても受け入れるよ。俺もよく死にたく\nなるし、お前に死ぬななんて\nとても言えないよ、はは…","zh-Hans":"人生能有什么意义呢，想死就死吧…\n我尊重你，无论你做什么选择，\n我都会接受的。再说我自己也\n常常想死，实在没法开口\n叫你别死啊，呵…","zh-Hant":"人生能有什麼意義呢，想死就死吧…\n我尊重你，無論你做什麼選擇，\n我都會接受的。再說我自己也\n常常想死，實在說不出口\n叫你別死啊，呵…"},
    {"x":464,"y":382,"width":230,"size":24,"en":"Life is so fleeting…","ja":"命とは儚いもの…","zh-Hans":"人生无常啊…","zh-Hant":"人生無常啊…"},
    {"x":436,"y":489,"width":223,"size":26,"align":"end","en":"I wanna die…","ja":"死にたい…","zh-Hans":"好想死…","zh-Hant":"好想死…"},
    {"x":469,"y":485,"width":406,"size":24,"en":"FUCK, NO!! Don’t die ㅠㅠ Don’t die!\nFuck, kill me instead!!!!","ja":"クソッ、ダメだ！！ 死ぬなよ ㅠㅠ 死ぬな！\nちくしょう、いっそ俺を殺せ！！！！","zh-Hans":"操，不行！！别死啊 ㅠㅠ 别死啊！\n妈的，还不如杀了我！！！！","zh-Hant":"幹，不行！！別死啊 ㅠㅠ 別死啊！\n幹，乾脆殺了我好了！！！！"}
  ]},
  "1068": {height:900,mask:"masks/1068.png",
    original:"회피애착유형인 애들은 무조건 걸러 개들은 툭하면 전에 만났던 사람들을 머릿속에서 이상화해 그리워하면서 현실 관계에서 도피한대 아니야 그렇지 않아 그렇다면 반대로 회피애착유형과 만났던 사람들은 그들의 맘속에 오랫동안 애틋하고 이상적인 사람으로 남게 된다는 거잖아 헉 정말 그렇네 그렇담 여기 회피애착유형 100명이요~! 좌르륵",
    lines:[
    {"x":26,"y":184,"width":409,"size":24,"en":"Never date an avoidant. I hear they’re\nalways putting their exes on a pedestal\nand pining for them to escape the\nrelationship they’re actually in.","ja":"回避型の奴は絶対やめとけ。何かあると\nすぐ昔の恋人を頭の中で美化して、\n懐かしんでは今の相手との関係から\n逃げるんだって","zh-Hans":"谈恋爱千万别找回避型依恋的人。\n听说他们动不动就在脑子里美化前任，\n靠着怀念前任来逃避\n眼前的感情","zh-Hant":"談戀愛千萬別找逃避型依附的人。\n聽說他們動不動就在腦中美化前任，\n靠著懷念前任來逃避\n眼前的感情"},
    {"x":463,"y":184,"width":413,"size":24,"en":"No, no. Look at it the other way.\nIf you date an avoidant, you’ll live on\nin their heart for years as the perfect\none who got away.","ja":"いや違うよ。逆に言えば、回避型と\n付き合った人は、いつまでも相手の\n心の中に、愛しくて理想的な人として\n残るってことじゃん","zh-Hans":"不对啊，反过来想，跟回避型谈过恋爱，\n不就能在对方心里当很久很久的\n白月光了吗","zh-Hant":"不對啊，反過來想，跟逃避型交往過，\n不就能在對方心裡當很久很久的\n白月光了嗎"},
    {"x":877,"y":444,"width":227,"size":24,"align":"end","en":"Oh shit, you’re right.","ja":"はっ 確かに","zh-Hans":"啊，还真是","zh-Hant":"啊，真的耶"},
    {"x":26,"y":497,"width":405,"size":27,"en":"In that case, I’ll take\na hundred avoidants, please~!","ja":"じゃあこっちに回避型の人\n100人お願いしま〜す！","zh-Hans":"那这边来一百个回避型的～！","zh-Hant":"那這邊來一百個逃避型的～！"},
    {"x":778,"y":546,"width":106,"size":23,"align":"middle","en":"FWRRRP","ja":"ずら〜っ","zh-Hans":"唰啦啦","zh-Hant":"唰啦啦"}
  ]},
  "1097": {height:900,mask:"masks/1097.png",
    original:"일할 때 기모후드집업 기모깔깔이 잠바 입고 후드 두 번 쓰고 장갑 두 개 끼고 잠바주머니 터진 거 테이프로 대충 붙여놓고 추워서 턱에 힘주느라 관자놀이까지 아프고 발시려서 밤에 잘 때 발가락 뒤꿈치 간지럽고 엄지발가락 멍든 것처럼 아프고 아침 조회시간에 단체로 인사할 때 땡큐 외쳐야 되고 이상한 구호 선창후창",
    lines:[
    {"x":27,"y":169,"width":409,"size":22,"en":"At work I wear a fleece-lined zip-up hoodie,\na lined quilted jacket and a coat, both hoods\nup, two pairs of gloves on,","ja":"仕事中は裏起毛のパーカーに裏起毛のキルティング\nジャケットにジャンパー、フードを二重に\nかぶって手袋も二枚重ねで","zh-Hans":"上班穿加绒拉链卫衣、加绒棉服，\n外面再套件夹克，两层帽子都戴上，\n手套也戴两副，","zh-Hant":"上班穿刷毛連帽外套、刷毛鋪棉外套，\n外面再套件夾克，兩層帽子都戴上，\n手套也戴兩雙，"},
    {"x":464,"y":169,"width":412,"size":22,"en":"the torn pocket on my coat patched up with\ntape, clenching my jaw so hard from the cold\neven my temples hurt,","ja":"破れたポケットを適当にテープでふさいで、\n寒くて歯を食いしばってるからこめかみまで\n痛くて","zh-Hans":"外套口袋破了，随便拿胶带粘上，\n冷得咬紧牙关，咬到太阳穴都疼，","zh-Hant":"外套口袋破了，隨便拿膠帶黏起來，\n冷得咬緊牙關，咬到太陽穴都痛，"},
    {"x":28,"y":478,"width":406,"size":21,"en":"my feet get so cold my toes and heels itch at night\nin bed and my big toe aches like it’s bruised,","ja":"足が冷え切って夜寝る時につま先とかかとがかゆくて、\n足の親指は打ち身みたいに痛くて","zh-Hans":"脚冻得晚上睡觉时脚趾脚跟都发痒，\n大脚趾疼得像是撞青了，","zh-Hant":"腳冷到晚上睡覺時腳趾和腳跟都發癢，\n大腳趾痛得像瘀青一樣，"},
    {"x":464,"y":481,"width":408,"size":22,"en":"and we all have to yell “THANK YOU!” at roll call\nevery morning and repeat weird slogans back","ja":"朝礼でみんなで挨拶する時「サンキュー！」って\n叫ばなきゃいけなくて、変なスローガンの復唱","zh-Hans":"早会上还得一起喊“THANK YOU！”打招呼，\n再跟着领喊的人复诵些奇怪的口号","zh-Hant":"早會還得一起喊「THANK YOU！」打招呼，\n再跟著領喊的人複誦一些奇怪的口號"}
  ]},
  "1118": {height:900,mask:"masks/1118.png",
    original:"이렇게 주기적으로 똥물을 퍼내는 행동이 나를 이만큼이라도 건강하게 해주는 걸까 아니면 이 행위가 똥물을 더 빨리 차오르게 하는 것일까 혐규1·2 (문의DM)",
    lines:[
    {"x":27,"y":188,"width":409,"size":25,"en":"Is bailing out all this liquid shit every\nso often what keeps me even this sane?","ja":"こうやって定期的にクソまみれの汚水を\nかき出すことで、かろうじてこの程度の\n健康を保てているんだろうか","zh-Hans":"我这样定期把粪水舀出去，\n是不是才勉强维持住了\n这点儿身心健康","zh-Hant":"我這樣定期把糞水舀出去，\n是不是才勉強維持住了\n這麼一點身心健康"},
    {"x":464,"y":188,"width":410,"size":25,"en":"Or does bailing it out just make it\nfill up with shit even faster?","ja":"それとも、かき出すからこそ\nもっと早くクソが溜まるのか","zh-Hans":"还是说，越往外舀，\n粪水反而涨得越快呢","zh-Hant":"還是說，越往外舀，\n糞水反而漲得越快呢"},
    {"x":648,"y":532,"width":315,"size":27,"align":"middle","en":"Hyeomgyu Vols. 1 & 2","ja":"ヒョムギュ 1・2巻","zh-Hans":"Hyeomgyu 第1、2卷","zh-Hant":"Hyeomgyu 第1、2集"},
    {"x":878,"y":758,"width":211,"size":21,"align":"end","en":"(DM for details)","ja":"（お問い合わせはDMで）","zh-Hans":"（详情请私信）","zh-Hant":"（詳情請私訊）"}
  ]},
  "1164": {height:900,mask:"masks/1164.png",
    original:"Liquid Modernity란, 인간을 제약하던 옛 가치들에 내성을 가진 세대가 등장하여 이제 무슨 새로운 가치로도 약해지지 않는 교차내성까지 획득한 인간은 치이이이이이익ㅡ 치이이이이이익ㅡ 어떤 원리도 장시간 형태를 유지하지 못하고 흐물거리게 만들어버린다는 뜻입니다 즉, \"인간이 풀려났다.\"라는 말입니다",
    lines:[
    {"x":27,"y":183,"width":409,"size":23,"en":"Liquid modernity means a generation\nhas emerged with a resistance to the old\nvalues that kept us in check.","ja":"「液状化する近代」とは、人間を縛ってきた\n古い価値観に耐性を持つ世代が\n現れたことで","zh-Hans":"所谓“液态现代性”，是说新一代人\n对过去束缚人类的旧观念\n产生了抗性","zh-Hant":"所謂「液態現代性」，是指新一代人\n對過去束縛人類的舊價值觀\n產生了抗性"},
    {"x":465,"y":183,"width":409,"size":23,"en":"We’ve even developed cross-resistance.\nNo new values can weaken us now.","ja":"今やどんな新しい価値観にも屈しない\n交差耐性まで獲得した人間が","zh-Hans":"如今人类甚至有了交叉抗性，\n再怎么换新观念也削弱不了我们","zh-Hant":"如今人類甚至有了交叉抗性，\n再怎麼換新觀念也削弱不了我們"},
    {"x":475,"y":299,"width":148,"size":21,"angle":28,"en":"PSSSSSSHT—","ja":"シューーーッ","zh-Hans":"呲————","zh-Hant":"嘶————"},
    {"x":785,"y":384,"width":111,"size":20,"angle":-37,"en":"PSSSSSHT—","ja":"シューーッ","zh-Hans":"呲———","zh-Hant":"嘶———"},
    {"x":26,"y":494,"width":406,"size":24,"en":"We reduce every principle to mush\nbefore it can hold its shape for long.","ja":"どんな原理も長くは形を保てないほど\nぐにゃぐにゃにしてしまう、という意味です","zh-Hans":"任何原则到了人类手上都维持不了多久，\n很快就会化成一摊烂泥","zh-Hant":"任何原則到了人類手上都維持不了多久，\n很快就會化成一攤爛泥"},
    {"x":465,"y":498,"width":409,"size":25,"weight":700,"en":"In short, “Humans are on the loose.”","ja":"つまり「人間が野に放たれた」のです","zh-Hans":"也就是说，“人类被放出来了。”","zh-Hant":"也就是說，「人類被放出來了。」"}
  ]},
  "1178": {height:900,mask:"masks/1178.png",
    original:"아무리 가까워져도 벽이 느껴질 때는 상대방 등 뒤의 벽을 보는 거라고 생각하세요 아 넌 이게 전부였구나 너무 희미한 자아라서 그런 거구나 아니야!!! 쿠헉 우웩! 봑- 후두둑 잘하네",
    lines:[
    {"x":24,"y":181,"width":414,"size":24,"en":"If you still feel a wall no matter how close\nyou get, just think of it as the wall\nbehind the other person.","ja":"どんなに近づいても壁を感じるときは、\n相手の背後の壁が見えているのだと\n思いましょう","zh-Hans":"无论走得多近都觉得隔着一堵墙时，\n你就当自己看到的是\n对方身后的墙吧","zh-Hant":"無論靠得多近都覺得隔著一道牆時，\n就當你看到的是\n對方身後的牆吧"},
    {"x":463,"y":183,"width":242,"size":23,"en":"Oh, so that’s all there is to you.\nYour sense of self is just\nthat faint.","ja":"あ、これで全部なんだ。\n自我が薄すぎて\n透けてたんだね","zh-Hans":"啊，原来这就是你的全部了。\n是因为你的自我\n太淡薄了啊","zh-Hant":"啊，原來這就是你的全部了。\n是因為你的自我\n太淡薄了啊"},
    {"x":476,"y":504,"width":133,"size":30,"weight":700,"en":"IT’S NOT!!!","ja":"違う！！！","zh-Hans":"才不是！！！","zh-Hant":"才不是！！！"},
    {"x":733,"y":520,"width":55,"size":21,"angle":25,"en":"OOF","ja":"ぐはっ","zh-Hans":"呃啊","zh-Hant":"呃啊"},
    {"x":791,"y":528,"width":65,"size":20,"en":"BLECH!","ja":"オエッ！","zh-Hans":"呕！","zh-Hant":"嘔！"},
    {"x":747,"y":655,"width":76,"size":25,"weight":700,"en":"WHAM","ja":"バキッ","zh-Hans":"砰—","zh-Hant":"砰—"},
    {"x":748,"y":714,"width":96,"size":19,"angle":12,"en":"PATTER","ja":"バラバラ","zh-Hans":"啪嗒嗒","zh-Hant":"啪嗒嗒"},
    {"x":501,"y":611,"width":73,"size":20,"align":"middle","en":"Nice job.","ja":"やるね","zh-Hans":"挺行啊","zh-Hant":"挺行嘛"}
  ]},
  "1188": {height:900,mask:"masks/1188.png",
    original:"슬프지만, 생명이란 늘 자신보다 약자를 잡아먹고 경쟁자를 제거함으로써 살아가는 것이 섭리다 이것을 깨달은 인류(집단지성)는 생각했지. 좋아 그것이 이 자연의 섭리(circle of life)라면... 이따위 섭리 파.괴.해주지!!!!! 그리고는 단숨에 기후변화 티핑포인트를 뛰어넘었어 황!! 다시 쓰는 자연의 섭리 1화 -끝-",
    lines:[
    {"x":26,"y":179,"width":410,"size":24,"en":"Sad but true. To survive, every living\nthing eats those weaker than itself and\neliminates its rivals. That’s nature’s law.","ja":"悲しいけど、生き物は自分より弱い者を食べ、\n競争相手を排除して生きていく。\nそれが自然の摂理だ","zh-Hans":"很悲哀，但生物总是靠吞食弱者、\n消灭竞争对手活下去的。\n这就是自然法则","zh-Hant":"很悲哀，但生物總是靠吞食弱者、\n消滅競爭對手活下去的。\n這就是自然法則"},
    {"x":464,"y":178,"width":409,"size":24,"en":"Realizing this, humanity (the hive mind)\nhad a thought.","ja":"これに気づいた人類（集合知）は考えた。","zh-Hans":"意识到这一点的人类（集体智慧）心想。","zh-Hant":"意識到這一點的人類（集體智慧）心想。"},
    {"x":701,"y":232,"width":174,"size":23,"en":"Fine. If that’s\nnature’s law,\nthe circle of life…","ja":"よし、それが\n自然の摂理\n（命の循環）\nだってんなら…","zh-Hans":"好，既然这就是\n自然法则\n（生命循环）\n的话…","zh-Hant":"好，既然這就是\n自然法則\n（生命循環）\n的話…"},
    {"x":25,"y":484,"width":404,"size":23,"en":"That law of yours? I’ll","ja":"そんな摂理、","zh-Hans":"这种破法则，看我","zh-Hant":"這種爛法則，看我"},
    {"x":24,"y":538,"width":416,"size":53,"weight":900,"en":"SMASH. IT. TO. BITS!!!!!","ja":"ぶっ・壊・す！！！！！","zh-Hans":"砸·个·稀·烂！！！！！","zh-Hant":"砸・個・稀・爛！！！！！"},
    {"x":464,"y":488,"width":405,"size":24,"en":"And over the climate tipping point\nwe went, in a single bound.","ja":"そうして一気に気候変動の転換点を\n飛び越えたんだ","zh-Hans":"于是，人类一跃就跨过了\n气候变化的临界点","zh-Hant":"於是，人類一躍就跨過了\n氣候變遷的臨界點"},
    {"x":504,"y":732,"width":70,"size":28,"align":"middle","weight":700,"en":"HUP!!","ja":"とぉっ!!","zh-Hans":"嘿!!","zh-Hant":"嘿!!"},
    {"x":880,"y":780,"width":474,"size":22,"align":"end","en":"Rewriting the Laws of Nature, Ep. 1 — END","ja":"自然の摂理を書き換える 第1話 ー完ー","zh-Hans":"重写自然法则 第1话 －完－","zh-Hant":"改寫自然法則 第1話 －完－"}
  ]},
  "1220": {height:900,mask:"masks/1220.png",
    original:"의사소통 도구로 따지면 시(詩)는 신석기시대 간석기쯤 될까 미래에서 우리를 보면 철장에 갇혀 살던 사람들 같겠지 서로에 대해 거의 아무것도 주고받지 못한 사람들은 어떻게 그런 고립감을 참고 견디며 살아갔을지 평생 타인은 물론 자기 자신에 대해서조차 아무것도 모르고 죽을 때 느끼는 공허함은 얼마나 끔찍할지 궁금하겠지",
    lines:[
    {"x":24,"y":185,"width":413,"size":23,"en":"As communication tools go, is poetry about\non par with a Neolithic stone axe?","ja":"コミュニケーションの道具として、詩は\n新石器時代の磨製石器くらいだろうか","zh-Hans":"论沟通工具，诗大概相当于\n新石器时代的磨制石器吧","zh-Hant":"論溝通工具，詩大概相當於\n新石器時代的磨製石器吧"},
    {"x":463,"y":187,"width":413,"size":24,"en":"To people in the future, we’ll look like\nwe spent our lives in cages.","ja":"未来の人から見れば、僕らは鉄格子の中で\n暮らしていたように見えるんだろうな","zh-Hans":"未来的人看我们，大概会觉得\n我们一辈子都被关在铁笼里吧","zh-Hant":"未來的人看我們，大概會覺得\n我們一輩子都被關在鐵籠裡吧"},
    {"x":24,"y":495,"width":410,"size":24,"en":"How did people who could tell each other\nso little about themselves endure that\nkind of isolation?","ja":"自分のことを互いにほとんど伝えられない\n人たちは、どうやってあんな孤独に耐えて\n生きていけたんだろう","zh-Hans":"一群几乎无法向彼此传达自身感受的人，\n是怎么熬过那样的孤独，\n活下来的呢","zh-Hant":"一群幾乎無法向彼此傳達自身感受的人，\n是怎麼熬過那樣的孤獨，\n活下來的呢"},
    {"x":462,"y":495,"width":411,"size":24,"en":"How awful was the emptiness they felt\nas they died, never having known a thing\nabout anyone, even themselves?","ja":"他人はおろか自分のことすら何もわからずに\n一生を終えるとき、その虚しさは\nどれほど恐ろしいものだったんだろう","zh-Hans":"一辈子不了解别人，甚至对自己也\n一无所知，临死时的那种空虚\n该有多可怕呢","zh-Hant":"一輩子不瞭解別人，甚至對自己也\n一無所知，臨死時的那種空虛\n該有多可怕呢"},
    {"x":877,"y":754,"width":240,"size":24,"align":"end","en":"They’ll wonder.","ja":"って、思うんだろうな","zh-Hans":"他们会好奇吧","zh-Hant":"他們會好奇吧"}
  ]},
  "1222": {height:900,mask:"masks/1222.png",
    original:"추상충동은 인간과 세계가 대립적일 때 형성되는 부조화의 감정이고 그 이원적 대립상태가 야기하는 불안에서 벗어나려는 욕구이며 정신적 활동이라고 한다면 틱 틱 추상예술이란, 불안한 현실을 개인수준에서만 극복하고 사회는 건드리지 않는 비겁함이 새어나와 형태를 갖춘 구조재생산에 일조겠다는 무의식의 선언이다",
    lines:[
    {"x":26,"y":181,"width":408,"size":23,"en":"If the urge to abstract is the sense of\ndiscord we feel when we find ourselves\nat odds with the world,","ja":"抽象衝動が、人間と世界が対立する時に\n生じる不調和の感情であり、","zh-Hans":"如果说，抽象冲动是人与世界\n相互对立时产生的不协调感，","zh-Hant":"如果說，抽象衝動是人與世界\n相互對立時產生的不協調感，"},
    {"x":464,"y":180,"width":412,"size":23,"en":"and both the desire and the mental effort\nto escape the anxiety that this opposition\nbetween the two brings on,","ja":"その二項対立が引き起こす不安から\n逃れようとする欲求であり、精神の\n営みでもあるのなら","zh-Hans":"也是为了摆脱这种二元对立引发的\n不安而产生的欲望和精神活动，","zh-Hant":"也是為了擺脫這種二元對立引發的\n不安而產生的欲望和精神活動，"},
    {"x":809,"y":302,"width":45,"size":19,"align":"middle","en":"tik","ja":"コツ","zh-Hans":"嗒","zh-Hant":"嗒"},
    {"x":565,"y":358,"width":45,"size":19,"align":"middle","en":"tik","ja":"コツ","zh-Hans":"嗒","zh-Hant":"嗒"},
    {"x":25,"y":489,"width":411,"size":22,"en":"then abstract art is cowardice seeping out\nand taking shape. The cowardice of facing\nan unsettling reality only as individuals,\nleaving society untouched.","ja":"抽象芸術とは、不安な現実を個人の次元でだけ\n克服し、社会には手をつけないという卑怯さが\n漏れ出して形をとった、","zh-Hans":"那么抽象艺术，就是只在个人层面\n克服令人不安的现实、对社会却不动分毫\n的那份怯懦，渗出来成了形，","zh-Hant":"那麼抽象藝術，就是只在個人層面\n克服令人不安的現實、對社會卻分毫不動\n的那份怯懦，滲出來有了形體，"},
    {"x":463,"y":489,"width":408,"size":23,"en":"An unconscious declaration that we’ll\ndo our bit to reproduce the very same\nsocial structure.","ja":"構造の再生産に一役買おうという\n無意識の宣言である","zh-Hans":"成了一份无意识的宣言，\n要为社会结构的再生产出一份力。","zh-Hant":"成了一份無意識的宣言，\n要為社會結構的再生產出一份力。"}
  ]},
  "1223": {height:900,mask:"masks/1223.png",
    original:"우리가 반복되는 일상에서 의미와 행복을 찾아야 하는 이유는 불평등에서 눈을 돌려 기득권층의 기회독점을 위한 사회적 배제를 방조함으로써 <상상력 차단> 소득계층 세습의 고착화를 통한 체제의 안정을 이루기 위해서예요 사회의 안정은 매일 같은 듯 다르게 반복되는 일상의 꾸준함에서 나오는 것이니까 말이죠 내일은 내일의 톱니바퀴가 돈다",
    lines:[
    {"x":23,"y":178,"width":413,"size":24,"en":"Why should we find meaning and happiness\nin the same old daily routine?","ja":"私たちが繰り返す日々の中に\n意味と幸せを見いだすべき理由は、","zh-Hans":"为什么我们要在日复一日的生活中\n寻找意义和幸福呢？","zh-Hant":"為什麼我們要在日復一日的生活中\n尋找意義和幸福呢？"},
    {"x":464,"y":176,"width":411,"size":22,"en":"So we’ll ignore inequality and let the elite\nshut others out and hog every opportunity.","ja":"不平等から目をそらし、既得権益層が機会を\n独占するための社会的排除を\n黙認して、","zh-Hans":"为了让我们对不平等视而不见，\n纵容既得利益者排挤他人，独占机会，","zh-Hant":"為了讓我們對不平等視而不見，\n縱容既得利益者排擠他人，獨占機會，"},
    {"x":650,"y":391,"width":223,"size":22,"en":"〈Imagination blocked〉","ja":"〈想像力を遮断〉","zh-Hans":"〈屏蔽想象力〉","zh-Hant":"〈阻斷想像力〉"},
    {"x":25,"y":488,"width":410,"size":22,"en":"That keeps the system stable by making sure\nyou inherit your parents’ income bracket.","ja":"所得階層の世襲を定着させることで\n体制の安定を図るためです","zh-Hans":"从而让收入阶层世袭成为定局，\n维持体制稳定呀","zh-Hant":"讓所得階層世襲成為定局，\n好維持體制穩定呀"},
    {"x":463,"y":489,"width":411,"size":23,"en":"After all, social stability comes from the\nsteady rhythm of our days, each a little\ndifferent, each much the same.","ja":"社会の安定は、同じようで少しずつ違う\n毎日を、こつこつ繰り返すことから\n生まれるのですから","zh-Hans":"毕竟，社会的稳定就来自日常生活的\n持之以恒，每天看似一样，\n又有点不一样。","zh-Hant":"畢竟，社會的穩定就來自日常生活的\n持之以恆，每天看似一樣，\n又有點不一樣。"},
    {"x":877,"y":748,"width":398,"size":23,"align":"end","en":"Tomorrow is another turn of the gears.","ja":"明日は明日の歯車が回る","zh-Hans":"明天自有明天的齿轮转动","zh-Hant":"明天自有明天的齒輪轉動"}
  ]},
  "1247": {height:900,mask:"masks/1247.png",
    original:"교회의 일요일 예배가 본래 미트라교의 성일에서 유래되었고 최대의 명절인 성탄절 역시 원래 태양신의 탄생일이라는 것이 함의하는 바는 일반 대중들의 인식과는 달리 기독교는 전혀 경직된 종교가 아니라 예수천국 불신지옥 엄마 아빠가 사랑해서 나를 낳았어요!♡ 포용과 화합의 종교라는 것이다",
    lines:[
    {"x":34,"y":184,"width":404,"size":23,"en":"That Sunday worship in church originated\nin the holy day of Mithraism,","ja":"教会の日曜礼拝がもともとミトラ教の\n聖日に由来すること、","zh-Hans":"教会的星期日礼拜源自密特拉教的圣日，","zh-Hant":"教會的星期日禮拜源自密特拉教的聖日，"},
    {"x":461,"y":184,"width":408,"size":23,"en":"and that Christmas, its greatest feast,\nwas originally the birthday of the sun god,\nsuggests that","ja":"そして最大の祝日であるクリスマスも\n本来は太陽神の誕生日だったことが\n意味するのは、","zh-Hans":"而最盛大的节日圣诞节，\n原本也是太阳神的诞辰。\n这些都意味着，","zh-Hant":"而最盛大的節日聖誕節，\n原本也是太陽神的誕辰。\n這些都意味著，"},
    {"x":32,"y":490,"width":406,"size":23,"en":"contrary to popular belief, Christianity\nis far from rigid.","ja":"世間一般の認識とは裏腹に、キリスト教は\n決して堅苦しい宗教などではなく、","zh-Hans":"与大众的印象相反，基督教\n绝非一个僵化的宗教，","zh-Hant":"與大眾的印象相反，基督教\n絕非一個僵化的宗教，"},
    {"x":278,"y":688,"width":91,"size":17,"angle":-54,"weight":700,"en":"JESUS → HEAVEN\nNO FAITH → HELL","ja":"イエスで天国\n不信仰は地獄","zh-Hans":"信耶稣上天堂\n不信下地狱","zh-Hant":"信耶穌上天堂\n不信下地獄"},
    {"x":391,"y":566,"width":78,"size":14,"align":"middle","angle":-9,"en":"Mom and Dad\nloved each other\nso here I am! ♡","ja":"パパとママが\n愛し合って僕が\n生まれたよ！♡","zh-Hans":"爸爸妈妈\n相爱才有了\n我！♡","zh-Hant":"爸爸媽媽\n相愛才有了\n我！♡"},
    {"x":462,"y":489,"width":403,"size":25,"en":"It’s a religion of tolerance and harmony.","ja":"包容と調和の宗教だということだ。","zh-Hans":"而是一个讲求包容与和谐的宗教。","zh-Hant":"而是一個講求包容與和諧的宗教。"}
  ]},
  "1256": {height:900,mask:"masks/1256.png",
    original:"실러캔스가 4억 년 동안 거의 진화하지 않은 비결은 환경에 적응하는 데 불리한 유전형질이 사라지지 않는 다시 말해 약자가 외면 받지 않는 사회입니다 진화란 부끄러움인 것입니다 [과학] 인간은 지금도 진화 중 “수명 단축 유전자 변이…",
    lines:[
    {"x":33,"y":188,"width":403,"size":25,"en":"The secret to how coelacanths have\nbarely evolved in 400 million years","ja":"シーラカンスが４億年もの間\nほとんど進化しなかった秘訣は","zh-Hans":"腔棘鱼四亿年来几乎没有进化的秘诀","zh-Hant":"腔棘魚四億年來幾乎沒有演化的祕訣"},
    {"x":463,"y":188,"width":405,"size":24,"en":"is a society where even inherited traits\nthat hinder adaptation don’t die out.","ja":"環境への適応に不利な遺伝形質が\n消えない社会、","zh-Hans":"是一个连不利于适应环境的遗传特征\n都不会消失的社会","zh-Hant":"是一個連不利於適應環境的遺傳特徵\n都不會消失的社會"},
    {"x":33,"y":491,"width":402,"size":24,"en":"In other words, a society that doesn’t\nturn its back on the weak.","ja":"言い換えれば、弱者に背を向けない\n社会です","zh-Hans":"换句话说，就是一个不会对弱者\n视而不见的社会","zh-Hant":"換句話說，就是一個不會對弱者\n視而不見的社會"},
    {"x":463,"y":493,"width":405,"size":26,"en":"Evolution is something to be ashamed of.","ja":"進化とは恥ずべきことなのです","zh-Hans":"进化是件可耻的事","zh-Hant":"演化是件可恥的事"},
    {"x":756,"y":575,"width":106,"size":13,"angle":-14,"weight":700,"en":"[Science]","ja":"【科学】","zh-Hans":"【科学】","zh-Hant":"【科學】"},
    {"x":762,"y":593,"width":110,"size":14,"angle":-14,"weight":700,"en":"Humans still evolving","ja":"人類は今も進化中","zh-Hans":"人类仍在进化","zh-Hant":"人類仍在演化"},
    {"x":767,"y":611,"width":104,"size":13,"angle":-14,"weight":700,"en":"“Life-cutting mutation…","ja":"「寿命を縮める変異…","zh-Hans":"“缩短寿命的基因变异…","zh-Hant":"「縮短壽命的基因變異…"}
  ]},
  "1260": {height:900,mask:"masks/1260.png",
    original:"성격유형시리즈 주변에 한 명씩 꼭 있는 남에게 싫은 소리 못 하는 사람 특징 ❶상대방이 조언만 해도 죽여버리고 싶어짐 그래서 못 함. 남들도 자기처럼 생각하는 줄 알고 살해당하기 싫어서 근데 자신은 연륜이 쌓이고 지혜로워져서 살인충동을 억누를 수 있음 殺! 근데 사실 제일 위험한 범죄자유형임",
    lines:[
    {"x":27,"y":153,"width":331,"size":17,"en":"Personality Types","ja":"性格タイプシリーズ","zh-Hans":"性格类型系列","zh-Hant":"性格類型系列"},
    {"x":36,"y":193,"width":398,"size":31,"en":"We all know someone like this","ja":"身近に一人は必ずいる","zh-Hans":"身边总有这样一个人","zh-Hant":"身邊總有這樣一個人"},
    {"x":33,"y":264,"width":142,"size":32,"en":"The type\nwho can’t say\na harsh word\nto anyone","ja":"人に\nきついことを\n言えない人の\n特徴","zh-Hans":"说不出\n半句重话\n的人有个\n特点","zh-Hant":"說不出\n半句重話\n的人有個\n特徵"},
    {"x":463,"y":188,"width":404,"size":23,"en":"❶ Offer them advice and they want\nto kill you.","ja":"❶ ちょっと助言されただけで相手を\nぶっ殺したくなる","zh-Hans":"❶ 别人光是提个建议，\n就想把对方弄死","zh-Hant":"❶ 別人光是給個建議，\n就想把對方弄死"},
    {"x":31,"y":492,"width":405,"size":23,"en":"That’s why. They think everyone’s like them,\nand they don’t want to get murdered.","ja":"だから言えない。みんな自分と同じだと\n思ってるし、殺されたくないから","zh-Hans":"所以才不敢说。以为别人也跟自己一样，\n又不想被杀","zh-Hant":"所以才不敢說。以為別人也跟自己一樣，\n又不想被殺"},
    {"x":463,"y":492,"width":401,"size":23,"en":"They’ve grown older and wiser, though.\nThey can control their murderous urges.","ja":"でも本人は年を重ねて賢くなったので\n殺意を抑えることができる","zh-Hans":"不过自己年纪大了，智慧也增长了，\n已经能克制杀人的冲动了","zh-Hant":"不過自己年紀大了，智慧也增長了，\n已經能克制殺人的衝動了"},
    {"x":670,"y":623,"width":74,"size":29,"align":"middle","en":"KILL!","ja":"殺！","zh-Hans":"杀！","zh-Hant":"殺！"},
    {"x":462,"y":742,"width":405,"size":23,"en":"Actually the most dangerous kind of criminal.","ja":"でも実は一番危険なタイプの犯罪者","zh-Hans":"但其实是最危险的那类罪犯","zh-Hant":"但其實是最危險的那類罪犯"}
  ]},
  "1272": {height:900,mask:"masks/1272.png",
    original:"\"자살\"을 거꾸로 읽어보세요 자살 다음은 \"내힘들다\"를 거꾸로 읽어보세요 내힘들다 이제 출근하세요 출근 끝",
    transcript:{"en":"Read “자살” (suicide) backwards. 살자 — Let’s live. Now try “내힘들다” (I’m struggling). 다들힘내 — Hang in there, everyone. Now go to work. WORK END","ja":"韓国語の「자살」（自殺）を逆から読むと？ 살자 ＝ 生きよう 次は「내힘들다」（しんどい）を逆から。 다들힘내 ＝ みんな頑張れ では出勤してください 出勤 終","zh-Hans":"请把韩语的“자살”（自杀）倒过来念 살자，活下去吧 接着把“내힘들다”（我好累）倒过来念 다들힘내，大家加油 现在请去上班 上班 完","zh-Hant":"請把韓文的「자살」（自殺）倒過來唸 살자，活下去吧 接著把「내힘들다」（我好累）倒過來唸 다들힘내，大家加油 現在請去上班 上班 完"},
    lines:[
    {"x":33,"y":183,"width":405,"size":22,"en":"Read “자살” (suicide) backwards.","ja":"韓国語の「자살」（自殺）を逆から読むと？","zh-Hans":"请把韩语的“자살”（自杀）倒过来念","zh-Hant":"請把韓文的「자살」（自殺）倒過來唸"},
    {"x":33,"y":212,"width":404,"size":22,"en":"살자 — Let’s live.","ja":"살자 ＝ 生きよう","zh-Hans":"살자，活下去吧","zh-Hant":"살자，活下去吧"},
    {"x":100,"y":362,"width":140,"size":133,"align":"middle","weight":700,"en":"자","ja":"자","zh-Hans":"자","zh-Hant":"자"},
    {"x":371,"y":362,"width":140,"size":133,"align":"middle","weight":700,"en":"살","ja":"살","zh-Hans":"살","zh-Hant":"살"},
    {"x":463,"y":183,"width":405,"size":22,"en":"Now try “내힘들다” (I’m struggling).","ja":"次は「내힘들다」（しんどい）を逆から。","zh-Hans":"接着把“내힘들다”（我好累）倒过来念","zh-Hant":"接著把「내힘들다」（我好累）倒過來唸"},
    {"x":463,"y":212,"width":405,"size":22,"en":"다들힘내 — Hang in there, everyone.","ja":"다들힘내 ＝ みんな頑張れ","zh-Hans":"다들힘내，大家加油","zh-Hant":"다들힘내，大家加油"},
    {"x":573,"y":433,"width":141,"size":71,"align":"middle","weight":700,"en":"내힘","ja":"내힘","zh-Hans":"내힘","zh-Hant":"내힘"},
    {"x":797,"y":433,"width":146,"size":71,"align":"middle","weight":700,"en":"들다","ja":"들다","zh-Hans":"들다","zh-Hant":"들다"},
    {"x":34,"y":493,"width":405,"size":26,"en":"Now go to work.","ja":"では出勤してください","zh-Hans":"现在请去上班","zh-Hant":"現在請去上班"},
    {"x":94,"y":658,"width":129,"size":101,"align":"middle","weight":700,"en":"WO","ja":"出","zh-Hans":"上","zh-Hant":"上"},
    {"x":374,"y":658,"width":128,"size":101,"align":"middle","weight":700,"en":"RK","ja":"勤","zh-Hans":"班","zh-Hant":"班"},
    {"x":801,"y":712,"width":132,"size":93,"align":"middle","weight":700,"en":"END","ja":"終","zh-Hans":"完","zh-Hant":"完"}
  ]},
  "1298": {height:900,mask:"masks/1298.png",
    original:"집값이 천정부지로 치솟는 이유 지구의 대지는 원래 인간의 소유물이 아니기 때문 하지만 많은 사람들이 내 집이 주어지지 않음을 통하여 따끔~ 여기에 내 자리는 없어.. 내 삶이 주어지지 않는다는 사실을 견뎌냅니다 삶은 내 것이 아니구나... 항체 이놈들! 다 대비하고 있었다! 으악! 기억세포",
    lines:[
    {"x":33,"y":184,"width":402,"size":25,"en":"Why housing prices keep skyrocketing","ja":"住宅価格が青天井で上がり続ける理由","zh-Hans":"为什么房价一路飙升","zh-Hant":"為什麼房價一路飆漲"},
    {"x":464,"y":184,"width":402,"size":25,"en":"Because the land on Earth was never\nours to own.","ja":"地球の大地はそもそも人間の\n所有物じゃないから","zh-Hans":"因为地球上的土地本来就不属于人类","zh-Hant":"因為地球上的土地本來就不屬於人類"},
    {"x":33,"y":489,"width":402,"size":24,"en":"But for many of us, being denied\na home of our own","ja":"でも多くの人は、自分の家を\n与えられないことで","zh-Hans":"然而对很多人来说，得不到\n属于自己的房子，","zh-Hant":"然而對很多人來說，得不到\n屬於自己的房子，"},
    {"x":367,"y":576,"width":64,"size":18,"align":"middle","en":"Prick~","ja":"チクッ","zh-Hans":"扎～","zh-Hant":"刺～"},
    {"x":258,"y":679,"width":107,"size":17,"align":"middle","en":"There’s no place\nfor me here…","ja":"ここに僕の\n居場所はない…","zh-Hans":"这里没有\n我的位置…","zh-Hant":"這裡沒有\n我的位置…"},
    {"x":463,"y":488,"width":406,"size":23,"en":"helps us bear being denied a life of our own.","ja":"自分の人生すら与えられないという事実に\n耐えているのです","zh-Hans":"反而让他们得以承受连人生都不属于\n自己这个事实","zh-Hant":"反而讓他們得以承受連人生都不屬於\n自己這個事實"},
    {"x":575,"y":556,"width":107,"size":17,"align":"middle","en":"So my life\nisn’t mine…","ja":"人生は僕のもの\nじゃないんだ…","zh-Hans":"原来人生\n不属于我…","zh-Hant":"原來人生\n不屬於我…"},
    {"x":664,"y":578,"width":58,"size":14,"align":"middle","en":"Antibody","ja":"抗体","zh-Hans":"抗体","zh-Hant":"抗體"},
    {"x":786,"y":548,"width":123,"size":17,"align":"middle","en":"You punks! I was\nready for you!","ja":"こいつらめ！\n全部お見通しだ！","zh-Hans":"小样！我早就\n准备好了！","zh-Hant":"小樣！我早就\n準備好了！"},
    {"x":661,"y":706,"width":76,"size":21,"en":"Aagh!","ja":"うわっ！","zh-Hans":"啊！","zh-Hant":"啊！"},
    {"x":788,"y":739,"width":123,"size":17,"align":"middle","en":"Memory cell","ja":"記憶細胞","zh-Hans":"记忆细胞","zh-Hant":"記憶細胞"}
  ]},
  "1307": {height:900,mask:"masks/1307.png",
    original:"어린 시절 나에게 해주고 싶은 말 잘하고 있어 쓰담쓰담 옳지옳지 쓰담쓰담 News 자기위로를 하려고 시간여행까지 한 남자 \"ㅁㅁ는 크면 이런 거 하는 거야?\" 덕분에 어린 시절의 남자는 반에서 왕따",
    lines:[
    {"x":34,"y":195,"width":403,"size":25,"en":"What I’d like to tell my younger self","ja":"子供の頃の自分にかけてあげたい言葉","zh-Hans":"想对小时候的自己说的话","zh-Hant":"想對小時候的自己說的話"},
    {"x":463,"y":195,"width":404,"size":26,"en":"You’re doing great.","ja":"よくやってるよ","zh-Hans":"你做得很好","zh-Hant":"你做得很好"},
    {"x":605,"y":287,"width":44,"size":12,"angle":-24,"en":"pat pat","ja":"なでなで","zh-Hans":"摸摸头","zh-Hant":"摸摸頭"},
    {"x":34,"y":500,"width":155,"size":24,"en":"There, there.","ja":"よしよし","zh-Hans":"乖，乖","zh-Hant":"乖，乖"},
    {"x":201,"y":511,"width":25,"size":8,"angle":-16,"en":"pat pat","ja":"なでなで","zh-Hans":"摸摸头","zh-Hant":"摸摸頭"},
    {"x":552,"y":592,"width":196,"size":46,"angle":-18,"en":"News","ja":"ニュース","zh-Hans":"新闻","zh-Hant":"新聞"},
    {"x":611,"y":621,"width":145,"size":18,"angle":-18,"weight":700,"en":"Man Travels Through\nTime to Comfort","ja":"自分を慰めるために\nタイムトラベル","zh-Hans":"男子为安慰自己\n竟穿越时空","zh-Hant":"男子為安慰自己\n竟穿越時空"},
    {"x":721,"y":639,"width":50,"size":19,"angle":-18,"weight":700,"en":"Himself","ja":"した男","zh-Hans":"回到过去","zh-Hant":"回到過去"},
    {"x":570,"y":706,"width":216,"size":15,"angle":-18,"en":"“So this is what □□ does when he grows up?”","ja":"「□□って大きくなったらこんなことするの？」","zh-Hans":"“□□长大以后就干这种事啊？”","zh-Hant":"「□□長大以後就做這種事喔？」"},
    {"x":575,"y":725,"width":182,"size":15,"angle":-18,"en":"Classmates now shun\nhis younger self","ja":"おかげで幼い頃の彼はクラスで\n仲間外れに","zh-Hans":"害得童年的他在班里\n被孤立","zh-Hant":"害得小時候的他在班上\n被排擠"}
  ]},
  "1379": {height:900,mask:"masks/1379.png",
    original:"지금 부동산에 투자하면 좆되는 이유 근미래에 동물권도 헌법으로 보장할 건데 헌법 법 인간이 다른 동식물들 다 내쫓고 땅 차지한 다음에 다른 동물종 배제하고 지들끼리만 임의로 한 계약들이 그때도 유효할 리가;; 존나 빻음 국가인권위원회 나쁜 동물권보장법 반대 착한 인권 절대 지켜 나쁜 동물권보장법 반대",
    lines:[
    {"x":33,"y":192,"width":403,"size":24,"en":"Why buying real estate now will fuck you over","ja":"今、不動産に投資するとクソほど詰む理由","zh-Hans":"为什么现在投资房地产就他妈完了","zh-Hant":"為什麼現在投資房地產就他媽完了"},
    {"x":464,"y":193,"width":402,"size":24,"en":"Soon the constitution will protect\nanimal rights, too.","ja":"近い将来、動物の権利も憲法で\n保障されるわけで","zh-Hans":"不久的将来，动物权利也会受到\n宪法保障","zh-Hant":"不久的將來，動物權利也會受到\n憲法保障"},
    {"x":608,"y":348,"width":121,"size":31,"align":"middle","weight":700,"en":"Constitution","ja":"憲法","zh-Hans":"宪法","zh-Hant":"憲法"},
    {"x":778,"y":391,"width":43,"size":20,"align":"middle","angle":10,"en":"Law","ja":"法","zh-Hans":"法","zh-Hant":"法"},
    {"x":32,"y":493,"width":401,"size":23,"en":"Humans kicked out every other animal\nand plant, grabbed the land and drew up\ncontracts among themselves, leaving every\nother species out. Like those’ll still hold up…","ja":"人間が他の動植物を全部追い出して\n土地をぶん取って、他の動物を締め出して\n自分らだけで勝手に結んだ契約が\nその時も有効なわけないじゃん…","zh-Hans":"人类赶走了其他动植物，霸占了土地，\n把其他动物都排除在外，\n自说自话签的那些合同，\n到时候怎么可能还有效啊……","zh-Hant":"人類趕走了其他動植物，霸占了土地，\n把其他動物都排除在外，\n自作主張簽的那些合約，\n到時候怎麼可能還有效啊……"},
    {"x":412,"y":648,"width":55,"size":18,"align":"middle","en":"Fucked\nup.","ja":"クソ\nすぎ","zh-Hans":"真他妈\n离谱","zh-Hant":"有夠\n靠北"},
    {"x":621,"y":550,"width":115,"size":15,"angle":-8,"weight":700,"en":"National Human\nRights Commission","ja":"国家人権委員会","zh-Hans":"国家人权委员会","zh-Hant":"國家人權委員會"},
    {"x":495,"y":584,"width":62,"size":12,"align":"middle","weight":700,"en":"NO TO THE EVIL\nANIMAL RIGHTS\nACT","ja":"悪法・動物権\n保障法に\n反対","zh-Hans":"反对恶法\n动物权益\n保障法","zh-Hant":"反對惡法\n動物權益\n保障法"},
    {"x":599,"y":657,"width":55,"size":13,"align":"middle","angle":-12,"weight":700,"en":"PROTECT\nGOOD HUMAN\nRIGHTS!","ja":"善き人権\n絶対に\n守れ","zh-Hans":"誓死捍卫\n善良的\n人权","zh-Hant":"誓死捍衛\n善良的\n人權"},
    {"x":767,"y":633,"width":157,"size":26,"align":"middle","angle":3,"weight":700,"en":"NO TO THE EVIL\nANIMAL RIGHTS\nACT","ja":"悪法\n動物権保障法\n反対","zh-Hans":"反对恶法\n动物权益\n保障法","zh-Hant":"反對惡法\n動物權益\n保障法"}
  ]},
  "1420": {height:900,mask:"masks/1420.png",
    original:"착상품화(着-) 노동자로서의 자신과 예술가로서의 자신을 구분한 후에 노동자로 번 돈을 예술가 자신에게 지불함으로써 본인 예술 노동의 상품으로서의 가치를 강제로 인정해버린다 척- 챙그랑- 그 다음 분리된 두 자아를 하나로 합치면 착상품화(着-)의 1단계 이렇게 또 예술가들에게 한방 먹어버리는 자본주의",
    lines:[
    {"x":32,"y":142,"width":610,"size":31,"en":"Recommodification (putting it on)","ja":"着商品化","zh-Hans":"着商品化（穿上）","zh-Hant":"著商品化（穿上）"},
    {"x":33,"y":185,"width":396,"size":23,"en":"First, separate your working self\nfrom your artist self.","ja":"まず労働者としての自分と芸術家としての\n自分を切り分ける","zh-Hans":"先把身为劳动者的自己和\n身为艺术家的自己分开","zh-Hant":"先把身為勞工的自己和\n身為藝術家的自己分開"},
    {"x":464,"y":185,"width":403,"size":23,"en":"Pay your artist self the money\nyou earned as a worker.","ja":"労働者として稼いだ金を\n芸術家の自分に支払うことで","zh-Hans":"把自己当劳动者赚的钱，\n付给身为艺术家的自己，","zh-Hant":"把自己當勞工賺的錢，\n付給身為藝術家的自己，"},
    {"x":33,"y":488,"width":401,"size":23,"en":"There. You’ve forced recognition of your\nartistic labor’s value as a commodity.","ja":"自分の芸術労働の商品としての価値を\n強引に認めてしまう","zh-Hans":"强行承认自己的艺术劳动\n具有商品价值","zh-Hant":"強行承認自己的藝術勞動\n具有商品價值"},
    {"x":99,"y":622,"width":70,"size":27,"angle":-15,"weight":700,"en":"SNAP","ja":"サッ","zh-Hans":"唰—","zh-Hant":"唰—"},
    {"x":129,"y":731,"width":62,"size":17,"align":"middle","en":"Clink","ja":"チャリン","zh-Hans":"叮当","zh-Hant":"叮噹"},
    {"x":463,"y":488,"width":406,"size":23,"en":"Now merge your two selves back into one.\nThat’s step one of recommodification.","ja":"あとは分けた二つの自我を一つに戻せば\n着商品化の第１段階","zh-Hans":"再把分开的两个自我合二为一，\n这就是着商品化的第一步","zh-Hant":"再把分開的兩個自我合而為一，\n這就是著商品化的第一步"},
    {"x":592,"y":707,"width":275,"size":23,"en":"And once again, artists land\na blow on capitalism.","ja":"こうしてまたも芸術家に\n一杯食わされる資本主義","zh-Hans":"资本主义就这样又挨了\n艺术家们一拳","zh-Hant":"資本主義就這樣又挨了\n藝術家們一拳"}
  ]},
  "1434": {height:900,mask:"masks/1434.png",
    original:"체제예술 또는 체제 미술이란 사회 체제에 어떤 형상을 디자인하여 시스템 내에 작품을 만들어내는 예술이다 대표 작품; 예술인복지재단 나 창작지원금 탔어! 쓰담쓰담 오구 그래또요? 예술가 비하하지 마세요! ^^/",
    lines:[
    {"x":32,"y":185,"width":405,"size":24,"en":"System art, or systems art, creates works\nwithin a social system by designing forms\nin the very fabric of that system.","ja":"体制芸術、または体制美術とは、社会体制に\nある形をデザインすることで、システムの\n中に作品を生み出す芸術である","zh-Hans":"体制艺术，又称体制美术，是通过\n在社会体制中设计某种形态，\n从而在系统内部创造作品的艺术","zh-Hant":"體制藝術，又稱體制美術，是透過\n在社會體制中設計某種形態，\n進而在系統內部創造作品的藝術"},
    {"x":464,"y":185,"width":404,"size":23,"en":"Notable work — Artists Welfare Foundation","ja":"代表作「芸術家福祉財団」","zh-Hans":"代表作《艺术家福利基金会》","zh-Hant":"代表作《藝術家福利基金會》"},
    {"x":33,"y":490,"width":335,"size":24,"en":"I got an arts grant!","ja":"創作助成金もらったよ！","zh-Hans":"我拿到创作补助金了！","zh-Hant":"我拿到創作補助了！"},
    {"x":102,"y":545,"width":100,"size":20,"align":"middle","en":"pat pat","ja":"なでなで","zh-Hans":"摸摸头","zh-Hant":"摸摸頭"},
    {"x":191,"y":542,"width":170,"size":22,"en":"Awww, did youuu?","ja":"あら〜そうでちゅか？","zh-Hans":"哎哟，真的呀宝宝？","zh-Hant":"哎唷，真的呀寶寶？"},
    {"x":463,"y":489,"width":404,"size":25,"en":"Please don’t belittle artists!","ja":"芸術家をバカにしないでください！","zh-Hans":"请不要贬低艺术家！","zh-Hant":"請不要貶低藝術家！"},
    {"x":864,"y":739,"width":89,"size":46,"align":"end","weight":700,"en":"^^/","ja":"^^/","zh-Hans":"^^/","zh-Hant":"^^/"}
  ]},
  "0531": {height:900,mask:"masks/0531.png",
    original:"아 외롭네 관심이나 받아야겠다 관심 줄 사람 와 개쿨하다 내 관파할래? 존나 힙해",
    lines:[
    {"x":27,"y":182,"width":406,"size":25,"en":"Man, I’m lonely. Think I’ll get some attention.","ja":"あー寂しい。誰かにかまってもらお","zh-Hans":"唉，好孤单。去求个关注吧","zh-Hant":"唉，好寂寞。去討點關注好了"},
    {"x":466,"y":182,"width":142,"size":23,"en":"Who’ll give me\nsome?","ja":"かまってくれる人","zh-Hans":"谁来关注我","zh-Hant":"誰要關注我"},
    {"x":864,"y":327,"width":166,"size":22,"align":"end","en":"Whoa. Cool as hell.","ja":"うわ、超クール","zh-Hans":"哇，酷毙了","zh-Hant":"哇，超酷耶"},
    {"x":27,"y":493,"width":403,"size":25,"en":"Wanna be my attention buddy?","ja":"俺のかまフレにならない？","zh-Hans":"要不要当我的关注搭子？","zh-Hant":"要不要當我的關注搭檔？"},
    {"x":48,"y":677,"width":144,"size":23,"en":"Hip as fuck.","ja":"クソおしゃれ","zh-Hans":"真他妈潮","zh-Hant":"幹，潮爆了"}
  ]},
  "0618": {height:900,mask:"masks/0618.png",
    original:"언어 속에 갇힌 형태가 없어야 할 조각난 휘발하는 　　　들을 자유롭게 풀어주려던 그의 망치질은 　　　들을 언어랑 같이 죽여버렸습니다 올롤롤 알랄라",
    lines:[
    {"x":27,"y":181,"width":397,"size":24,"en":"Trapped in language","ja":"言葉に閉じ込められた","zh-Hans":"被困在语言里的","zh-Hant":"被困在語言裡的"},
    {"x":438,"y":443,"width":195,"size":21,"align":"end","en":"meant to be formless","ja":"形を持たぬはずの","zh-Hans":"本不该有形的","zh-Hant":"本不該有形的"},
    {"x":485,"y":331,"width":84,"size":21,"angle":-45,"en":"shattered","ja":"砕け散った","zh-Hans":"破碎的","zh-Hant":"破碎的"},
    {"x":594,"y":399,"width":125,"size":21,"angle":23,"en":"evaporating","ja":"揮発する","zh-Hans":"挥发着的","zh-Hant":"揮發著的"},
    {"x":27,"y":493,"width":410,"size":24,"en":"His hammer, meant to set the　　　s free,","ja":"　　　たちを解き放とうと彼が\n振り下ろしたハンマーは","zh-Hans":"为了让　　　们重获自由，\n他挥下了锤子","zh-Hant":"為了讓　　　們重獲自由，\n他揮下了錘子"},
    {"x":464,"y":493,"width":412,"size":24,"en":"killed the　　　s along with language.","ja":"　　　たちを言葉もろとも殺してしまいました","zh-Hans":"却把　　　们和语言一起杀死了。","zh-Hant":"卻把　　　們和語言一起殺死了。"},
    {"x":617,"y":654,"width":77,"size":16,"angle":-12,"fill":"#525252","en":"Ollollol","ja":"オルロルロル","zh-Hans":"哦啰啰","zh-Hant":"喔囉囉"},
    {"x":736,"y":629,"width":88,"size":19,"angle":-12,"fill":"#525252","en":"Allalla","ja":"アルラルラ","zh-Hans":"啊啦啦","zh-Hant":"啊啦啦"}
  ]},
  "1154": {height:900,mask:"masks/1154.png",
    original:"지구에서 3억5천만년을 살아온 바퀴벌레가 느닷없이 등장한 인간들에게 학살을 당했을 때 슈퍼 바퀴벌레는 인간을 원망하거나 복수를 생각하지 않았어요 다만 서로를 더 사랑했을 뿐... 하지만 인간은 마침내 그 사랑의 열매들을 박멸하는 것에 성공했지요. 사랑은 모든 것을 이겼지만, 인간의 적수가 되기엔 너무나, 너무나도 나약했답니다",
    lines:[
    {"x":26,"y":191,"width":408,"size":25,"en":"Cockroaches lived on Earth for 350 million\nyears. Humans appeared out of nowhere\nand slaughtered them.","ja":"地球で３億５千万年も生きてきた\nゴキブリが、突然現れた人間たちに\n虐殺されたとき、","zh-Hans":"蟑螂已经在地球上生活了三亿五千万年。\n有一天，人类突然出现，\n开始大肆屠杀它们。","zh-Hant":"蟑螂已經在地球上生活了三億五千萬年。\n有一天，人類突然出現，\n開始大肆屠殺牠們。"},
    {"x":265,"y":352,"width":68,"size":19,"angle":-33,"weight":700,"fill":"#414141","en":"SUPER","ja":"スーパー","zh-Hans":"超级","zh-Hant":"超級"},
    {"x":464,"y":188,"width":410,"size":22,"en":"The roaches didn’t resent the humans\nor even think of revenge.","ja":"ゴキブリたちは人間を恨みもせず、\n復讐も考えませんでした。","zh-Hans":"蟑螂们没有怨恨人类，\n也没想过要报仇。","zh-Hant":"蟑螂們沒有怨恨人類，\n也沒想過要報仇。"},
    {"x":26,"y":500,"width":408,"size":24,"en":"They just loved each other a little more…","ja":"ただ、もっと愛し合っただけ…","zh-Hans":"它们只是更加相爱了……","zh-Hant":"牠們只是更加相愛了……"},
    {"x":462,"y":498,"width":407,"size":23,"en":"But in the end, humans managed to wipe out\nthe fruits of that love.\nLove conquered all, but it was far,\nfar too weak to be a match for humankind.","ja":"でも人間はついに、その愛の結晶を\n根絶やしにすることに成功しました。\n愛はすべてに打ち勝ちましたが、\n人間と渡り合うにはあまりに、\nあまりにも弱かったのです。","zh-Hans":"可人类最终还是成功地把那些爱的结晶\n消灭得一干二净。\n爱战胜了一切，可要跟人类抗衡，\n爱实在是太、太脆弱了。","zh-Hant":"可是人類最後還是成功地把那些愛的結晶\n消滅得一乾二淨。\n愛戰勝了一切，可要跟人類抗衡，\n愛實在是太、太脆弱了。"}
  ]},
  "0026": {height:900,mask:"masks/0026.png",precompose:true,
    original:"두꺼운 옷 속에서 모자 뒤집어쓰고 겨울은 달팽이처럼 내 방을 짊어지고 다닐 수 있으니까 좋아요 @ 직장에서 일하면서도 @ 자기만의 방을 유지하는 법 인사를 안 한다. 사람들이 말도 안 걸기 때문에 자연스레 사회적 내 방이 만들어집니다 이 방 안에서 저는 오롯이 혼자만의 시간을 보낼 수 있는 것이죠 이 방법으로 저는 책을 만들었습니다",
    lines:[
    {"x":27,"y":181,"width":408,"size":24,"en":"I like winter. I can bundle up, pull my hood\nup and carry my room around on my back\nlike a snail.","ja":"冬が好きです。厚着してフードをかぶれば、\nカタツムリみたいに自分の部屋を背負って\n歩けますから。","zh-Hans":"我喜欢冬天。穿上厚衣服，戴上兜帽，\n就能像蜗牛一样，背着自己的房间\n到处走了。","zh-Hant":"我喜歡冬天。裹上厚外套，拉起帽子，\n就能像蝸牛一樣，背著自己的房間\n到處走了。"},
    {"x":232,"y":388,"width":406,"size":33,"align":"middle","weight":700,"en":"@ How to keep a room @\nof your own at work","ja":"＠ 職場でも自分だけの ＠\n部屋を保つ方法","zh-Hans":"@ 如何在上班时 @\n保有自己的房间","zh-Hant":"@ 如何在上班時 @\n保有自己的房間"},
    {"x":467,"y":190,"width":403,"size":34,"weight":700,"en":"Don’t say hi.","ja":"挨拶をしない。","zh-Hans":"不打招呼。","zh-Hant":"不打招呼。"},
    {"x":27,"y":492,"width":408,"size":24,"en":"Nobody even talks to me, so a room of my\nown forms around me, socially speaking.","ja":"誰も話しかけてこないので、自然と\n社会的な意味で自分の部屋ができます。","zh-Hans":"这样就没人跟我说话了，自然而然，\n我就有了一个社交意义上的私人房间。","zh-Hant":"這樣就沒人跟我說話了，自然而然，\n我就有了一間社交意義上的私人房間。"},
    {"x":27,"y":714,"width":408,"size":24,"en":"In that room I get to spend some time\nall to myself.","ja":"この部屋の中では、誰にも邪魔されず\n一人きりの時間を過ごせるのです。","zh-Hans":"在这个房间里，我可以完完全全地\n享受独处的时光。","zh-Hant":"在這個房間裡，我可以完完全全地\n享受獨處的時光。"},
    {"x":466,"y":493,"width":410,"size":25,"en":"That’s how I made a book.","ja":"こうして私は本を作りました。","zh-Hans":"我就是这样做出了一本书。","zh-Hant":"我就是這樣做出了一本書。"}
  ]},
  "0133": {height:900,mask:"masks/0133.png",
    original:"진정 부끄러워해야할 것은 내가 정말 좋아하는 것이 무엇인지 모른다는 거야 그저 공동체의 일반적인 취향을 좇아 사람들이 자기만의 취향을 영영 잃어 버릴까 걱정이 돼... 자신에 대해 잘 알고 확고한 취향이 있는 사람이 그만큼 매력적이지 나도 그렇게 되고 싶어 너 나름대로 확고한 취향이 있지 않아? 어 뭐 조금 그렇지ㅎ 매력 좆도 없는데? 더 같잖아",
    lines:[
    {"x":24,"y":167,"width":413,"size":23,"en":"What’s really embarrassing is not knowing\nwhat you actually like. I worry people will\njust go along with what everybody else likes\nand lose their own taste forever…\nThere’s something so charming about people\nwho know themselves and know exactly what\nthey like. I want to be like that.","ja":"本当に恥ずかしいのは、自分が本当は何を\n好きなのかわからないことだよ。みんな、\n周りの好みに合わせてばかりで、自分の好みを\n永遠に失っちゃうんじゃないかって心配で…\n自分をよく知ってて、好みがはっきりしてる人って\nそれだけで魅力的だよね。\n僕もそうなりたい。","zh-Hans":"真正该害臊的是，连自己到底喜欢什么\n都不知道。我担心大家一味迎合大众的\n口味，到头来永远失去自己的喜好……\n了解自己、清楚自己喜欢什么的人，\n光是这一点就够有魅力了。\n我也想成为那样的人。","zh-Hant":"真正該感到丟臉的，是連自己到底喜歡什麼\n都不知道。我怕大家一味迎合大眾的口味，\n到頭來永遠失去自己的喜好……\n了解自己、清楚自己喜歡什麼的人，\n光是這一點就很有魅力了。\n我也想成為那樣的人。"},
    {"x":469,"y":167,"width":405,"size":23,"en":"Don’t you know what you like, in your own way?","ja":"お前もわりと好みがはっきりしてない？","zh-Hans":"你自己不也挺有主见，知道喜欢什么吗？","zh-Hant":"你自己喜歡什麼，不也滿明確的嗎？"},
    {"x":26,"y":476,"width":398,"size":24,"en":"Well, yeah, a little. Heh.","ja":"え、まあ、ちょっとはね。へへ","zh-Hans":"呃，算是吧，嘿嘿","zh-Hant":"呃，算是有一點啦，嘿嘿"},
    {"x":877,"y":478,"width":400,"size":22,"align":"end","en":"Charming my ass. You’re even more pathetic.","ja":"魅力なんてクソもないよ？ 余計ダサいし。","zh-Hans":"你有个屁的魅力。更他妈可笑了。","zh-Hant":"你有個屁的魅力。反而更可笑。"}
  ]},
  "0142": {height:900,mask:"masks/0142.png",
    original:"난 한동안 내가 주인공이 아니란 사실을 받아들이기가 너무 힘들었어. 누가 자꾸 날 밀어내는 것만 같고.. 근데 결국은 인정하게 되더라ㅎ 그러니까 오히려 마음이 편하던데. 넌 어때? 나는 감히 그런 생각을 해본 적이 없는데... 난 내가 어디서나 배경 같은 거라고 생각했어 내가 혼자인 건 남들 방해하지 못하게 격리시켜놓은 거구.. 아 넌 그렇겠네ㅋㅋ 니가 부럽다 야ㅠ",
    lines:[
    {"x":28,"y":173,"width":408,"size":23,"en":"For a long time I couldn’t take the fact that\nI wasn’t the main character. It felt like someone\nkept pushing me out of the way…","ja":"自分が主人公じゃないってことが、しばらく\nどうしても受け入れられなくてさ。\n誰かにずっと押しのけられてるみたいで…","zh-Hans":"有段时间我实在没法接受自己不是主角。\n老觉得有人在把我往一边挤……","zh-Hant":"有一陣子我真的沒辦法接受自己不是主角。\n總覺得有人一直把我擠到一邊去……"},
    {"x":466,"y":173,"width":406,"size":23,"en":"But I finally came to terms with it, heh.\nIt was kind of a relief. What about you?","ja":"でも結局、認められたんだよね、へへ。\nそしたら逆に楽になってさ。お前は？","zh-Hans":"不过最后还是认了，嘿嘿。\n这么一来反倒轻松了。你呢？","zh-Hant":"不過最後還是接受了，嘿嘿。\n這樣反而輕鬆多了。你呢？"},
    {"x":27,"y":482,"width":409,"size":22,"en":"I’d never have dared to think I was…\nI always figured I was part of the scenery\nwherever I went. That they kept me on my own\nso I wouldn’t get in anybody’s way…","ja":"そんなこと、恐れ多くて考えたこともないよ…\n僕なんてどこにいても背景みたいなものだと\n思ってた。僕が一人なのも、みんなの邪魔を\nしないように隔離されてるからで…","zh-Hans":"我哪敢那么想啊……我一直觉得，\n我到哪儿都只是个背景。\n我之所以总是一个人，是因为他们把我\n隔离起来了，免得我碍别人的事……","zh-Hant":"我哪敢這麼想啊……我一直覺得，\n我到哪裡都只是個背景。\n我之所以總是一個人，是因為他們把我\n隔離起來了，免得我妨礙別人……"},
    {"x":465,"y":482,"width":211,"size":22,"en":"Oh, yeah, you would lol\nMan, I envy you T_T","ja":"ああ、お前はそうかもなｗ\nいいなあ、お前（泣）","zh-Hans":"啊，你倒也是哈哈\n真羡慕你啊呜呜","zh-Hant":"啊，你的話也是啦哈哈\n好羨慕你喔嗚嗚"}
  ]},
  "0209": {height:900,mask:"masks/0209.png",
    original:"인생 꿀팁 1. 자존감이 낮으시다구요? 스스로를 사랑하세요~ 자신을 사랑할 이유는 아주아주 많아요 아무거나 골 라 골 라ㅋㅋ 2. 가난하시다구요? 열심히 일해서 돈을 버세요~ 돈벌기처럼 쉬운 게 또 있을까요?ㅋㅋ 아무데나 가서 일만 하면 돈이 짠~ 이 두 가지만 기억하시면 인생이 좆밥처럼 쉬워집니다 설마 이것도 어렵다고 못하시는 분은 없겠죠~? ㅋㅋ",
    lines:[
    {"x":32,"y":198,"width":386,"size":49,"weight":700,"en":"Life Hacks","ja":"人生の裏ワザ","zh-Hans":"人生小妙招","zh-Hant":"人生小撇步"},
    {"x":469,"y":177,"width":400,"size":24,"en":"1. Low self-esteem?\nJust love yourself~","ja":"1. 自己肯定感が低い？\n自分を愛しましょう〜","zh-Hans":"1. 自尊心低？\n爱自己就好啦～","zh-Hant":"1. 自尊心很低嗎？\n那就愛自己呀～"},
    {"x":470,"y":337,"width":216,"size":23,"en":"There are sooo many\nreasons to love yourself.\nTake your pick, any one\nwill do lol","ja":"自分を愛する理由なら\nい〜っぱいありますよ。\nどれでも好きなのを\nどうぞどうぞｗｗ","zh-Hans":"爱自己的理由\n多得不得了，\n随便挑，随便选\n哈哈","zh-Hant":"愛自己的理由\n多得不得了，\n隨便挑、隨便選\n哈哈"},
    {"x":28,"y":484,"width":406,"size":25,"en":"2. Poor?\nWork hard and make money~","ja":"2. 貧乏なんですか？\n頑張って働いて稼ぎましょう〜","zh-Hans":"2. 您很穷？\n努力工作赚钱呀～","zh-Hant":"2. 您很窮嗎？\n努力工作賺錢呀～"},
    {"x":209,"y":636,"width":223,"size":24,"en":"What could be easier than\nmaking money? lol\nJust go work anywhere\nand poof! Money~","ja":"お金を稼ぐより簡単なこと\nなんてあります？ｗｗ\nどこでもいいから働けば\nほら、お金がジャーン！","zh-Hans":"还有比赚钱更容易的\n事吗？哈哈\n随便找个地方干点活，\n当当～钱来啦！","zh-Hant":"還有比賺錢更容易的\n事嗎？哈哈\n隨便找個地方做點事，\n噹噹～錢來啦！"},
    {"x":468,"y":488,"width":404,"size":24,"en":"Remember these two tips and life gets\nso fucking easy!","ja":"この２つさえ覚えておけば、人生なんて\nクッソ楽勝です！","zh-Hans":"只要记住这两条，人生就他妈的\n简单透了！","zh-Hant":"只要記得這兩招，人生就他媽的\n簡單到爆！"},
    {"x":468,"y":710,"width":405,"size":24,"en":"Surely none of you find even that too hard,\nriiiight? lol","ja":"まさか、これすら難しくてできない人は\nいませんよね〜？ｗｗ","zh-Hans":"不会有人连这都嫌难，做不到吧～？\n哈哈","zh-Hant":"該不會有人連這都嫌難、做不到吧～？\n哈哈"}
  ]},
  "0232": {height:900,mask:"masks/0232.png",
    original:"어느 날 필리글러 신부는 교실에 들어서자마자 학생들 하나하나에게 다음과 같이 질문했다. \"너는 죽은 후에 어떤 사람으로 기억되고 싶으냐?\" 자신이 죽는다는 사실을 꿈에도 생각해보지 않은 소년들은 아무도 그 질문에 대답하지 못했다. \"죽어서도 남들 눈치를 봐야 되나요?\" \"그렇다.\" 학생들은 죽은 뒤까지도 남들 눈치 볼 생각에 벌써 신이 났습니다.",
    lines:[
    {"x":28,"y":185,"width":409,"size":23,"en":"One day, the moment Father Pfliegler\nwalked into the classroom, he asked\neach student in turn,","ja":"ある日、フリーグラー神父は教室に入るなり、\n生徒一人ひとりにこう尋ねた。","zh-Hans":"有一天，弗利格勒神父一走进教室，\n就挨个问每一位学生：","zh-Hant":"有一天，弗利格勒神父一走進教室，\n就一個一個問班上的學生："},
    {"x":28,"y":366,"width":171,"size":21,"en":"“What kind of person\ndo you want to be\nremembered as\nafter you die?”","ja":"「死んだあと、\nどんな人間だったと\n人に覚えていて\nほしいかね？」","zh-Hans":"“你死后，希望\n大家记得你是个\n什么样的人？”","zh-Hant":"「你死後，希望\n大家記得你是個\n什麼樣的人？」"},
    {"x":466,"y":185,"width":407,"size":24,"en":"None of the boys could answer. It had never\ncrossed their minds, even in their wildest\ndreams, that they would die.","ja":"自分が死ぬなんて夢にも思ったことのない\n少年たちは、誰一人その問いに\n答えられなかった。","zh-Hans":"这些男孩做梦也没想过自己会死，\n没有一个人答得上来。","zh-Hant":"這些男孩做夢也沒想過自己會死，\n沒有一個人答得出來。"},
    {"x":28,"y":497,"width":406,"size":24,"en":"“Do we still have to worry about what\npeople think of us when we’re dead?”","ja":"「死んでからも人の顔色を\nうかがわなきゃいけないんですか？」","zh-Hans":"“死了以后还得看别人脸色吗？”","zh-Hant":"「死了以後還得看別人臉色嗎？」"},
    {"x":467,"y":497,"width":139,"size":24,"en":"“Yes.”","ja":"「そうだ。」","zh-Hans":"“是的。”","zh-Hant":"「沒錯。」"},
    {"x":466,"y":715,"width":410,"size":21,"en":"The boys were thrilled. Even after death they’d\nget to worry about what everyone thought of them.","ja":"死んでからも人の顔色をうかがえると思うと、\n生徒たちはもうわくわくしてきました。","zh-Hans":"一想到死了以后还能看别人脸色，\n学生们已经兴奋起来了。","zh-Hant":"一想到死了以後還能看別人臉色，\n學生們已經興奮起來了。"}
  ]},
  "0270": {height:900,mask:"masks/0270.png",
    original:"요는 자아는 항상 분열되어있다는 것입니다 우린 이걸 조금 더 분리시켜주기만 하면 되는 거예요 예를 들면, 쓸모없고 무기력한 나지만 억지로 힘들게 삶을 살아가는 게 아니라 쓸모없고 무기력한 나를 잡아끌고 늠름한 내가 인생을 살아주는 것이죠 마찬가지로 스스로를 사랑하라는 말도 이 맥락으로 이해를 해야 합니다 최대한 잡아 찢으세요",
    lines:[
    {"x":25,"y":177,"width":413,"size":24,"en":"The point is, the self is always split.\nAll we have to do is pull the two halves\na little farther apart.","ja":"要するに、自我は常に分裂しているんです。\n私たちはそれをもう少し\n引き離してやればいいんですよ。","zh-Hans":"说白了，自我一直都是分裂的。\n我们只需要把它们再拉开一点。","zh-Hant":"簡單來說，自我一直都是分裂的。\n我們只要把兩邊再拉開一點就行了。"},
    {"x":465,"y":177,"width":406,"size":24,"en":"For instance, why should useless, listless me\nhave to force myself through life?","ja":"たとえば、役立たずで無気力な私が、\n無理して苦労しながら生きるんじゃなくて、","zh-Hans":"比方说，我又没用又没干劲，\n与其逼着这样的自己辛辛苦苦地活，","zh-Hant":"比方說，我又沒用又沒幹勁，\n與其逼著這樣的自己辛辛苦苦地活，"},
    {"x":26,"y":488,"width":406,"size":22,"en":"Strong, dashing me can live my life for me,\ndragging useless, listless me along.","ja":"凛々しい私が、役立たずで無気力な私を\n引きずって、代わりに人生を生きてくれるんです。","zh-Hans":"不如让那个威风凛凛的我，拖着没用又没干劲的我，\n替我过完这一生。","zh-Hant":"不如讓那個威風凜凜的我，拖著沒用又沒幹勁的我，\n替我過完這一生。"},
    {"x":465,"y":488,"width":409,"size":23,"en":"That’s also how you should understand\nthe words “love yourself.”\nTear yourself as far apart as you can.","ja":"「自分を愛しなさい」という言葉も、\n同じ文脈で理解してください。\n力いっぱい引き裂いてください。","zh-Hans":"“爱自己”这句话也得这么理解。\n抓紧了，能撕多开就撕多开。","zh-Hant":"「愛自己」這句話也得這麼理解。\n抓緊了，能撕多開就撕多開。"}
  ]},
  "0333": {wordless:true,original:"",lines:[],
    transcript:{"ko":"말없이 앞을 보던 얼굴에 주먹이 연달아 날아든다. 마지막 컷에서 얼굴은 푹 패인 채 웃고 있다.","en":"A figure stares ahead. Punches rain down on the face. In the last panel, the face caves in at the top and smiles.","ja":"正面を向いた顔に次々と拳が飛んでくる。最後のコマでは、上から大きくへこんだ顔が笑っている。","zh-Hans":"一个人直视前方。拳头接连打在脸上。最后一格，那张脸从上方凹了下去，笑了。","zh-Hant":"一個人直視前方。拳頭接連打在臉上。最後一格，那張臉從上方凹了下去，笑了。"}},
  "0354": {height:900,mask:"masks/0354.png",
    original:"얼마나 보잘것없든 지금 내가 가진 것에 만족하고 현재에 충실한 게 최고의 행복이라는 걸 깨달았어 부럽다 나도 이렇게 어정쩡하게 말고 차라리 너처럼 태어났으면 그냥 아예 감히 욕심 갖지도 못하고 만족하며 살았을 텐데 부자가 천국이 낙타가 바늘귀가 어쩌고 하는 소리가 다 그런 의미였나봐 가질수록 행복하기가 힘드네 에효... 쯧쯧 도리도리",
    lines:[
    {"x":26,"y":176,"width":409,"size":23,"en":"I’ve realized the greatest happiness is being\ncontent with what little I have and living in\nthe moment.","ja":"今あるものがどんなにささやかでも、\nそれに満足して今を精いっぱい生きるのが\nいちばんの幸せだって気づいたんだ。","zh-Hans":"我想通了。手里这点东西再微不足道，\n只要能知足，好好活在当下，\n就是最大的幸福。","zh-Hant":"我想通了。手上這點東西再微不足道，\n只要能知足，好好活在當下，\n就是最大的幸福。"},
    {"x":465,"y":176,"width":408,"size":22,"en":"I’m jealous. I was born somewhere in the middle.\nIf I’d been born like you instead, I’d never even\ndare want anything more. I could’ve been\ncontent too.","ja":"いいなあ。僕もこんな中途半端じゃなくて、\nいっそ君みたいに生まれてたら、はなから\n欲を出す気も起こせずに、満足して\n暮らせただろうなあ。","zh-Hans":"真羡慕你。我要是生下来就像你一样，\n也不用像现在这样不上不下的，根本就\n不敢有半点奢望，早就知足了。","zh-Hant":"真羨慕你。我要是一出生就像你一樣，\n也不用像現在這樣不上不下的，根本就\n不敢有半點奢望，早就知足了。"},
    {"x":26,"y":484,"width":409,"size":22,"en":"Guess that’s what all that stuff about rich men\nand heaven and camels and needles meant.\nThe more you have, the harder it is to be happy.","ja":"金持ちが天国にとか、ラクダが針の穴をとか、\nあれってそういう意味だったんだね。\n持ってれば持ってるほど幸せになるのが難しいよ。","zh-Hans":"什么富人上天堂啦，骆驼穿针眼啦，\n原来说的都是这个意思吧。\n拥有得越多，就越难幸福啊。","zh-Hant":"什麼有錢人上天堂啦，駱駝穿針眼啦，\n原來講的都是這個吧。\n擁有得越多，就越難幸福啊。"},
    {"x":875,"y":483,"width":123,"size":22,"align":"end","en":"Sigh… Tsk tsk.","ja":"はぁ… やれやれ","zh-Hans":"唉……啧啧","zh-Hant":"唉……嘖嘖"},
    {"x":875,"y":714,"width":66,"size":15,"align":"end","en":"shake shake","ja":"ふるふる","zh-Hans":"摇头","zh-Hant":"搖頭"}
  ]},
  "0537": {height:900,mask:"masks/0537.png",
    original:"나에게서 우울을 빼면 뭐가 남을까 탁,. 타닥 .. 내가 가진 것은 이 지독하고 깊은 우울뿐인데... 빈껍데기... 사체... 탁탁 . , 탁.. 친구야 나는 그렇게 생각하지 않아 탁탁 더 이상 이런 글을 쓰지 않게 되는 것. 그것만으로도 아주 많은 의미가 있는 게 아닐까? 탁...",
    lines:[
    {"x":27,"y":175,"width":410,"size":24,"en":"Without my depression, what’s left of me?","ja":"僕から憂鬱を引いたら何が残るんだろう","zh-Hans":"从我身上减去抑郁，还能剩下什么呢","zh-Hant":"從我身上減去憂鬱，還能剩下什麼呢"},
    {"x":103,"y":266,"width":145,"size":24,"en":"tap, taptap…","ja":"カタ、カタッ…","zh-Hans":"嗒，嗒嗒……","zh-Hant":"喀，喀喀……"},
    {"x":465,"y":175,"width":407,"size":23,"en":"All I have is this awful, fathomless depression…\nAn empty shell… A corpse…","ja":"僕にはこのひどく深い憂鬱しかないのに…\n抜け殻… 死骸…","zh-Hans":"我有的就只有这深不见底的可怕抑郁……\n一具空壳……一具尸体……","zh-Hant":"我有的就只有這深不見底的可怕憂鬱……\n一具空殼……一具屍體……"},
    {"x":531,"y":268,"width":156,"size":24,"en":"tap tap, tap…","ja":"カタカタ、カタ…","zh-Hans":"嗒嗒，嗒……","zh-Hant":"喀喀，喀……"},
    {"x":27,"y":486,"width":410,"size":24,"en":"Hey, buddy, I don’t see it that way.","ja":"なあ、僕はそうは思わないよ","zh-Hans":"朋友，我倒不这么想","zh-Hant":"朋友，我倒不這麼想"},
    {"x":245,"y":577,"width":100,"size":24,"en":"tap tap","ja":"カタカタ","zh-Hans":"嗒嗒","zh-Hant":"喀喀"},
    {"x":465,"y":486,"width":410,"size":23,"en":"You’d stop writing stuff like this.\nWouldn’t that alone mean a whole lot?","ja":"こういう文章をもう書かなくなる。\nそれだけでも、すごく意味があるんじゃない？","zh-Hans":"你就不会再写这种东西了。\n光是这一点，不就已经很有意义了吗？","zh-Hant":"你就不會再寫這種東西了。\n光是這一點，不就已經很有意義了嗎？"},
    {"x":870,"y":603,"width":89,"size":25,"align":"end","en":"tap…","ja":"カタ…","zh-Hans":"嗒……","zh-Hant":"喀……"}
  ]},
  "0550": {height:900,mask:"masks/0550.png",
    original:"세상과의 불화에 언어화로 대응하면, 의식과 세계 사이에 놓인 그 격자를 통과한 조각난 도트이미지로 인식하게 되니까요 마치 우리가 도시를 세우고 그 안에서 나가지 않는 것처럼 스스로를 가두는 방식으로 대응하는 것입니다 그럼 세상을 아무 매개 없이 직접 대면할 수가 있나? 그건 인간이 야생에서 살 수 있냐는 말과 비슷한 것 같습니다 아무도 원하지 않죠",
    lines:[
    {"x":26,"y":185,"width":409,"size":21,"en":"When we’re at odds with the world and put it\ninto words, we see it as a fragmented image\nof dots, filtered through the grid between\nour minds and the world.","ja":"世界との不和を言葉にすることで対処すると、\n意識と世界の間にある格子を通して、\n世界をばらばらのドット絵として\n認識することになるからです。","zh-Hans":"当我们和世界格格不入，试着用语言来应对，\n我们看到的世界就穿过了意识与世界之间的\n那层网格，成了一幅支离破碎的\n点阵图。","zh-Hant":"當我們和世界格格不入，試著用語言來應對，\n我們看到的世界就穿過了意識與世界之間的\n那層格子，成了一幅支離破碎的\n點陣圖。"},
    {"x":466,"y":187,"width":406,"size":24,"en":"We cope by shutting ourselves in.\nIt’s like the way we build cities and then\nnever venture outside them.","ja":"自分を閉じ込めることで対処するわけです。\n私たちが都市を築いて、その中から\n出ていかないのと同じように。","zh-Hans":"我们应对的方式，就是把自己关起来。\n就像我们建起城市，然后再也不出去。","zh-Hant":"我們應對的方式，就是把自己關起來。\n就像我們蓋起城市，然後再也不出去。"},
    {"x":26,"y":497,"width":409,"size":22,"en":"So can we face the world directly, with\nnothing in between? I think that’s a bit like\nasking if humans can live in the wild.","ja":"では、何も介さずに世界と直接向き合えるのか？\nそれは人間が野生で暮らせるかと\n聞くようなものだと思います。","zh-Hans":"那么，人能不借助任何媒介，直接面对世界吗？\n我觉得这就好比问，人能在野外生活吗？","zh-Hant":"那麼，人能不透過任何媒介，直接面對世界嗎？\n我覺得這就好比問，人能在野外生活嗎？"},
    {"x":465,"y":498,"width":405,"size":25,"en":"Nobody wants to.","ja":"誰も望んでいませんよ。","zh-Hans":"没人想。","zh-Hant":"沒人想。"}
  ]},
  "0593": {height:900,mask:"masks/0593.png",
    original:"내가 퍼즐을 다 맞추면 하고 싶은 거는. 그러니까 그 개미들이 어디로 가는지 알게 된 뒤에 하고 싶은 거는 그것들을 다 밟아 죽여버리는 거야 도미노처럼? 하지만 그것처럼 애초에 무너트릴 생각으로 하는 게 아니라 죽기 전까지도 삶에 의미가 있다고 믿는 사람처럼 그리고 그렇게 멋지게 무너져내리는 게 아니라 역겹게 다 의미를 잃어버리는 거야",
    lines:[
    {"x":27,"y":181,"width":410,"size":24,"en":"What I want to do when I finish the puzzle.\nI mean, once I find out where all those ants\nare going, what I want to do is","ja":"パズルが完成したらやりたいこと。\nつまり、あのアリたちがどこへ行くのか\nわかったら、僕がやりたいのは","zh-Hans":"等我拼完拼图，我想做的事。\n我是说，等我弄清楚那些蚂蚁要去哪里，\n我想做的就是","zh-Hant":"等我拼完拼圖，我想做的事。\n我是說，等我弄清楚那些螞蟻要去哪裡，\n我想做的就是"},
    {"x":466,"y":181,"width":410,"size":24,"en":"stomp every last one of them to death.","ja":"あいつらを一匹残らず踏み殺すことだよ","zh-Hans":"把它们一只不剩地全踩死。","zh-Hant":"把牠們一隻不剩地全踩死。"},
    {"x":28,"y":491,"width":407,"size":21,"en":"Like dominoes? Except with dominoes you\nplan to knock them down from the start.\nI’d be like someone who believes life has\nmeaning right up to the moment they die.","ja":"ドミノ倒しみたいに？ でもあれみたいに\n最初から倒すつもりでやるんじゃなくて、\n死ぬ間際まで人生には意味があるって\n信じてる人みたいに","zh-Hans":"像多米诺骨牌？可摆骨牌打从一开始\n就是为了推倒它。我呢，要像那种\n直到临死前都还相信人生有意义的人\n一样。","zh-Hant":"像排骨牌嗎？可是排骨牌打從一開始\n就是為了推倒它。我呢，要像那種\n直到臨死前都還相信人生有意義的人\n一樣。"},
    {"x":465,"y":493,"width":409,"size":24,"en":"And it won’t all come tumbling down in\nsome gorgeous cascade. It’ll all just lose\nits meaning. It’ll be disgusting.","ja":"それに、あんなふうに見事に崩れるんじゃない。\n何もかも吐き気がするほど\n意味をなくしてしまうんだ。","zh-Hans":"而且也不会像骨牌那样倒得那么漂亮。\n一切都会失去意义，恶心得让人想吐。","zh-Hant":"而且也不會像骨牌那樣倒得那麼漂亮。\n一切都會失去意義，噁心得讓人想吐。"}
  ]},
  "0812": {wordless:true,original:"",lines:[],
    transcript:{"ko":"앞 세 컷은 텅 비었다. 마지막 컷 오른쪽 아래에 수동 팔레트 트럭 한 대가 있다.","en":"The first three panels are empty. A hand pallet truck sits in the bottom right of the last panel.","ja":"最初の３コマは真っ白。最後のコマの右下に、ハンドリフトが１台だけある。","zh-Hans":"前三格一片空白。最后一格的右下角有一辆手动托盘搬运车。","zh-Hant":"前三格一片空白。最後一格的右下角有一台手動油壓拖板車。"}},
  "0972": {wordless:true,original:"",lines:[],
    transcript:{"ko":"말없이 앞을 보던 얼굴에 주먹이 연달아 날아든다. 마지막 컷에서 얼굴은 푹 패인 채 웃고 있다.","en":"A figure stares ahead. Punches rain down on the face. In the last panel, the face caves in at the top and smiles.","ja":"正面を向いた顔に次々と拳が飛んでくる。最後のコマでは、上から大きくへこんだ顔が笑っている。","zh-Hans":"一个人直视前方。拳头接连打在脸上。最后一格，那张脸从上方凹了下去，笑了。","zh-Hant":"一個人直視前方。拳頭接連打在臉上。最後一格，那張臉從上方凹了下去，笑了。"}},
  "1085": {height:900,mask:"masks/1085.png",
    original:"어디로 도망치고 싶다는 생각을 자꾸 했는데 이미 도망쳐나온 걸 잊고 있었다 직장에서는 몸만 적당히 움직여서 그날 주어진 일만 하고 나오면 되고 (잡히거나 걸려넘어져 뒤질 순 없으니까) 여긴 내 미래에 대해 걱정하는 사람도 없다 남들처럼 내가 마주하고 있는 것도 없고 그렇게 생각하니까 좀 편했다 도망치는 중이라는 걸 잊으면 큰일나겠다고도 생각했다",
    lines:[
    {"x":26,"y":185,"width":408,"size":23,"en":"I kept thinking I wanted to run away somewhere.\nI’d forgotten I already had.","ja":"どこかへ逃げたいとずっと思ってたけど、\nもう逃げ出した後だってことを忘れてた。","zh-Hans":"我老想着要逃到什么地方去，\n却忘了自己早就逃出来了。","zh-Hant":"我老想著要逃到什麼地方去，\n卻忘了自己早就逃出來了。"},
    {"x":464,"y":185,"width":408,"size":23,"en":"At work I just keep moving, do what I’m given\nfor the day and go home. (Can’t let them catch\nme, or trip and fucking die.)","ja":"職場では適当に体を動かして、その日\n与えられた仕事だけして帰ればいい。\n（捕まったり転んでくたばったりはできないし）","zh-Hans":"上班时随便动动身子，干完当天分给我的活\n就能走了。（总不能被逮住，或者绊一跤\n就他妈摔死吧）","zh-Hant":"上班時稍微動動身體，把當天分給我的活\n做完就能走了。（總不能被逮到，或是絆一跤\n就他媽摔死吧）"},
    {"x":26,"y":496,"width":408,"size":22,"en":"Nobody here worries about my future, either.\nUnlike everybody else, I’ve got nothing\nto face.","ja":"ここには僕の将来を心配する人もいない。\nみんなと違って、僕には向き合ってるものも\n何もない。","zh-Hans":"这里也没人操心我的将来。\n别人都有要面对的东西，我却什么都没有。","zh-Hant":"這裡也沒人操心我的將來。\n別人都有要面對的東西，我卻什麼都沒有。"},
    {"x":464,"y":496,"width":410,"size":22,"en":"That thought put me a little more at ease.\nI also thought how much trouble I’d be in\nif I forgot I was still on the run.","ja":"そう思うと少し楽になった。\nまだ逃げてる最中だってことを忘れたら\n大変なことになる、とも思った。","zh-Hans":"这么一想，我轻松了点。又想，\n要是忘了自己还在逃，可就糟了。","zh-Hant":"這麼一想，我輕鬆了點。又想，\n要是忘了自己還在逃，可就糟了。"}
  ]},
  "1110": {height:900,mask:"masks/1110.png",
    original:"님들아 혐규만화2권 나왔으니까 좀 사주라고요 ㅠ 시발 에코백도 이제 나도 멋쟁이힙스터 존나 너무한 거 아니냐 진짜ㅠ 혐규 너무 안 팔려서 감기 걸렸습니다~!",
    lines:[
    {"x":28,"y":181,"width":408,"size":25,"en":"Guys, Hyeomgyu Comics Vol. 2 is out!\nPlease buy a copy T_T","ja":"みんな、ヒョムギュ漫画の２巻出たから\n買ってよぉ（泣）","zh-Hans":"各位，Hyeomgyu 漫画第2卷出了，\n就买一本吧呜呜","zh-Hant":"各位，Hyeomgyu 漫畫第2集出了，\n就買一本嘛嗚嗚"},
    {"x":469,"y":183,"width":401,"size":25,"en":"Fuck, the tote bag too.","ja":"くそっ、トートバッグもだよ","zh-Hans":"操，帆布袋也买啊","zh-Hant":"幹，帆布袋也買一下啦"},
    {"x":713,"y":233,"width":158,"size":22,"en":"Now I’m a cool\nhipster too.","ja":"これで僕も\nおしゃれな\nヒップスター","zh-Hans":"这下我也是个\n时髦文青了","zh-Hant":"這下我也是個\n時髦文青了"},
    {"x":28,"y":492,"width":406,"size":25,"en":"This is so fucking mean, seriously T_T","ja":"マジでひどすぎんだろ、クソッ（泣）","zh-Hans":"你们他妈也太过分了吧，真的呜呜","zh-Hant":"你們他媽也太過分了吧，真的嗚嗚"},
    {"x":207,"y":571,"width":62,"size":13,"angle":21,"fill":"#444","en":"Hyeomgyu","ja":"ヒョムギュ","zh-Hans":"Hyeomgyu","zh-Hant":"Hyeomgyu"},
    {"x":468,"y":491,"width":405,"size":24,"en":"Sales were so bad I caught a cold~!","ja":"あまりに売れなくて風邪ひきました〜！","zh-Hans":"卖得太差，我都感冒了～！","zh-Hant":"賣得太差，我都感冒了～！"}
  ]},
  "1122": {wordless:true,original:"",lines:[],
    transcript:{"ko":"두 사람이 가까이 다가간다. 두 사람의 머리가 한 컷씩을 가득 채운다. 마지막 컷에서 둘이 꼭 끌어안고 있다.","en":"Two figures draw close. Their heads fill the panels. In the last panel they hold each other tight.","ja":"二人が近づく。二人の頭がそれぞれコマいっぱいに映り、最後のコマでぎゅっと抱き合う。","zh-Hans":"两个人慢慢靠近。两颗脑袋各占满一格。最后一格，两人紧紧拥抱。","zh-Hant":"兩個人慢慢靠近。兩顆腦袋各占滿一格。最後一格，兩人緊緊擁抱。"}},
  "1124": {wordless:true,original:"",lines:[],
    transcript:{"ko":"벌린 입에서 검은 줄기가 아래 칸까지 쏟아진다. 마지막 칸에는 바닥을 덮은 검은 흔적만 남는다.","en":"A black stream pours from an open mouth into the panel below. In the last panel only a black pool remains.","ja":"大きく開いた口から黒いものが下のコマまで流れ落ちる。最後のコマには黒い水たまりだけが残る。","zh-Hans":"一道黑流从张大的嘴里倾泻到下方的格子里。最后一格只剩下地上黑乎乎的一摊。","zh-Hant":"一道黑流從張大的嘴裡傾瀉到下方的格子裡。最後一格只剩下地上黑漆漆的一灘。"}},
  "1140": {height:900,mask:"masks/1140.png",
    original:"우리는 거대한 무의미와 그 주위를 둘러싸고 도는 수많은 기억들로 구성됩니다 과학자들이 오랜 관측과 연구를 통해 밝혀내기 전까진 아무도 몰랐죠 파괴적인 니힐리즘일 뿐이라고 생각했던 그 무의미가 사실 우리 삶의 중심이자 우리 삶을 형성하는 주체였다는 것을 마치 그 공허함을 숨기려고 온갖 별들을 만들어 주위를 빙글빙글 돌게 하는 것처럼요",
    lines:[
    {"x":27,"y":181,"width":409,"size":24,"en":"We’re made of one vast expanse of\nmeaninglessness and countless memories\norbiting it.","ja":"私たちは巨大な無意味と、その周りを回る\n無数の記憶からできています。","zh-Hans":"构成我们的，是一团巨大的无意义，\n和围绕它旋转的无数记忆。","zh-Hant":"構成我們的，是一團巨大的無意義，\n和繞著它旋轉的無數記憶。"},
    {"x":464,"y":178,"width":411,"size":22,"en":"It took scientists years of observation and\nresearch to find out. Nobody knew that this\nvoid we’d dismissed as mere destructive\nnihilism","ja":"科学者たちが長年の観測と研究で突き止めるまで、\n誰も知りませんでした。破壊的なニヒリズムに\nすぎないと思われていた、あの無意味こそが","zh-Hans":"科学家经过多年的观测和研究才揭开谜底。\n那团无意义，大家只当它是一种破坏性的\n虚无主义。谁也没想到，它","zh-Hant":"科學家經過多年的觀測和研究才揭開謎底。\n那團無意義，大家只當它是一種破壞性的\n虛無主義。誰也沒想到，它"},
    {"x":28,"y":492,"width":405,"size":24,"en":"was the very center of our lives,\nthe very thing that gave them shape.","ja":"実は私たちの人生の中心であり、\n人生そのものを形作っていたのです。","zh-Hans":"其实正是我们生命的中心，\n也是塑造我们生命的主体。","zh-Hant":"其實正是我們生命的中心，\n也是塑造我們生命的主體。"},
    {"x":465,"y":489,"width":407,"size":22,"en":"As if to hide its emptiness, it makes stars\nof every kind and sends them spinning\nround and round.","ja":"まるでその空虚さを隠そうと、いろんな星を\n作って、自分の周りをぐるぐる回している\nみたいに。","zh-Hans":"就好像它为了掩饰自己的空虚，\n造出各式各样的星星，让它们围着自己\n转啊转。","zh-Hant":"就好像它為了掩飾自己的空虛，\n造出各式各樣的星星，讓它們繞著自己\n轉呀轉。"}
  ]},
  "1147": {height:900,mask:"masks/1147.png",
    original:"어릴 때부터 팽이치기를 통해 인생을 배우며 정신을 수양하는 우리 민족의 전통은 먼 삼국시대까지 거슬러 올라간다고 합니다 마음의 평화, 그 완벽한 균형이란 오직 끝이 없는 채찍질을 통해서만 이루어지는 것이고 내면을 향한 침잠은 죽음이다 라는, 작고 가벼운 팽이에서 오는 크고 무거운 가르침 지금의 사회를 맞이할 준비는 이미 1,300년 전에 끝나있었던 것입니다",
    lines:[
    {"x":26,"y":177,"width":411,"size":22,"en":"They say Korean children have learned about\nlife and trained their minds by whipping tops\never since the Three Kingdoms period.","ja":"幼い頃からコマを鞭で打ち、人生を学び、\n精神を鍛える。わが国のこの伝統は、\n遠く三国時代にまでさかのぼるといいます。","zh-Hans":"我们民族有个传统，从小就靠抽陀螺\n领悟人生、磨炼心性。据说这可以一直\n追溯到遥远的三国时代。","zh-Hant":"我們民族有個傳統，從小就靠抽陀螺\n領悟人生、磨練心性。據說這可以一直\n追溯到遙遠的三國時代。"},
    {"x":465,"y":178,"width":406,"size":24,"en":"Peace of mind, that perfect balance,\ncan only be achieved through a whipping\nthat never stops.","ja":"心の平穏、あの完璧なバランスは、\n絶え間なく鞭を打ち続けてこそ\n得られるもの。","zh-Hans":"内心的平静，那种完美的平衡，\n唯有靠永无止境的鞭打才能实现。","zh-Hant":"內心的平靜，那種完美的平衡，\n唯有靠永無止境的鞭打才能實現。"},
    {"x":28,"y":488,"width":406,"size":23,"en":"To sink into yourself is to die.\nSuch a big, weighty lesson from such\na small, light top.","ja":"自分の内に沈み込むことは死である。\n小さくて軽いコマが教えてくれる、\n大きくて重い教訓です。","zh-Hans":"沉入内心便是死亡。\n小小一枚轻飘飘的陀螺，\n教给我们的道理却如此重大、沉重。","zh-Hant":"沉入內心便是死亡。\n小小一顆輕飄飄的陀螺，\n教給我們的道理卻如此重大、沉重。"},
    {"x":466,"y":489,"width":405,"size":24,"en":"We were ready for today’s society\n1,300 years ago.","ja":"今の社会を迎える準備は、もう\n千三百年前に整っていたのです。","zh-Hans":"原来早在一千三百年前，我们就已经\n做好了迎接当今社会的准备。","zh-Hant":"原來早在一千三百年前，我們就已經\n做好了迎接當今社會的準備。"}
  ]},
  "1181": {height:900,mask:"masks/1181.png",
    original:"자존감을 높이기 위해 스스로의 1을 칭찬하다가 상대의 5를 보면 어떻게 해야 하나요? 형평성을 위해 5배로 칭찬해줘야 할까요? 음 그건 마치 달팽이가 자기 기어가는 거 칭찬하다가 새 날아가는 걸 칭찬해주는 거나 비슷한 거죠 해봤자 새한테는 안 들려요 자존감 낮은 새는 보내고 자신은 자존감이 높은 달팽이가 되면 되는 겁니다 절대 이기적인 것이 아니에요",
    lines:[
    {"x":28,"y":171,"width":408,"size":22,"en":"Say I’m praising myself for my 1 to build up\nmy self-esteem. What if I see someone else’s 5?\nTo be fair, should I give them five times\nas much praise?","ja":"自己肯定感を高めようと自分の１を褒めてて、\n相手の５が目に入ったらどうすればいいですか？\n公平にするために相手を５倍\n褒めるべきですか？","zh-Hans":"我正为了提高自尊心，夸自己的1，\n这时看到了别人的5，该怎么办？\n为了公平起见，我得用五倍的力气\n夸对方吗？","zh-Hant":"我正為了提升自尊心，誇自己的1，\n這時看到了別人的5，該怎麼辦？\n為了公平起見，我得用五倍的力氣\n誇對方嗎？"},
    {"x":465,"y":172,"width":407,"size":23,"en":"Well, that’s like a snail praising itself for\ncrawling, then turning around and praising\na bird for flying.","ja":"うーん、カタツムリが這ってる自分を褒めて、\n今度は空を飛んでる鳥を褒めるような\nものですね。","zh-Hans":"嗯，就好比一只蜗牛，\n夸着夸着自己会爬，又去夸鸟会飞。","zh-Hant":"嗯，就好比一隻蝸牛，\n誇著誇著自己會爬，又跑去誇鳥會飛。"},
    {"x":28,"y":482,"width":403,"size":25,"en":"The bird can’t hear you anyway.","ja":"どうせ鳥には聞こえませんよ。","zh-Hans":"夸了鸟也听不见。","zh-Hant":"誇了鳥也聽不見。"},
    {"x":465,"y":482,"width":407,"size":23,"en":"Let the bird with low self-esteem fly off.\nYou can be a snail with high self-esteem.\nThat’s not selfish at all.","ja":"自己肯定感の低い鳥は見送って、自分は\n自己肯定感の高いカタツムリになればいい。\n決して自分勝手なことではありません。","zh-Hans":"就让那只自尊心低的鸟飞走吧。\n你只管做一只自尊心高的蜗牛就好。\n这一点也不自私。","zh-Hant":"就讓那隻自尊心低的鳥飛走吧。\n你只管做一隻自尊心高的蝸牛就好。\n這一點也不自私。"}
  ]},
  "1229": {height:900,mask:"masks/1229.png",
    original:"소득세의 79%를 소득 상위 10%가 부담한다고 세금이 마치 부에 대한 페널티처럼 불리하게 부과된다는 생각을 하시는 부자분들 그렇다면 선택권을 드리겠습니다 인내심이 바닥난 민중들에게 목이 따이고 재산을 몰수당하시겠습니까 아니면 존엄성을 지키며 정중하게 좋은 말로 할 때 내라는 대로 얌전히 내시겠습니까? 현명한 판단 바랍니다",
    lines:[
    {"x":24,"y":188,"width":414,"size":23,"en":"To our wealthy friends who feel they’re being\nunfairly penalized for being rich because the\ntop 10% of earners pay 79% of all income tax,\nwe’d like to offer you a choice.","ja":"所得税の７９％を所得上位１０％が負担するのは、\nまるでお金持ちへの罰で、不公平な課税だと\nお考えの富裕層の皆様。\nそれでは、お選びいただきましょう。","zh-Hans":"收入最高的10%承担了79%的个人所得税。\n各位富人，如果您觉得这样征税有失公平，\n简直是在惩罚有钱人，\n那么我们给您一个选择。","zh-Hant":"所得最高的10%負擔了79%的所得稅。\n各位有錢人，如果您覺得這樣課稅有失公平，\n簡直是在懲罰有錢人，\n那麼我們讓您選。"},
    {"x":463,"y":188,"width":412,"size":23,"en":"Would you prefer the fed-up masses to cut\noff your head and confiscate your property?","ja":"我慢の限界に達した民衆に首をはねられ、\n財産を没収されるのがよろしいですか？","zh-Hans":"您是愿意让忍无可忍的民众砍下您的脑袋，\n再没收您的财产呢？","zh-Hant":"您是願意讓忍無可忍的民眾砍下您的腦袋，\n再沒收您的財產呢？"},
    {"x":26,"y":501,"width":408,"size":24,"en":"Or would you prefer to keep your dignity\nand quietly pay what you’re told\nwhile we’re still asking nicely?","ja":"それとも尊厳を保ったまま、こちらが丁寧に\nお願いしているうちに、言われた額を\nおとなしくお納めになりますか？","zh-Hans":"还是愿意保住尊严，趁我们还在好言好语\n跟您商量的时候，该交多少就乖乖交多少呢？","zh-Hant":"還是願意保住尊嚴，趁我們還在好聲好氣\n跟您商量的時候，該繳多少就乖乖繳多少呢？"},
    {"x":464,"y":501,"width":410,"size":25,"en":"Please choose wisely.","ja":"賢明なご判断を。","zh-Hans":"请您明智地选择。","zh-Hant":"敬請明智抉擇。"}
  ]},
  "1282": {height:900,mask:"masks/1282.png",
    original:"\"1990년생부터 국민연금을 한 푼도 받지 못하게 될 수 있다\"라... 우리가 태어나면 받게 될 국민연금의 절반을 내놔라. 그럼 태어나주지ㅋㅋ 한 푼도 못 받는 것보다 낫잖아? 싫어? 그럼 안 태어나~ㅋ 잠깐! 당장 태어나지 않으면 150살까지 살아버리겠다 아무도 안 태어날 수는 없을걸... 쿠쿡... 다같이 죽어보자고 90' 보건복지부",
    transcript:{"en":"“People born in 1990 or later may never see a penny of their national pension,” huh… Give us half the pension you’ll get if we’re born. Then we’ll do you a favor and be born lol Better than getting nothing, right? No deal? Fine, I won’t be born then lol WAIT! Be born this instant or I’ll live to be 150! You can’t ALL refuse to be born… Heh heh… Let’s all go down together. 90' Ministry of Health and Welfare","ja":"「１９９０年生まれ以降は国民年金を１ウォンも もらえない可能性がある」か… 俺らが生まれたらあんたらがもらえる年金、 半分よこせよ。そしたら生まれてやるよｗｗ ゼロよりはマシだろ？ 嫌？ じゃあ生まれてやんな〜いｗ 待て！ 今すぐ生まれないと１５０歳まで生きてやる。 全員が生まれずに済むわけないだろ… ククッ… みんなでくたばろうぜ。 90' 保健福祉部","zh-Hans":"“1990年及以后出生的人，可能一分钱 国民养老金也领不到”啊…… 等我们出生，你们就能领养老金了。 分我们一半，我们就赏脸出生，哈哈 总比一分钱都拿不到好吧？ 不肯？那我不出生啦～哈 等等！ 再不马上出生，我就活到150岁给你们看！ 总不可能一个人都不出生吧……嘿嘿…… 大家一起死吧。 90' 保健福祉部","zh-Hant":"「從1990年起出生的人，可能一毛錢的 國民年金都領不到」啊…… 等我們出生，你們就能領年金了。 分我們一半，我們就賞臉出生，哈哈 總比一毛錢都拿不到好吧？ 不要？那我不出生囉～哈 等等！ 再不馬上出生，我就活到150歲給你們看！ 總不可能一個人都不出生吧……嘿嘿…… 大家一起死吧。 90' 保健福祉部"},
    lines:[
    {"x":33,"y":187,"width":400,"size":22,"en":"“People born in 1990 or later may never see\na penny of their national pension,” huh…","ja":"「１９９０年生まれ以降は国民年金を１ウォンも\nもらえない可能性がある」か…","zh-Hans":"“1990年及以后出生的人，可能一分钱\n国民养老金也领不到”啊……","zh-Hant":"「從1990年起出生的人，可能一毛錢的\n國民年金都領不到」啊……"},
    {"x":463,"y":187,"width":406,"size":23,"en":"Give us half the pension you’ll get if we’re born.\nThen we’ll do you a favor and be born lol","ja":"俺らが生まれたらあんたらがもらえる年金、\n半分よこせよ。そしたら生まれてやるよｗｗ","zh-Hans":"等我们出生，你们就能领养老金了。\n分我们一半，我们就赏脸出生，哈哈","zh-Hant":"等我們出生，你們就能領年金了。\n分我們一半，我們就賞臉出生，哈哈"},
    {"x":34,"y":491,"width":398,"size":24,"en":"Better than getting nothing, right?\nNo deal? Fine, I won’t be born then lol","ja":"ゼロよりはマシだろ？\n嫌？ じゃあ生まれてやんな〜いｗ","zh-Hans":"总比一分钱都拿不到好吧？\n不肯？那我不出生啦～哈","zh-Hant":"總比一毛錢都拿不到好吧？\n不要？那我不出生囉～哈"},
    {"x":365,"y":655,"width":110,"size":36,"align":"middle","weight":700,"en":"WAIT!","ja":"待て！","zh-Hans":"等等！","zh-Hant":"等等！"},
    {"x":464,"y":489,"width":403,"size":23,"en":"Be born this instant or I’ll live to be 150!\nYou can’t ALL refuse to be born… Heh heh…\nLet’s all go down together.","ja":"今すぐ生まれないと１５０歳まで生きてやる。\n全員が生まれずに済むわけないだろ…\nククッ… みんなでくたばろうぜ。","zh-Hans":"再不马上出生，我就活到150岁给你们看！\n总不可能一个人都不出生吧……嘿嘿……\n大家一起死吧。","zh-Hant":"再不馬上出生，我就活到150歲給你們看！\n總不可能一個人都不出生吧……嘿嘿……\n大家一起死吧。"},
    {"x":764,"y":781,"width":114,"size":13,"fill":"#474747","en":"Ministry of Health\nand Welfare","ja":"保健福祉部","zh-Hans":"保健福祉部","zh-Hant":"保健福祉部"}
  ]},
  "1326": {wordless:true,original:"",lines:[],
    transcript:{"ko":"양팔을 번쩍 든 인물이 입으로 무언가를 쏟아낸다. 마지막에는 두 눈과 입에서 검은 줄기가 쏟아진다.","en":"A figure flings both arms up, then vomits. By the last panel black streams pour from both eyes and the mouth.","ja":"両腕を上げた人が何かを吐き出す。最後には両目と口から黒い筋が流れ落ちる。","zh-Hans":"一个人高举双臂，接着呕吐起来。最后，黑色的液体从双眼和嘴里涌出。","zh-Hant":"一個人高舉雙臂，接著嘔吐起來。最後，黑色的液體從雙眼和嘴裡湧出。"}},
  "1346": {wordless:true,original:"",lines:[],
    transcript:{"ko":"작은 인물의 얼굴이 크게 보인다. 손으로 무언가를 닦아낸 뒤 펼쳐 보니 검은 선이 뒤엉켜 있다.","en":"A tiny figure’s face fills the frame. A hand wipes the surface. A tangle of black lines appears on what the hand holds up.","ja":"小さな人の顔が大写しになる。手で何かを拭い、広げてみると、そこには黒い線が絡み合っている。","zh-Hans":"小人的脸占满了画面。一只手擦了擦，摊开手里的东西，上面是一团纠缠的黑线。","zh-Hant":"小人的臉占滿了畫面。一隻手擦了擦，攤開手裡的東西，上面是一團糾纏的黑線。"}},
  "1449": {height:900,mask:"masks/1449.png",
    original:"절대 하지 말아야 할 말. “너만 힘든 거 아니야.” 정상인은 남들도 이렇게 힘들다는 것을 알게 되면 세상의 부조리함에 눈물을 흘릴 뿐입니다 그러나 그것을 위로로 삼는 생물의 내면이란 도대체 어떤 원리로 작동을 하고 있는 것인지 이해하기도 두려운 공간이지요 ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn 주변에 이런 위로를 건네는 사람이 있다면 당장 그곳에서 도망치세요 그것은. 인간이. 아닙니다.",
    transcript:{"en":"Never say “You’re not the only one struggling.” When normal people learn that others are suffering just as much, all they can do is weep at the absurdity of the world. But the inner workings of a creature that takes comfort in that? What goes on in there is something I’m afraid even to try to understand. ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn If anyone tries to comfort you like that, GET OUT OF THERE. NOW. It. Isn’t. Human.","ja":"絶対に言うな。「つらいのは君だけ じゃない」 まともな人なら、他の人もこんなにつらいと 知ったら、世の中の理不尽さに 涙を流すばかりです。 ところが、それを慰めにできる生き物の内面は、 いったいどんな仕組みで動いているのか、 理解しようとすることすら恐ろしい 空間なのです。 ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn こんな言葉で慰めてくる人がいたら、 今すぐそこから逃げてください。 それは。人では。ありません。","zh-Hans":"绝对不能说的话。“又不是只有你 过得这么苦。” 正常人得知别人也过得这么苦， 只会为这世界的荒谬而落泪。 但那种能从中得到安慰的生物， 其内心究竟是按什么原理运转的？ 那是一个连试着去了解都让人 害怕的地方。 ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn 要是你身边有人这样安慰你， 立刻逃离那里。 那东西。不是。人。","zh-Hant":"絕對不能說的話。「又不是只有你 過得這麼辛苦。」 正常人知道別人也過得這麼辛苦， 只會為這世界的荒謬而落淚。 但那種能從中得到安慰的生物， 內心究竟是依照什麼原理運作的？ 那是一個連試著去理解都讓人 害怕的地方。 ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn 要是你身邊有人這樣安慰你， 立刻逃離那裡。 那東西。不是。人。"},
    lines:[
    {"x":35,"y":187,"width":399,"size":21,"en":"Never say “You’re not the only one\nstruggling.”","ja":"絶対に言うな。「つらいのは君だけ\nじゃない」","zh-Hans":"绝对不能说的话。“又不是只有你\n过得这么苦。”","zh-Hant":"絕對不能說的話。「又不是只有你\n過得這麼辛苦。」"},
    {"x":462,"y":187,"width":402,"size":23,"en":"When normal people learn that others are\nsuffering just as much, all they can do is\nweep at the absurdity of the world.","ja":"まともな人なら、他の人もこんなにつらいと\n知ったら、世の中の理不尽さに\n涙を流すばかりです。","zh-Hans":"正常人得知别人也过得这么苦，\n只会为这世界的荒谬而落泪。","zh-Hant":"正常人知道別人也過得這麼辛苦，\n只會為這世界的荒謬而落淚。"},
    {"x":33,"y":489,"width":405,"size":21,"en":"But the inner workings of a creature that\ntakes comfort in that? What goes on in there\nis something I’m afraid even to try\nto understand.","ja":"ところが、それを慰めにできる生き物の内面は、\nいったいどんな仕組みで動いているのか、\n理解しようとすることすら恐ろしい\n空間なのです。","zh-Hans":"但那种能从中得到安慰的生物，\n其内心究竟是按什么原理运转的？\n那是一个连试着去了解都让人\n害怕的地方。","zh-Hant":"但那種能從中得到安慰的生物，\n內心究竟是依照什麼原理運作的？\n那是一個連試著去理解都讓人\n害怕的地方。"},
    {"x":463,"y":490,"width":402,"size":23,"en":"If anyone tries to comfort you like that,","ja":"こんな言葉で慰めてくる人がいたら、","zh-Hans":"要是你身边有人这样安慰你，","zh-Hant":"要是你身邊有人這樣安慰你，"},
    {"x":463,"y":525,"width":402,"size":30,"weight":700,"en":"GET OUT OF THERE. NOW.","ja":"今すぐそこから逃げてください。","zh-Hans":"立刻逃离那里。","zh-Hant":"立刻逃離那裡。"},
    {"x":666,"y":733,"width":402,"size":39,"align":"middle","weight":800,"en":"It. Isn’t. Human.","ja":"それは。人では。ありません。","zh-Hans":"那东西。不是。人。","zh-Hant":"那東西。不是。人。"}
  ]},
  "0004": {height:900,mask:"masks/0004.png",
    original:"인간은 극복되는 게 아니라 거세되는 거랬다 초인(超人)은 상처에 침식당한 사람을 부르는 말이구 왜 우린 돈 내고 남의 상처를 읽을까 짜라짜쨔투스 좆도 쓸모없는 뒤틀린 나뭇가지 같은 것들을",
    lines:[
    {"x":27,"y":169,"width":412,"size":25,"en":"They say man is not to be overcome,\nbut castrated.","ja":"人間とは、乗り越えられるものではなく\n去勢されるものだそうだ","zh-Hans":"听说人这种东西，不是用来超越的，\n是用来阉割的","zh-Hant":"聽說人這種東西，不是用來超越的，\n是用來閹割的"},
    {"x":465,"y":169,"width":409,"size":25,"en":"And an Übermensch is someone\nwhose wounds have eaten them away.","ja":"で、傷に蝕まれた人のことを\n超人と呼ぶんだってさ","zh-Hans":"而所谓超人，就是被伤痛\n一点点蚕食掉的人","zh-Hant":"而所謂超人，就是被傷痛\n一點一點蠶食掉的人"},
    {"x":25,"y":480,"width":413,"size":25,"en":"Why do we pay good money\nto read about other people’s wounds?","ja":"なんで金を払ってまで\n他人の傷を読むんだろう","zh-Hans":"我们干吗要花钱\n去读别人的伤痛呢","zh-Hant":"我們幹嘛要花錢\n去讀別人的傷痛呢"},
    {"x":320,"y":677,"width":119,"size":16,"en":"Zara-cha-cha-\nthustra","ja":"ツァラチャチャ\nトゥス","zh-Hans":"查拉恰恰图斯","zh-Hant":"查拉恰恰圖斯"},
    {"x":465,"y":480,"width":409,"size":25,"en":"Fucking useless things,\nlike gnarled old twigs.","ja":"ひん曲がった小枝みたいな\nクソの役にも立たないものを","zh-Hans":"那些跟歪七扭八的树枝一样\n屁用都没有的玩意儿","zh-Hant":"那些跟歪七扭八的樹枝一樣\n屁用都沒有的玩意兒"}
  ]},
  "0096": {height:954.375,mask:"masks/0096.png",
    original:"괴롭힘은 힘의 불균형이기 때문에 상대에게 우위를 줘선 안돼 쉽게 알려줄게 상황극을 해보자 날 바보라고 불러봐 그래. 넌 바보야 맞아 나 가끔 멍청한 짓을 하지 인정해 하지만 그리고 난 너 따위에 신경쓰지 않기 때문에 니가 뭐라고 떠들든 씹고 바로 지나가 하지만 내 행복은 니가 뭐라고 하든 바꿀 수 없어!!! 제가 이겼습니다.",
    lines:[
    {"x":26,"y":49,"width":411,"size":22,"en":"Bullying is about an imbalance of power.\nDon’t give them the upper hand.","ja":"いじめは力の不均衡から生まれるんだ。\n相手に優位に立たせちゃダメだよ。","zh-Hans":"霸凌源于力量失衡，\n所以不能让对方占上风。","zh-Hant":"霸凌源自力量失衡，\n所以不能讓對方占上風。"},
    {"x":465,"y":49,"width":410,"size":22,"en":"Here, I’ll show you. Let’s act it out.\nCall me an idiot.","ja":"わかりやすく実演しよう。\n僕にバカって言ってみて。","zh-Hans":"我演给你看就懂了。来，配合一下，\n骂我一句傻瓜。","zh-Hant":"我演給你看就懂了。來，配合一下，\n罵我一句笨蛋。"},
    {"x":615,"y":145,"width":73,"size":22,"en":"Okay.","ja":"うん。","zh-Hans":"好。","zh-Hant":"好。"},
    {"x":29,"y":373,"width":128,"size":22,"en":"You’re an idiot.","ja":"お前バカだな","zh-Hans":"你是个傻瓜","zh-Hant":"你是笨蛋"},
    {"x":166,"y":357,"width":271,"size":19,"en":"True. I do stupid things\nsometimes. I admit it. But…","ja":"そう、たまにバカはやるよ。\nそれは認める。でも","zh-Hans":"对，我偶尔是会干点蠢事，\n我承认。可是","zh-Hant":"對，我偶爾是會做點蠢事，\n我承認。可是"},
    {"x":465,"y":360,"width":410,"size":22,"en":"And since I couldn’t care less about the likes\nof you, whatever you say, I just ignore you\nand walk right past.","ja":"それにお前なんか眼中にないから、\n何をほざこうが無視してさっさと\n通り過ぎるよ。","zh-Hans":"再说了，我根本不把你这种人放在眼里，\n所以不管你瞎嚷嚷什么，我都懒得理你，\n直接走人。","zh-Hant":"再說了，我根本沒把你這種人放在眼裡，\n所以不管你在那邊叫什麼，我都懶得理你，\n直接走人。"},
    {"x":465,"y":668,"width":410,"size":21,"en":"But I’m happy, and nothing you say can\nchange that!!!","ja":"でもお前が何を言おうと、僕の幸せは\n変えられないんだぞ！！！","zh-Hans":"可是你说什么都改变不了\n我的幸福！！！","zh-Hant":"可是你說什麼都改變不了\n我的幸福！！！"},
    {"x":465,"y":926,"width":211,"size":28,"en":"I won.","ja":"私の勝ちです。","zh-Hans":"我赢了。","zh-Hant":"我贏了。"}
  ]},
  "0229": {height:960.625,mask:"masks/0229.png",
    original:"눈을 감고 스스로를 왜 싫어하는지를 생각해봐 언제부터 그렇게 느끼게 됐지? 10살쯤인 거 같아요... 그럼 니가 처음으로 그런 느낌을 갖게 된 때의 어린 너를 떠올려 그 어린 너에게 니가 왜 싫은지를 말해줘 잉 못 해요 못 하겠어? 어 왜일까? 넌 늘 쉽고 편한 착한역만 맡고 악역은 항상 남에게 떠넘겼으니까!! 넌 언제나 선량한 피해자였지!!!!!",
    lines:[
    {"x":26,"y":52,"width":411,"size":25,"en":"Close your eyes and think about\nwhy you hate yourself.","ja":"目を閉じて、どうして自分が嫌いなのか\n考えてみて。","zh-Hans":"闭上眼睛，想想自己为什么\n讨厌自己。","zh-Hant":"閉上眼睛，想想自己為什麼\n討厭自己。"},
    {"x":465,"y":51,"width":410,"size":24,"en":"When did you start feeling that way?","ja":"いつからそう感じるようになった？","zh-Hans":"从什么时候开始有这种感觉的？","zh-Hant":"從什麼時候開始有這種感覺的？"},
    {"x":688,"y":265,"width":184,"size":23,"en":"I think I was\nabout ten…","ja":"10歳ぐらい\nですかね…","zh-Hans":"大概十岁\n左右吧……","zh-Hant":"大概十歲\n左右吧……"},
    {"x":26,"y":360,"width":411,"size":24,"en":"Now picture the kid you were\nwhen you first felt that way.","ja":"じゃあ、初めてそう感じた頃の\n幼い自分を思い浮かべて。","zh-Hans":"那就想象一下，头一次有这种感觉时，\n小时候的你是什么样子。","zh-Hant":"那就想像一下，頭一次有這種感覺時，\n小時候的你是什麼樣子。"},
    {"x":465,"y":360,"width":410,"size":23,"en":"Tell that kid why you hate them.","ja":"その子に、どうしてその子が嫌いなのか\n言ってあげて。","zh-Hans":"告诉那个小小的你，为什么你讨厌他。","zh-Hant":"告訴那個小小的你，為什麼你討厭他。"},
    {"x":28,"y":674,"width":200,"size":25,"en":"*sniff* I can’t.","ja":"うう、無理です","zh-Hans":"呜，我说不出口","zh-Hant":"嗚，我說不出口"},
    {"x":438,"y":671,"width":200,"size":23,"align":"end","en":"You can’t?\nHuh. Why’s that?","ja":"言えない？\nあれ、なんでだろ？","zh-Hans":"说不出口？\n咦，为什么呢？","zh-Hant":"說不出口？\n咦，為什麼呢？"},
    {"x":465,"y":668,"width":410,"size":22,"en":"Because you always took the nice, easy part\nof the good guy and made somebody else\nplay the villain!! Always the innocent victim!!!!!","ja":"お前はいつも楽な善人役ばかり選んで、\n悪役は必ず人に押し付けてきたからだよ！！\nお前はいつだって善良な被害者だったな！！！！！","zh-Hans":"因为你每次都挑最轻松的好人当，\n坏人总是推给别人去做！！\n你永远是那个善良的受害者！！！！！","zh-Hant":"因為你每次都挑最輕鬆的好人當，\n壞人總是推給別人去做！！\n你永遠是那個善良的受害者！！！！！"}
  ]},
  "0332": {height:900,mask:"masks/0332.png",
    original:"오랫동안 자신의 참담한 특성에 대해 자의적 증거들을 견고하게 쌓아 올린 이들에게는 새삼스럽지 않기 때문에 부정적 자극에 특별한 반응을 보이지 못한대 봐 여기서도 개인의 성실성이 빛을 발하네 니가 맨날 하는 자조적인 중얼거림들은 니가 아직 그것을 진심으로 믿지 않기 때문이라는 거야 툭하면 상처 받는 것은 너의 불성실 때문이고 게으른 거짓말쟁이 새끼 헤헤",
    lines:[
    {"x":26,"y":174,"width":411,"size":21,"en":"They say if you spend years building a solid case\nfor how awful you are, picking your own evidence,\nnegative stimuli barely register. It’s all old news.\nSee? Even here, a little diligence\nreally shines through.","ja":"長年、自分のひどさを裏付ける証拠を\n勝手に選んでがっちり積み上げてきた人は、\n負の刺激にも今さらだから大して反応\nしないんだって。ほら、こんなところでも\n本人の勤勉さが光るね","zh-Hans":"听说有些人常年挑着证据往上垒，\n把自己有多糟糕这事坐得死死的。\n负面刺激对他们来说早就不新鲜了，\n所以也没什么特别的反应。\n看吧，连这种事都能看出一个人有多勤奋","zh-Hant":"聽說有些人長年挑著證據往上堆，\n堆出了自己有多糟糕的鐵證。\n負面刺激對他們來說早就不稀奇了，\n所以也沒什麼特別的反應。\n看吧，連這種事都看得出一個人有多勤奮"},
    {"x":465,"y":176,"width":410,"size":22,"en":"So the reason you’re always muttering\nnasty things about yourself is that you\ndon’t really believe them yet.","ja":"つまりお前がいつもブツブツ自分を\nけなしてるのは、まだそれを心の底から\n信じてないからだよ","zh-Hans":"所以你成天嘟嘟囔囔地损自己，\n就是因为那些话，\n你自己还没打心眼里相信","zh-Hant":"所以你成天碎念著貶低自己，\n就是因為那些話，\n你自己還沒打從心底相信"},
    {"x":26,"y":486,"width":411,"size":22,"en":"You get hurt so easily because you\nhaven’t put in the work.","ja":"すぐ傷つくのはお前の努力不足だし","zh-Hans":"你动不动就受伤，是因为你不够勤奋","zh-Hant":"你動不動就受傷，是因為你不夠勤奮"},
    {"x":465,"y":486,"width":410,"size":24,"en":"You lazy, lying little shit.","ja":"この怠け者の嘘つき野郎","zh-Hans":"你个满嘴谎话的懒逼","zh-Hant":"你這個滿嘴謊話的死懶鬼"},
    {"x":604,"y":550,"width":48,"size":19,"en":"Hehe","ja":"へへ","zh-Hans":"嘿嘿","zh-Hant":"嘿嘿"}
  ]},
  "0409": {height:900,mask:"masks/0409.png",
    original:"저는 너무 불쌍하면 울면서 죽이고 싶어요 남의 아픔을 헤아릴 필요가 없는 세상이 왔으면 좋겠어요 각자 자기 자리만 잘 지키고 아픔 같은 건 스스로 치료하고 힘든 시절을 겪었다는 게 해외봉사활동처럼 존나 아무 의미도 없는 자기소개 한 줄인 세상이 왔으면 서로의 아픔을 공유하면서 위로 받지 말고 우리 모두 혼자 자기 상처나 쓰다듬다가 쓸쓸히 죽어갔으면 좋겠어요",
    lines:[
    {"x":26,"y":165,"width":411,"size":24,"en":"When I feel really sorry for something,\nI want to kill it with tears in my eyes.","ja":"あんまりかわいそうだと\n泣きながら殺したくなるんです","zh-Hans":"碰到太可怜的，\n我就想一边哭一边杀了它","zh-Hant":"碰到太可憐的，\n我就想一邊哭一邊殺了牠"},
    {"x":465,"y":165,"width":410,"size":23,"en":"I wish we lived in a world where nobody\nhad to think about anyone else’s pain.\nEveryone would just know their place,","ja":"他人の痛みを思いやらずに済む世の中に\nなってほしいです。みんなそれぞれ\n自分の持ち場だけ守って","zh-Hans":"真希望有一天，谁都不用\n去体谅别人的痛苦，\n各自守好自己的位置就行","zh-Hant":"真希望有一天，誰都不用\n去體諒別人的痛苦，\n各自守好自己的位置就好"},
    {"x":26,"y":477,"width":411,"size":22,"en":"take care of their own pain, and “I’ve been\nthrough hard times” would be just another\nfucking meaningless line in a bio, right up\nthere with “I volunteered abroad.”","ja":"痛みなんて自分で治して、苦労した経験が\n海外ボランティアと同じくらいクソほども\n意味のない自己紹介の一行でしかない、\nそんな世の中に","zh-Hans":"自己的痛自己治。「我吃过苦」\n就跟「我去国外当过志愿者」一样，\n只是自我介绍里他妈的屁用都没有的一行。\n真希望有这么一天","zh-Hant":"自己的痛自己治。「我吃過苦」\n就跟「我去國外當過志工」一樣，\n只是自我介紹裡他媽的屁用都沒有的一行。\n真希望有這麼一天"},
    {"x":465,"y":477,"width":410,"size":22,"en":"I wish we’d quit finding comfort in sharing\nour pain and each go off alone, gently\nstroking our own wounds until we die\nall alone.","ja":"痛みを分かち合って慰め合うのはよして、\nみんな一人で自分の傷でも撫でながら\n寂しく死んでいけばいいと思います","zh-Hans":"希望大家都别再靠互诉痛苦找安慰了，\n就各自一个人，轻轻摸着自己的伤口，\n孤零零地死去就好","zh-Hant":"希望大家都別再靠互訴痛苦找安慰了，\n就各自一個人，輕輕摸著自己的傷口，\n孤零零地死去就好"}
  ]},
  "0426": {height:900,mask:"masks/0426.png",
    original:"현대화가 낳은 인간소외 수명이 다 되어가는 근대 발명품인 민족주의의 대체물. 인간소외 존재하지 않는 결핍을 만들어내고 불필요한 소비를 부추기며 불안감을 조장하고 공허함을 불어넣음으로써 분열된 개인으로는 기능을 다하지 못하는 피지배세력을 다시 공동체로 합치는 기능을 합니다 외로우신가요? 당신은 방금 인간해방을 가로막았습니다 <감사인사를 하는 지배세력>",
    lines:[
    {"x":18,"y":155,"width":849,"size":38,"en":"Alienation, a Product of Modernization","ja":"近代化が生んだ人間疎外","zh-Hans":"现代化催生的人的异化","zh-Hant":"現代化催生的人的異化"},
    {"x":26,"y":197,"width":411,"size":23,"en":"Nationalism, that modern invention, is on\nits last legs. Its replacement? Alienation.","ja":"寿命が尽きかけている近代の発明品、\nナショナリズム。その代役が人間疎外。","zh-Hans":"民族主义这项近代发明寿命将尽。\n它的替代品，就是人的异化。","zh-Hant":"民族主義這項近代發明壽命將盡。\n它的替代品，就是人的異化。"},
    {"x":465,"y":197,"width":410,"size":22,"en":"By inventing needs that don’t exist,\npushing needless consumption, stirring up\nanxiety and filling people with emptiness,","ja":"ありもしない欠乏を作り出し、無駄な消費を\nあおり、不安をかき立て、\n虚しさを吹き込むことで","zh-Hans":"它凭空制造匮乏，刺激不必要的消费，\n煽动焦虑，往人心里灌满空虚，","zh-Hant":"它憑空製造匱乏，刺激不必要的消費，\n煽動焦慮，往人心裡灌滿空虛，"},
    {"x":26,"y":508,"width":411,"size":22,"en":"it brings the ruled back together as a\ncommunity. As isolated individuals,\nthey can’t perform their function.","ja":"ばらばらの個人では十分に機能しない\n被支配層を、再び共同体として\nまとめ上げる働きをします。","zh-Hans":"让分散成个体就无法充分发挥作用的\n被统治者，重新聚成一个共同体。","zh-Hant":"讓分散成個體就無法充分發揮作用的\n被統治者，重新聚成一個共同體。"},
    {"x":465,"y":508,"width":410,"size":24,"en":"Lonely? You just stood in the way\nof human liberation.","ja":"寂しいですか？ あなたはたった今、\n人間の解放を妨げました。","zh-Hans":"你孤独吗？你刚刚阻碍了人类的解放。","zh-Hant":"你寂寞嗎？你剛剛阻礙了人類的解放。"},
    {"x":673,"y":765,"width":401,"size":21,"align":"middle","en":"<The ruling class expresses its gratitude>","ja":"〈お礼を述べる支配層〉","zh-Hans":"〈正在致谢的统治阶层〉","zh-Hant":"〈正在致謝的統治階層〉"}
  ]},
  "0432": {height:900,mask:"masks/0432.png",
    original:"윤회사상은 짓궂은 메타포라고 할 수 있다 인간을 소우주라 부르며 조롱하는 것처럼 오~~소우주 소우주~~ 열반에 도달하지 못한 중생들이 끊임없이 벗어나지 못하고 죽고 태어나고를 무한히 반복한다 수많은 오늘을 버텨봤자 또 내일 아침에 눈을 뜰 뿐이니 그냥 뒤지라는 말을 재치있게 표현했던 선조들의 지혜 멋있다 움—",
    lines:[
    {"x":26,"y":182,"width":411,"size":23,"en":"Reincarnation is a pretty mean metaphor.\nLike calling a human being a “microcosm”\njust to take the piss.","ja":"輪廻ってのは意地の悪い比喩だと思う。\n人間を小宇宙と呼んで\nからかうのと同じで","zh-Hans":"轮回这说法，算是个挺损的比喻。\n就像管人叫「小宇宙」\n来挖苦人一样","zh-Hant":"輪迴這說法，算是個挺壞心的比喻。\n就像管人叫「小宇宙」\n來挖苦人一樣"},
    {"x":36,"y":381,"width":149,"size":21,"en":"Ooh, microcosm!\nMicrocosm~","ja":"お〜い小宇宙\n小宇宙〜","zh-Hans":"哦～～小宇宙\n小宇宙～～","zh-Hant":"喔～～小宇宙\n小宇宙～～"},
    {"x":465,"y":182,"width":411,"size":23,"en":"Until you reach nirvana, there’s no way out.\nYou die, you’re born, you die, you’re born,\non and on forever.","ja":"涅槃に至れぬ衆生はそこから抜け出せず\n死んでは生まれ、死んでは生まれを\n延々と繰り返す","zh-Hans":"没能抵达涅槃的众生始终无法解脱，\n只能死了又生，生了又死，\n没完没了","zh-Hant":"沒能抵達涅槃的眾生始終無法解脫，\n只能死了又生，生了又死，\n沒完沒了"},
    {"x":26,"y":492,"width":410,"size":21,"en":"Our ancestors were wise. What a witty way to say\n“Get through as many todays as you like.\nYou’ll just wake up tomorrow morning again.\nSo just fucking die.”","ja":"いくら今日を耐え抜いても、どうせまた\n明日の朝に目が覚めるだけだからさっさとくたばれ、\nと洒落を利かせて伝えた先人の知恵","zh-Hans":"熬过再多的今天，明早还不是照样醒来，\n干脆去死得了。能把这话说得这么俏皮，\n这就是老祖宗的智慧","zh-Hant":"熬過再多的今天，明早還不是照樣醒來，\n乾脆去死算了。能把這話說得這麼俏皮，\n這就是老祖宗的智慧"},
    {"x":465,"y":495,"width":230,"size":26,"en":"So cool.","ja":"かっこいい","zh-Hans":"真帅","zh-Hant":"真帥"},
    {"x":582,"y":588,"width":64,"size":21,"en":"Mmph—","ja":"うむー","zh-Hans":"唔—","zh-Hant":"唔—"}
  ]},
  "0445": {height:900,mask:"masks/0445.png",
    original:"[좋은 관계]를 돈 받고 팔 수 있는 상품으로 만들면 제일 먼저 정신건강1급 증명서 같은 게 생기겠지 정신건강1급 꺅 제 친구가 되어주세요~!!!! 그럼 다들 이불을 박차고 정신과로 달려갈 거고 시장이 커지면서 더 양질의 상담과 치료를 받을 수 있게 되고 신약도 더 많이 개발되고 부모들도 자식 키우는 데 정신건강을 최우선 순위로 놓을 테니까 인간들의 정신건강은 상향평준화되고 사회가 건강해지고 또 한 번 자본주의는 승리한다",
    lines:[
    {"x":26,"y":179,"width":411,"size":22,"en":"If we made [good relationships] a product\nyou could sell, the first thing to pop up\nwould be some kind of certificate in\nmental health. Grade 1.","ja":"［いい人間関係］を金を取って売れる\n商品にしたら、真っ先にできるのは\n精神健康１級の認定証とかだろうな","zh-Hans":"要是把［良好的人际关系］做成商品\n拿来卖，最先冒出来的，大概就是\n什么心理健康一级证书吧","zh-Hant":"要是把［良好的人際關係］做成商品\n拿來賣，最先冒出來的，大概就是\n什麼心理健康一級證書吧"},
    {"x":190,"y":375,"width":132,"size":18,"angle":-7,"en":"Mental Health I","ja":"精神健康１級","zh-Hans":"心理健康一级","zh-Hant":"心理健康一級"},
    {"x":376,"y":300,"width":119,"size":17,"align":"middle","angle":9,"en":"Eek! Please be\nmy friend~!!!!","ja":"きゃっ 友達に\nなって下さい〜!!!!","zh-Hans":"呀！请跟我\n做朋友吧～!!!!","zh-Hant":"呀！請跟我\n當朋友吧～!!!!"},
    {"x":465,"y":179,"width":410,"size":22,"en":"Then everybody would kick off the covers\nand dash to the psychiatrist. As the market\ngrew, we’d get better therapy and treatment,\nand more new drugs would come out.","ja":"そしたらみんな布団を蹴飛ばして精神科に\n駆け込むし、市場が広がればカウンセリングも\n治療ももっといいのが受けられるし、\n新薬だってどんどん開発される","zh-Hans":"那大家就会一脚踢开被子，直奔精神科。\n市场一大，能享受到的心理咨询和治疗\n质量就会更高，还能开发出更多新药","zh-Hant":"那大家就會一腳踢開被子，直奔精神科。\n市場一大，就能享有更好的心理諮商\n和治療，還會開發出更多新藥"},
    {"x":26,"y":490,"width":411,"size":22,"en":"Parents would put mental health first when\nraising their kids. Everyone’s mental health\nwould level up across the board, and society\nwould be healthier for it.","ja":"親も子育てでは心の健康を最優先にするから、\nみんなの心の健康水準が底上げされて、\n社会も健全になって","zh-Hans":"父母养孩子也会把心理健康放在第一位，\n大家的心理健康水平普遍提高了，\n整个社会也就健康了","zh-Hant":"爸媽養小孩也會把心理健康擺第一，\n大家的心理健康水準普遍提升，\n整個社會也就健康了"},
    {"x":465,"y":490,"width":410,"size":25,"en":"Capitalism wins again.","ja":"またしても資本主義の勝利だ","zh-Hans":"资本主义又赢了","zh-Hant":"資本主義又贏了"}
  ]},
  "0493": {height:900,mask:"masks/0493.png",
    original:"프톨레마이오스는 관측한 천체 움직임에 천동설을 끼워 맞추려고 점점 복잡하게 궤도를 그렸다던데 지금 이것들도 다 굳이 있지도 않은 삶의 의미를 만들어내느라고 인생이 이렇게 복잡해진 거겠지 삶의 의미는 어쩌구저쩌구 만들어가는 것이다... 씨발 그럼 죽든가!! 아냐!ㅎㅎ 삶엔 너무나 많은 의미가 있지 ‘그래도 삶엔 의미가 없다’",
    lines:[
    {"x":26,"y":177,"width":410,"size":22,"en":"I hear Ptolemy drew ever more complex\norbits to fit his Earth-centered model to\nwhat he observed.","ja":"プトレマイオスは観測した天体の動きに\n天動説を無理やり合わせようと、どんどん\n複雑な軌道を描いたそうだけど","zh-Hans":"听说托勒密为了把地心说硬套在\n观测到的天体运动上，\n把轨道越画越复杂","zh-Hant":"聽說托勒密為了把地心說硬套在\n觀測到的天體運動上，\n把軌道越畫越複雜"},
    {"x":465,"y":177,"width":409,"size":22,"en":"I bet that’s why life’s so complicated now.\nThese guys insist on giving life a meaning\nwhen it doesn’t have one.","ja":"今のこいつらも、ありもしない生きる意味を\nわざわざ作り出そうとするから、人生が\nこんなに複雑になったんだろうな","zh-Hans":"现在这帮人也是，人生本来就没意义，\n非要硬编出个意义来，\n才把人生搞得这么复杂吧","zh-Hant":"現在這些人也是，人生本來就沒意義，\n硬要掰出個意義來，\n才把人生搞得這麼複雜吧"},
    {"x":479,"y":316,"width":220,"size":18,"en":"The meaning of life is,\nblah blah blah, something\nyou create as you go…","ja":"生きる意味とはなんたら\nかんたら、自ら作って\nいくものである…","zh-Hans":"人生的意义嘛，叽里呱啦，\n是要靠自己去创造的……","zh-Hant":"人生的意義嘛，嘰哩呱啦，\n是要靠自己去創造的……"},
    {"x":28,"y":488,"width":159,"size":22,"en":"Then fucking\ndie!!","ja":"じゃあ死ねよ\nクソが！！","zh-Hans":"操，那你就\n去死啊！！","zh-Hant":"幹，那你就\n去死啊！！"},
    {"x":359,"y":487,"width":159,"size":21,"align":"middle","en":"No! Ha ha. Life\nmeans so many\ndifferent things.","ja":"いやいや！あはは\n生きる意味なんて\n山ほどあるよ","zh-Hans":"不是！哈哈\n人生的意义\n可太多了","zh-Hant":"才沒有！哈哈\n人生的意義\n可多了"},
    {"x":466,"y":489,"width":405,"size":23,"en":"‘Life’s still meaningless.’","ja":"「それでも人生に意味はない」","zh-Hans":"「人生还是没意义」","zh-Hant":"「人生還是沒意義」"}
  ]},
  "0527": {height:900,mask:"masks/0527.png",
    original:"인공지능시대, 살아남을 확률 높은 직업은? 1위 화가 및 조각가 2위 사진작가 및 사진사 3위 작가 및 관련 전문가 왜냐면 그땐 이미 거의 다 굶어죽오보료갖구 죽을 사람이 읎기 때문ㅠ",
    lines:[
    {"x":27,"y":172,"width":280,"size":22,"en":"In the age of AI, which jobs are","ja":"人工知能の時代に、生き残る","zh-Hans":"人工智能时代，能活下来的","zh-Hant":"人工智慧時代，能存活下來的"},
    {"x":373,"y":171,"width":117,"size":23,"align":"middle","en":"most likely","ja":"確率が高い","zh-Hans":"概率最高","zh-Hant":"機率最高"},
    {"x":27,"y":207,"width":263,"size":24,"en":"to survive?","ja":"職業は？","zh-Hans":"的职业有哪些？","zh-Hant":"的職業有哪些？"},
    {"x":546,"y":311,"width":310,"size":24,"en":"1. Painters and sculptors","ja":"１位　画家・彫刻家","zh-Hans":"第1名　画家及雕塑家","zh-Hant":"第1名　畫家及雕塑家"},
    {"x":546,"y":347,"width":310,"size":24,"en":"2. Art and commercial photographers","ja":"２位　写真作家・カメラマン","zh-Hans":"第2名　摄影艺术家及摄影师","zh-Hant":"第2名　攝影藝術家及攝影師"},
    {"x":546,"y":383,"width":310,"size":24,"en":"3. Writers and related professionals","ja":"３位　作家・関連専門職","zh-Hans":"第3名　作家及相关专业人员","zh-Hant":"第3名　作家及相關專業人員"},
    {"x":30,"y":490,"width":404,"size":25,"en":"’Cause by then they’ll awmost all\nhave starved to deff awready,\nso there’ll be nobody left to die ㅠ","ja":"だってその頃にはもうほとんど\n飢え死にしちゃってりゅから\nもう死ぬ人がいにゃいの ㅠ","zh-Hans":"因为到那时候，几乎都已经\n饿鼠光光惹，\n就木有人能死了 ㅠ","zh-Hant":"因為到那時候，幾乎都已經\n餓鼠光光惹，\n就沒有人可以死惹 ㅠ"}
  ]},
  "0563": {height:900,mask:"masks/0563.png",
    original:"앤디워홀이 자신의 작업실을 팩토리라 부르며 예술적 엘리트주의에 귀여운 반항을 했다면 현대의 예술가들은 sns를 이용한 가내수공업적 조잡함으로 일상과 예술의 경계를 허무는 것을 초월해 예술 자체를 해체한 쪼가리들을 지나가는 행인들의 발아래 깔아버림으로써 예술적 엘리트주의를 개박살내고 예술을 아예 멸칭으로 전환시키는 작업을 하고 있다고 할 수 있겠다 예술",
    lines:[
    {"x":26,"y":177,"width":411,"size":22,"en":"Andy Warhol made a cute little gesture\nof defiance against elitism in art by\ncalling his studio the Factory.","ja":"アンディ・ウォーホルはアトリエを\nファクトリーと呼び、芸術のエリート主義に\nかわいらしい反抗をしたが、","zh-Hans":"安迪·沃霍尔管自己的工作室叫「工厂」，\n算是对艺术精英主义来了一次\n可爱的小反抗。","zh-Hant":"安迪・沃荷把自己的工作室叫作「工廠」，\n算是對藝術菁英主義做了一次\n可愛的小反抗。"},
    {"x":465,"y":177,"width":410,"size":22,"en":"Today’s artists, with the homemade shoddiness\nof their social media output, have gone beyond\nblurring the line between life and art.","ja":"現代の芸術家たちは、SNSを使った家内制手工業の\n粗雑さでもって、日常と芸術の境界を\n取り払うどころか、","zh-Hans":"如今的艺术家靠着社交媒体上那股\n家庭小作坊的粗制滥造劲儿，早就超越了\n打破日常和艺术界限的阶段。","zh-Hant":"如今的藝術家靠著社群媒體上那股\n家庭手工業的粗糙勁兒，早就超越了\n打破日常與藝術界線的階段。"},
    {"x":26,"y":489,"width":411,"size":22,"en":"They’ve taken art itself apart and strewn\nthe bits under the feet of passersby,\nsmashing artistic elitism to fucking pieces.","ja":"芸術そのものを解体したかけらを\n通行人の足元に敷き詰めることで、\n芸術のエリート主義を粉々にぶっ壊し、","zh-Hans":"他们把艺术本身拆成碎片，铺在路人脚底下，\n把艺术精英主义砸了个稀巴烂，","zh-Hant":"他們把藝術本身拆成碎片，鋪在路人腳底下，\n把藝術菁英主義砸得稀巴爛，"},
    {"x":465,"y":489,"width":410,"size":22,"en":"One might say they’re working on turning\n“art” itself into an insult.","ja":"いまや芸術を蔑称に変える作業に\n取り組んでいると言えよう。","zh-Hans":"可以说，他们正在把「艺术」这个词本身\n变成一句骂人的话。","zh-Hant":"可以說，他們正致力於把「藝術」這個詞\n變成一句罵人的話。"},
    {"x":491,"y":617,"width":54,"size":24,"align":"middle","en":"Art.","ja":"芸術","zh-Hans":"艺术","zh-Hant":"藝術"}
  ]},
  "0598": {height:900,mask:"masks/0598.png",
    original:"노력하는 사람이 천재를 이기는 동안 그 주변인들은 도대체 뭘 하고 있었던 걸까 제발 손가락만이라도 까딱해주라고 천재를 더욱 격려했더라면. 좆밥이 고작 노력한 걸로 그 자리를 차지하도록 놔두지 않았더라면 인류는 지금쯤 얼마나 발전했을까 천재가 노력하는 사람을 이길 수 없다면 그건 모두의 책임이다 인간의 이기심 때문에 시발 천재가 망하는 꼴을 보고 싶어하는",
    lines:[
    {"x":26,"y":176,"width":411,"size":23,"en":"While hard work was beating genius,\nwhat the hell was everybody else doing?","ja":"努力家が天才に勝つまでの間、\n周りの連中は一体何をしてたんだろう","zh-Hans":"努力的人打败天才的这段时间里，\n旁边那些人到底都在干吗？","zh-Hant":"努力的人打敗天才的這段時間裡，\n旁邊那些人到底都在幹嘛？"},
    {"x":465,"y":175,"width":410,"size":22,"en":"If only they’d cheered the genius on a bit more.\nBegged them to please, just lift a finger.\nIf only they hadn’t let some little shit take\nthat spot just by working hard.","ja":"せめて指一本でいいから動かしてくれと、\nもっと天才を励ましていたら。\n努力しただけの雑魚なんぞに\nあの座を明け渡さずにいたら","zh-Hans":"要是再多鼓励鼓励天才，\n求他好歹动一动手指头。\n要是没让一个屁都不是的家伙\n光靠努力就占了那个位子","zh-Hant":"要是再多鼓勵鼓勵天才，\n求他好歹動一動手指頭。\n要是沒讓一個屁都不是的傢伙\n光靠努力就占了那個位子"},
    {"x":26,"y":486,"width":411,"size":22,"en":"How far would humanity have come by now?\nIf genius can’t beat hard work,\nwe’re all to blame.","ja":"人類は今頃どれだけ進歩していただろう。\n天才が努力家に勝てないとしたら\nそれはみんなの責任だ","zh-Hans":"人类到今天该进步了多少啊。\n要是天才赢不了努力的人，\n那就是所有人的责任","zh-Hant":"人類到今天該進步了多少啊。\n要是天才贏不了努力的人，\n那就是所有人的責任"},
    {"x":465,"y":486,"width":410,"size":24,"en":"It’s human selfishness. Fuck.\nWanting to see a genius fall flat.","ja":"人間のエゴのせいだよ、クソッ。\n天才が落ちぶれるのを見たがる","zh-Hans":"都怪人太自私了，妈的，\n就想看天才倒霉","zh-Hant":"都怪人太自私了，幹，\n就想看天才栽跟頭"}
  ]},
  "1100": {height:900,mask:"masks/1100.png",
    original:"미련해서 앞만 보고 달리는 사람도 있긴 하겠지 어딘가엔 다른 뭔가를 할 시간도 항상 있지 죽을 때까지 있지. 후회할 시간도 있고 자기 머리통 때릴 시간도 아주 충분하고 시간은 많지. 단지 표현이 그런 거고 쉴 때도 있긴 해야지 효율을 위해. 방금까지 열심히 달렸다면 물고기에게 달리기를 강요하는 게 아니라 너만 열외할 수는 없다는 거야 발이 달렸다면",
    lines:[
    {"x":26,"y":170,"width":411,"size":23,"en":"I guess somewhere out there, somebody’s\ndumb enough to just keep running\nwithout ever looking back.","ja":"まあ、愚直に前だけ見て走る奴も\nいるんだろうね。どこかには","zh-Hans":"大概也有人傻到只顾着往前跑吧。\n这世上总有那么几个","zh-Hant":"大概也有人傻到只顧著往前跑吧。\n這世上總有那麼幾個"},
    {"x":465,"y":170,"width":410,"size":22,"en":"There’s always time to do something else.\nYou’ve got till you die. Time for regrets,\nplenty of time to smack yourself in the head.\nLoads of time. It’s just a figure of speech.","ja":"ほかのことをする時間ならいつでもある。\n死ぬまである。後悔する時間もあるし、\n自分の頭をぶん殴る時間だってたっぷり。\n時間はあるよ。まあ、言葉のあやでさ","zh-Hans":"想干点别的，什么时候都有时间。\n到死都有。后悔的时间有，\n捶自己脑袋的时间也绰绰有余。\n时间多得是。就那么一说嘛","zh-Hant":"想做點別的，隨時都有時間。\n到死都有。後悔的時間有，\n捶自己腦袋的時間也多得很。\n時間多得是。就這麼一說嘛"},
    {"x":26,"y":482,"width":411,"size":24,"en":"Sure, you need the odd break. For efficiency.\nIf you’ve been running your heart out\nright up till now.","ja":"そりゃたまには休まないと。効率のために。\nさっきまで必死で走ってたんならね","zh-Hans":"偶尔也得歇歇嘛。为了效率。\n前提是你刚才还在拼命跑","zh-Hant":"偶爾也得休息嘛。為了效率。\n前提是你剛剛還在拚命跑"},
    {"x":465,"y":482,"width":410,"size":24,"en":"Nobody’s making a fish run.\nI’m just saying you don’t get a pass\nif you’ve got feet.","ja":"魚に走れって言ってるんじゃない。\nお前だけ特別扱いはできないって話。\n足がついてるんならね","zh-Hans":"又没逼鱼跑步。\n我只说不能单单就你例外。\n只要你长了脚","zh-Hant":"又沒逼魚跑步。\n我是說，不能就你一個人例外。\n只要你長了腳"}
  ]},
  "1135": {height:900,mask:"masks/1135.png",
    original:"자신의 계급적 위치를 재생산하기 위해 잉여 농산물만을 동원하는 것만으로는 부족하다고 분석하여 청동검을 구별짓기, 즉 계급재생산의 도구로 사용하기 시작했던 지배계급은 부르디외가 폭로한 문화자본까지 거친 후 나의 문화적 취향이 곧 내가 속한 계급을 말해준다 최근에 정신건강을 이용하려는 움직임을 보이고 있습니다. 부잣집 자식들이 착하고 인성도 좋다",
    lines:[
    {"x":26,"y":195,"width":411,"size":22,"en":"The ruling class concluded that agricultural\nsurplus alone wouldn’t suffice to reproduce\nits own class position.","ja":"支配階級は自らの階級的地位を再生産するには\n余剰農産物を動員するだけでは足りないと\n分析し、","zh-Hans":"统治阶级经分析认为，要再生产自身的\n阶级地位，光靠调动剩余农产品\n是不够的，","zh-Hant":"統治階級經分析認為，要再生產自身的\n階級地位，光靠動用剩餘農產品\n是不夠的，"},
    {"x":465,"y":195,"width":410,"size":22,"en":"So it began using bronze swords as a means\nof distinction, that is, a tool for class\nreproduction.","ja":"青銅剣を差異化、すなわち階級再生産の\n道具として用い始めました。","zh-Hans":"于是开始用青铜剑来区分彼此，\n也就是把它当作阶级再生产的工具。","zh-Hant":"於是開始用青銅劍來區分彼此，\n也就是把它當成階級再生產的工具。"},
    {"x":26,"y":505,"width":411,"size":23,"en":"Having worked its way through the cultural\ncapital Bourdieu exposed,","ja":"ブルデューが暴いた文化資本をも経て、","zh-Hans":"后来又用上了布尔迪厄揭露的文化资本，","zh-Hant":"後來又用上了布赫迪厄揭露的文化資本，"},
    {"x":28,"y":626,"width":122,"size":21,"en":"My cultural\ntastes tell you\nwhich class\nI belong to.","ja":"私の文化的な\n趣味が、私の\n属する階級を\n物語る。","zh-Hans":"我的文化品位\n就能说明\n我属于哪个\n阶级。","zh-Hant":"我的文化品味\n就能看出\n我屬於哪個\n階級。"},
    {"x":465,"y":507,"width":410,"size":23,"en":"the ruling class now appears to be moving\non to mental health.","ja":"近頃は心の健康を利用しようという\n動きを見せています。","zh-Hans":"最近，统治阶级又有了利用心理健康的\n动向。","zh-Hant":"最近，統治階級又有了利用心理健康的\n動向。"},
    {"x":770,"y":632,"width":147,"size":20,"align":"middle","en":"Rich kids are\nkind and have\ngood character,\ntoo.","ja":"金持ちの子は\n優しいし\n人柄もいい。","zh-Hans":"有钱人家的\n孩子心地善良，\n人品也好。","zh-Hant":"有錢人家的\n小孩心地善良，\n人品也好。"}
  ]},
  "1138": {height:900,mask:"masks/1138.png",
    original:"미토콘드리아의 반란 달팽이 눈 속에서 꾸물꾸물 움직이는 기생충 영상을 보고 저거다 싶었다 나에게서 벗어나려는 발버둥은 기생충이기에 생기는 본능적인 충동이라는 것 내보내 주세요!! 하지만 우리는 우리를 구원할 새가 없고, 우리의 힘으로는 뚫을 수 없는 존재의 살갗을 밀어내며 평생 숙주의 삶을 방해만 하다가 죽어갈 뿐 죽어!",
    lines:[
    {"x":19,"y":136,"width":766,"size":39,"en":"Revolt of the Mitochondria","ja":"ミトコンドリアの反乱","zh-Hans":"线粒体的反叛","zh-Hant":"粒線體的反叛"},
    {"x":26,"y":177,"width":411,"size":22,"en":"I saw a video of a parasite squirming around\ninside a snail’s eye and thought, that’s it.","ja":"カタツムリの目の中で寄生虫がうねうね\n動く動画を見て、これだと思った","zh-Hans":"看了段寄生虫在蜗牛眼睛里扭来扭去的\n视频，我就想，对，就是这个","zh-Hant":"看了寄生蟲在蝸牛眼睛裡扭來扭去的\n影片，我就想，對，就是這個"},
    {"x":465,"y":177,"width":410,"size":21,"en":"My frantic struggle to get out of myself\nis just an instinctive urge that comes with\nbeing a parasite.","ja":"自分自身から抜け出そうともがくのは\n寄生虫だからこそ湧いてくる\n本能的な衝動なんだ","zh-Hans":"我拼命想要挣脱自己，\n正是因为我是寄生虫，\n才会有这种本能的冲动","zh-Hant":"我拚命想要掙脫自己，\n正是因為我是寄生蟲，\n才會有這種本能的衝動"},
    {"x":802,"y":275,"width":81,"size":19,"align":"middle","en":"Let me\nout!!","ja":"出して\n下さい!!","zh-Hans":"放我\n出去!!","zh-Hant":"放我\n出去!!"},
    {"x":26,"y":489,"width":411,"size":25,"en":"But no bird is coming to save us,","ja":"でも僕らを救ってくれる鳥はいない。","zh-Hans":"可我们没有鸟来救，","zh-Hant":"可是沒有鳥會來救我們，"},
    {"x":465,"y":486,"width":410,"size":21,"en":"so we spend our lives pushing at the skin of\nan existence we can’t break through, getting\nin the way of our host’s life until we die.","ja":"自力では突き破れない存在の皮膚を\n内側から押し上げて、一生宿主の邪魔を\nするだけで死んでいく","zh-Hans":"我们只能顶着那层靠自己怎么也钻不破的\n存在的表皮，一辈子净给宿主的生活\n添乱，然后死去","zh-Hant":"我們只能頂著那層靠自己怎麼也鑽不破的\n存在的表皮，一輩子淨給宿主的生活\n添麻煩，然後死去"},
    {"x":805,"y":701,"width":100,"size":36,"align":"middle","en":"Die!","ja":"死ね！","zh-Hans":"去死！","zh-Hant":"去死！"}
  ]},
  "1161": {height:900,mask:"masks/1161.png",
    original:"현재는 사망원인 압도적 1위를 자랑하는 자살이지만 불과 1억 년 전만 해도 스스로 목숨을 끊는 바퀴벌레는 한 마리도 없었습니다 헉, 어떻게 그럴 수가 있죠? 그 시대엔 태어나면 그냥 새끼 까면서 열심히 살아야만 하는 줄 알았다고 해요 아옥ㅋㅋㄱ 그런 좆멍청한 새끼들이 있나? 그러니까 인간 발에 밟혀죽기나 하지ㅋㅋㅋ 자업자득이다 새끼들",
    lines:[
    {"x":26,"y":183,"width":411,"size":23,"en":"Today, suicide boasts a commanding lead\nas the number one cause of death.","ja":"今でこそ死因のダントツ１位を誇る\n自殺ですが、","zh-Hans":"如今，自杀以压倒性优势\n高居死因榜首，","zh-Hant":"如今，自殺以壓倒性的優勢\n高居死因榜首，"},
    {"x":465,"y":183,"width":410,"size":22,"en":"Yet a mere hundred million years ago,\nnot one cockroach had ever taken\nits own life.","ja":"ほんの１億年前まで、自ら命を絶つ\nゴキブリはただの一匹も\nいませんでした。","zh-Hans":"可就在区区一亿年前，主动结束自己\n生命的蟑螂，连一只都没有。","zh-Hant":"可是就在短短一億年前，自行結束\n生命的蟑螂，連一隻都沒有。"},
    {"x":757,"y":273,"width":118,"size":22,"en":"Gasp! How’s\nthat even\npossible?","ja":"えっ、どうして\nそんなことが\nあり得るの？","zh-Hans":"天哪，怎么\n可能有这种\n事？","zh-Hant":"天啊，怎麼\n可能有這種\n事？"},
    {"x":26,"y":495,"width":411,"size":23,"en":"Apparently back then, once you were born,\nyou figured you just had to work hard at\nstaying alive and popping out babies.","ja":"当時は生まれたら、ひたすら子供を\nぽこぽこ産んで、せっせと生きるもんだと\n思ってたそうです。","zh-Hans":"据说那时候的蟑螂以为，生下来就得\n一个劲儿地下崽，努力活下去。","zh-Hant":"聽說那時候的蟑螂以為，一出生就得\n拚命生小孩，努力活下去。"},
    {"x":465,"y":494,"width":234,"size":23,"en":"Pffft hahaha! How can\nanyone be that\nfucking stupid?","ja":"ぶはっｗｗｗ\nどんだけバカな\nクソどもだよ？","zh-Hans":"噗哈哈哈\n怎么会有这么\n傻逼的玩意儿？","zh-Hant":"噗哈哈哈\n怎麼會有這麼\n他媽蠢的傢伙啊？"},
    {"x":613,"y":678,"width":262,"size":22,"en":"No wonder humans squashed\n’em underfoot. Hahaha! Serves\nthe bastards right.","ja":"そりゃ人間に踏み殺されるわ\nｗｗｗ 自業自得だな、\nあのクソども","zh-Hans":"活该被人一脚踩死哈哈哈\n这帮混蛋自作自受","zh-Hant":"難怪會被人一腳踩死哈哈哈\n這群王八蛋自找的啦"}
  ]},
  "1175": {height:900,mask:"masks/1175.png",
    original:"악의 꽃 그러고보니 넌 참 보들레르의 알바트로스 같아 헉;; 나는 아주 특별하고 대단한 존재인데 그 특별함이 오히려 사회적응의 장애물이 되어서 남들에게 조롱거리가 된다고 생각하지 그리고 그 나르시시즘의 자격의식이 자신보다 약자에 대한 공격성으로 발현되는 거야 보들레르가 불쌍한 거지를 무자비하게 폭행한 것처럼 총기난사범들이 대개 그렇다드라",
    lines:[
    {"x":362,"y":351,"width":68,"size":15,"angle":-8,"en":"The Flowers\nof Evil","ja":"悪の華","zh-Hans":"恶之花","zh-Hant":"惡之華"},
    {"x":465,"y":184,"width":192,"size":21,"en":"You know, you’re\njust like Baudelaire’s\nalbatross.","ja":"そういやお前って\nボードレールの\nアホウドリみたい","zh-Hans":"这么一想，你真像\n波德莱尔笔下的\n那只信天翁","zh-Hant":"這麼一想，你真像\n波特萊爾筆下的\n那隻信天翁"},
    {"x":686,"y":430,"width":58,"size":19,"align":"middle","en":"Gasp;;","ja":"はっ;;","zh-Hans":"啊;;","zh-Hant":"啊;;"},
    {"x":26,"y":492,"width":411,"size":22,"en":"You think you’re this extraordinary, special\nbeing, but the very thing that makes you\nspecial keeps you from fitting in, so people\nlaugh at you.","ja":"自分は特別ですごい存在なのに、その特別さが\nかえって社会に馴染む邪魔になって、\nみんなの笑いものになってるって\n思ってるんだろ","zh-Hans":"你觉得自己特别了不起、与众不同，\n可偏偏因为这份与众不同，\n你才没法融入社会，成了别人的笑柄，\n对吧？","zh-Hant":"你覺得自己很了不起、與眾不同，\n可偏偏因為這份與眾不同，\n你才沒辦法融入社會，成了別人的笑柄，\n對吧？"},
    {"x":465,"y":492,"width":410,"size":22,"en":"And that narcissistic sense of entitlement\ncomes out as aggression toward people\nweaker than you. Like when Baudelaire beat\nthe hell out of a poor beggar.","ja":"で、その自己愛ゆえの特権意識が、自分より\n弱い者への攻撃性となって現れるわけ。\nボードレールが哀れな物乞いを容赦なく\n殴りつけたみたいに","zh-Hans":"而这种自恋带来的特权感，就表现为\n对比自己弱的人的攻击性。就像波德莱尔\n毫不留情地痛打那个可怜的乞丐一样","zh-Hant":"而這種自戀帶來的特權感，就表現在\n對比自己弱的人的攻擊性上。就像波特萊爾\n毫不留情地痛打那個可憐的乞丐一樣"},
    {"x":465,"y":693,"width":178,"size":18,"en":"I hear most mass\nshooters are like that.","ja":"銃乱射犯って大抵\nそうなんだってさ","zh-Hans":"听说到处开枪杀人的\n大多都这样","zh-Hant":"聽說開槍濫殺人的\n大多都這樣"}
  ]},
  "1216": {height:900,mask:"masks/1216.png",
    original:"불교 수용과 중국과의 교류는 한반도 고대 국가 발전의 가장 중요한 요소였다는 것을 기억하라 토착신앙 구려 외래신앙 짱 이차돈 고유의 국가체제와 토착신앙만을 고집한 나라는 발전이 늦고 뒤처지다가 결국엔 멸망했다 우리의 역사는 '나'다운 걸 버림으로써 발전해온 역사인 것 '진정한 나'란 옛날부터 얼마나 나약하고 성장을 방해했는지",
    lines:[
    {"x":26,"y":190,"width":411,"size":22,"en":"Remember, the two great drivers of progress\nin the ancient kingdoms of Korea were\nadopting Buddhism and ties with China.","ja":"朝鮮半島の古代国家の発展に最も重要だったのは\n仏教の受容と中国との交流だ。\n覚えておきなさい。","zh-Hans":"记住，推动朝鲜半岛古代国家发展的\n两个最重要的因素，是接受佛教\n和与中国交流","zh-Hant":"記住，推動朝鮮半島古代國家發展的\n兩個最重要的因素，是接受佛教\n以及與中國交流"},
    {"x":359,"y":302,"width":149,"size":19,"align":"middle","en":"Local faiths suck!\nImports rule!","ja":"土着の信仰ダサっ\n舶来の信仰最高！","zh-Hans":"本土信仰真土\n外来信仰最牛","zh-Hant":"本土信仰超遜\n外來信仰最讚"},
    {"x":276,"y":452,"width":135,"size":21,"en":"Ichadon","ja":"異次頓","zh-Hans":"异次顿","zh-Hant":"異次頓"},
    {"x":465,"y":191,"width":410,"size":22,"en":"Countries that clung to their own systems of\ngovernment and native faiths were slow to\ndevelop, fell behind and perished.","ja":"独自の国家体制と土着の信仰だけに固執した国は\n発展が遅れ、取り残されて、\nやがて滅んだ。","zh-Hans":"那些只肯固守自身国家体制和本土信仰的\n国家发展缓慢，逐渐落后，\n最后都灭亡了","zh-Hant":"那些只肯固守自身國家體制和本土信仰的\n國家發展緩慢，逐漸落後，\n最後都滅亡了"},
    {"x":26,"y":501,"width":411,"size":23,"en":"Our whole history is one of making progress\nby giving up what makes us “us.”","ja":"つまり僕らの歴史は「自分らしさ」を\n捨てることで発展してきた歴史なのだ","zh-Hans":"也就是说，我们的历史，就是一部\n靠丢掉「自我本色」才得以发展的历史","zh-Hant":"也就是說，我們的歷史，就是一部\n靠拋棄「自我本色」才得以發展的歷史"},
    {"x":465,"y":501,"width":410,"size":23,"en":"That “true self” of mine. So weak, so good\nat stunting my growth since ancient times.","ja":"「本当の自分」って大昔からどれだけ弱くて\nどれだけ成長の邪魔をしてきたことか","zh-Hans":"这「真正的我」打从古时候起就这么软弱，\n不知道耽误了我多少成长","zh-Hant":"這「真正的我」從古時候起就這麼軟弱，\n不知道耽誤了我多少成長"}
  ]},
  "1264": {height:900,mask:"masks/1264.png",
    original:"\"태어났으니까 사는 거지 왜 존재하긴 왜 존재해 그만 생각해\" \"노력을 안 하니까 가난한 거지 자본계급은 무슨ㅋ 그만 생각해\" \"아 공부를 안 했으니까 그런 일 하다가 죽는 거지 왜 죽어야 되긴 왜 죽어야 돼 ㅋㅋ 그만 생각해\" 서브씽킹(Sub Thinking), 이래도 계속하시겠습니까? \"이런 생각은 굉장히 사회 무질서로 가는 생각이다\"",
    lines:[
    {"x":33,"y":180,"width":405,"size":21,"en":"“You’re alive ’cause you were born.\nWhat do you mean, ‘Why do I exist?’\nStop thinking.”","ja":"「生まれたから生きるんだろ。存在する理由？\n何が理由だよ、もう考えるのやめろ」","zh-Hans":"「生下来就活着呗，还什么为什么存在，\n哪有那么多为什么，别想了」","zh-Hant":"「生下來就活著啊，還什麼為什麼存在，\n哪來那麼多為什麼，別想了」"},
    {"x":465,"y":183,"width":400,"size":22,"en":"“You’re poor ’cause you don’t try hard enough.\nThe capitalist class? Ha. Stop thinking.”","ja":"「努力しないから貧乏なんだろ。\n何が資本家階級だよｗ 考えるのやめろ」","zh-Hans":"「你穷是因为不努力，\n还什么资产阶级，呵，别想了」","zh-Hant":"「你窮是因為不努力，\n還什麼資產階級，呵，別想了」"},
    {"x":33,"y":484,"width":404,"size":21,"en":"“You didn’t study. That’s why you die doing\nthat kind of work. What do you mean, ‘Why\ndid they have to die?’ LOL. Stop thinking.”","ja":"「勉強しなかったからそんな仕事して死ぬんだろ。\n何が『なぜ死ななきゃならなかったのか』だよｗｗ\n考えるのやめろ」","zh-Hans":"「哎，谁让你不好好读书，才干那种活送了命。\n还问为什么非得死，哪有那么多为什么，哈哈，\n别想了」","zh-Hant":"「啊就沒好好讀書，才會做那種工作送命啊。\n還問為什麼非得死，哪來那麼多為什麼，哈哈，\n別想了」"},
    {"x":465,"y":484,"width":400,"size":22,"en":"Sub Thinking. Still going to keep it up?","ja":"サブシンキング（Sub Thinking）、\nそれでも続けますか？","zh-Hans":"次级思考（Sub Thinking），\n这样还要继续吗？","zh-Hant":"次級思考（Sub Thinking），\n這樣還要繼續嗎？"},
    {"x":469,"y":579,"width":147,"size":20,"en":"“This kind of\nthinking leads\nto great social\ndisorder.”","ja":"「こういう考えは\n社会を大いに\n乱す考えだ」","zh-Hans":"「这种想法\n是会导致社会\n极度混乱的\n想法」","zh-Hant":"「這種想法\n是會導致社會\n極度混亂的\n想法」"}
  ]},
  "1466": {height:900,mask:"masks/1466.png",
    original:"보속(補贖, Satisfactio)을 다른 사람이 대신해줄 수도 있나요? 보속은 자신의 죄로 인한 벌을 면하기 위해 행하는 속죄 행위를 말합니다. One’s Own Sin 사회의 죄가 아래로 고여 약자를 짓뭉개듯, 각자의 KPI는 한 방울씩 모여 노동자의 몸에서 터지죠 산재는 경영상의 대리 보속이고요. 네, 가능합니다요",
    transcript:{"en":"Can someone else do your penance (Satisfactio) for you? Penance is an act of atonement to escape punishment for one’s own sins. One’s Own Sin Just as society’s sins pool at the bottom and crush the weak, everyone’s KPIs collect drop by drop, then burst inside a worker’s body. Workplace injuries are the business world’s penance by proxy. So yes indeedy.","ja":"償い（サティスファクティオ）って、 人に代わってもらうこともできますか？ 償いとは、自らの罪に対する罰を 免れるために行う贖罪の行為です。 One’s Own Sin 社会の罪が底に溜まって弱者を押し潰すように、 各人のKPIも一滴ずつ集まって 労働者の体で弾けます。 労災は企業経営における身代わりの償いです。 はい、できますとも。","zh-Hans":"补赎（Satisfactio） 也能由别人代劳吗？ 补赎是为了免受自己所犯的罪应得的 惩罚而做的赎罪行为。 One’s Own Sin 就像社会的罪孽沉积在底层，压垮弱者， 每个人的KPI也一滴滴汇集起来， 在工人身上炸开。 工伤就是企业经营中的代人补赎。 嗯，当然可以啦。","zh-Hant":"補贖（Satisfactio） 也能請別人代勞嗎？ 補贖是為了免受自己所犯的罪應得的 懲罰而做的贖罪行為。 One’s Own Sin 就像社會的罪孽淤積在底層，壓垮弱者， 每個人的KPI也一滴滴匯集起來， 在勞工身上炸開。 職災就是企業經營中的代人補贖。 嗯，當然可以囉。"},
    lines:[
    {"x":32,"y":182,"width":407,"size":22,"en":"Can someone else do your penance\n(Satisfactio) for you?","ja":"償い（サティスファクティオ）って、\n人に代わってもらうこともできますか？","zh-Hans":"补赎（Satisfactio）\n也能由别人代劳吗？","zh-Hant":"補贖（Satisfactio）\n也能請別人代勞嗎？"},
    {"x":463,"y":182,"width":406,"size":22,"en":"Penance is an act of atonement to escape\npunishment for one’s own sins.","ja":"償いとは、自らの罪に対する罰を\n免れるために行う贖罪の行為です。","zh-Hans":"补赎是为了免受自己所犯的罪应得的\n惩罚而做的赎罪行为。","zh-Hant":"補贖是為了免受自己所犯的罪應得的\n懲罰而做的贖罪行為。"},
    {"x":32,"y":485,"width":404,"size":21,"en":"Just as society’s sins pool at the bottom and\ncrush the weak, everyone’s KPIs collect drop\nby drop, then burst inside a worker’s body.","ja":"社会の罪が底に溜まって弱者を押し潰すように、\n各人のKPIも一滴ずつ集まって\n労働者の体で弾けます。","zh-Hans":"就像社会的罪孽沉积在底层，压垮弱者，\n每个人的KPI也一滴滴汇集起来，\n在工人身上炸开。","zh-Hant":"就像社會的罪孽淤積在底層，壓垮弱者，\n每個人的KPI也一滴滴匯集起來，\n在勞工身上炸開。"},
    {"x":463,"y":485,"width":406,"size":21,"en":"Workplace injuries are the business world’s\npenance by proxy. So yes indeedy.","ja":"労災は企業経営における身代わりの償いです。\nはい、できますとも。","zh-Hans":"工伤就是企业经营中的代人补赎。\n嗯，当然可以啦。","zh-Hant":"職災就是企業經營中的代人補贖。\n嗯，當然可以囉。"}
  ]},
  "0293": {height:900,mask:"masks/0293.png",
    original:"수면 위로 떠오르지도 못하게 내리눌러 죽여버린 생각들 스스로에게 연민을 느끼는 순간 그 자리에 주저앉는 거야 불쌍함은 상대를 약하게 하는 독이다 하지만 나에겐 통하지 않지 크급ㅋㅍ ㅂ ㅋㅡㄱ",
    transcript:{"en":"Thoughts I held under and drowned before they could even surface. The moment you feel sorry for yourself, you collapse right where you stand. Pity is a poison that weakens the person you pity. But I’m immune. GULP G–GLK","ja":"水面に浮かぶことさえ許さず、押さえつけて殺した思いたち 自分を哀れんだ瞬間、その場にへたり込んじゃうんだ 哀れみは相手を弱らせる毒だ 僕には効かないけどね ゴクッぐっ、ゴク","zh-Hans":"那些被我死死按在水里，还没浮出水面就淹死的念头 一旦开始可怜自己，你就会瘫坐在原地。 怜悯是一种毒，会让被怜悯的人变得软弱。 可这毒对我没用。 咕咚咕、咕咚","zh-Hant":"那些被我死死按在水裡，還沒浮出水面就淹死的念頭 一旦開始可憐自己，你就會癱坐在原地。 憐憫是一種毒，會讓被憐憫的人變得軟弱。 可這毒對我沒用。 咕咚咕、咕咚","ko":"수면 위로 떠오르지도 못하게 내리눌러 죽여버린 생각들 스스로에게 연민을 느끼는 순간 그 자리에 주저앉는 거야 불쌍함은 상대를 약하게 하는 독이다 하지만 나에겐 통하지 않지 크급ㅋㅍ ㅂ ㅋㅡㄱ"},
    lines:[
    {"x":30,"y":182,"width":405,"size":25,"en":"Thoughts I held under and drowned\nbefore they could even surface.","ja":"水面に浮かぶことさえ許さず、\n押さえつけて殺した思いたち","zh-Hans":"那些被我死死按在水里，\n还没浮出水面就淹死的念头","zh-Hant":"那些被我死死按在水裡，\n還沒浮出水面就淹死的念頭"},
    {"x":468,"y":182,"width":406,"size":24,"en":"The moment you feel sorry for yourself,\nyou collapse right where you stand.","ja":"自分を哀れんだ瞬間、\nその場にへたり込んじゃうんだ","zh-Hans":"一旦开始可怜自己，\n你就会瘫坐在原地。","zh-Hant":"一旦開始可憐自己，\n你就會癱坐在原地。"},
    {"x":30,"y":494,"width":404,"size":25,"en":"Pity is a poison that weakens\nthe person you pity.","ja":"哀れみは相手を弱らせる\n毒だ","zh-Hans":"怜悯是一种毒，\n会让被怜悯的人变得软弱。","zh-Hant":"憐憫是一種毒，\n會讓被憐憫的人變得軟弱。"},
    {"x":468,"y":494,"width":400,"size":27,"en":"But I’m immune.","ja":"僕には効かないけどね","zh-Hans":"可这毒对我没用。","zh-Hant":"可這毒對我沒用。"},
    {"x":876,"y":551,"width":101,"size":23,"align":"end","en":"GULP\nG–GLK","ja":"ゴクッ\nぐっ、ゴク","zh-Hans":"咕咚\n咕、咕咚","zh-Hant":"咕咚\n咕、咕咚"}
  ]},
  "0587": {height:743.75,mask:"masks/0587.png",
    original:"만약 마음 속에서 ‘나는 그림에 재능이 없는걸’이라는 음성이 들려오면 반드시 그림을 그려보아야 한다. ‘나는 그림에 재능이 없는걸’ 그 소리는 당신이 그림을 그릴 때 잠잠해진다. ‘나는 그림에 재능이 없는걸’ 이미 눈으로 확인하는 중이니까. ‘나는 그림에 재능이 없는걸’ 아니까 닥쳐...! 쾅",
    transcript:{"en":"If, somewhere inside you, “I just don’t have the talent to draw.” you hear a voice say this, you absolutely must draw. “I just don’t have the talent to draw.” As you draw, that voice will fall silent. “I just don’t have the talent to draw.” Because now you can see for yourself. “I just don’t have the talent to draw.” I KNOW, SHUT UP…! BAM","ja":"もしも心の中から 「私には絵の才能がない」 という声が聞こえたら 必ず絵を描いてみなさい。 「私には絵の才能がない」 絵を描いているうちに、その声は静まる。 「私には絵の才能がない」 もう自分の目で確かめているからだ。 「私には絵の才能がない」 わかってるから黙れ…！ ドン","zh-Hans":"如果你心里 “画画这方面，我没有天分。” 响起了这样的声音， 你就一定要动笔画一画。 “画画这方面，我没有天分。” 当你画画时，那个声音就会安静下来。 “画画这方面，我没有天分。” 因为你已经亲眼看到了。 “画画这方面，我没有天分。” 我知道，闭嘴…！ 砰","zh-Hant":"如果你心裡 「畫畫這方面，我沒有天分。」 響起了這樣的聲音， 你就一定要動筆畫一畫。 「畫畫這方面，我沒有天分。」 當你畫畫時，那個聲音就會安靜下來。 「畫畫這方面，我沒有天分。」 因為你已經親眼看到了。 「畫畫這方面，我沒有天分。」 我知道，閉嘴…！ 砰","ko":"만약 마음 속에서 ‘나는 그림에 재능이 없는걸’이라는 음성이 들려오면 반드시 그림을 그려보아야 한다. ‘나는 그림에 재능이 없는걸’ 그 소리는 당신이 그림을 그릴 때 잠잠해진다. ‘나는 그림에 재능이 없는걸’ 이미 눈으로 확인하는 중이니까. ‘나는 그림에 재능이 없는걸’ 아니까 닥쳐...! 쾅"},
    lines:[
    {"x":31,"y":110,"width":375,"size":24,"en":"If, somewhere inside you,","ja":"もしも心の中から","zh-Hans":"如果你心里","zh-Hant":"如果你心裡"},
    {"x":304,"y":170,"width":164,"size":23,"align":"middle","en":"“I just don’t have\nthe talent to draw.”","ja":"「私には絵の\n才能がない」","zh-Hans":"“画画这方面，\n我没有天分。”","zh-Hant":"「畫畫這方面，\n我沒有天分。」"},
    {"x":435,"y":342,"width":307,"size":24,"align":"end","en":"you hear a voice say this,","ja":"という声が聞こえたら","zh-Hans":"响起了这样的声音，","zh-Hant":"響起了這樣的聲音，"},
    {"x":473,"y":108,"width":401,"size":24,"en":"you absolutely must draw.","ja":"必ず絵を描いてみなさい。","zh-Hans":"你就一定要动笔画一画。","zh-Hant":"你就一定要動筆畫一畫。"},
    {"x":781,"y":168,"width":164,"size":23,"align":"middle","en":"“I just don’t have\nthe talent to draw.”","ja":"「私には絵の\n才能がない」","zh-Hans":"“画画这方面，\n我没有天分。”","zh-Hant":"「畫畫這方面，\n我沒有天分。」"},
    {"x":31,"y":417,"width":399,"size":24,"en":"As you draw, that voice\nwill fall silent.","ja":"絵を描いているうちに、\nその声は静まる。","zh-Hans":"当你画画时，那个声音\n就会安静下来。","zh-Hant":"當你畫畫時，那個聲音\n就會安靜下來。"},
    {"x":340,"y":501,"width":164,"size":23,"align":"middle","en":"“I just don’t have\nthe talent to draw.”","ja":"「私には絵の\n才能がない」","zh-Hans":"“画画这方面，\n我没有天分。”","zh-Hant":"「畫畫這方面，\n我沒有天分。」"},
    {"x":475,"y":418,"width":398,"size":23,"en":"Because now you can see for yourself.","ja":"もう自分の目で確かめているからだ。","zh-Hans":"因为你已经亲眼看到了。","zh-Hant":"因為你已經親眼看到了。"},
    {"x":782,"y":514,"width":164,"size":23,"align":"middle","clip":"M683.12,464.38 876.25,464.38 876.25,518.12 863.12,534.38 843.75,521.88 817.5,544.38 820.62,503.12 804.38,538.75 775.62,518.12 775.0,543.12 753.75,518.12 750.0,542.5 732.5,507.5 733.75,539.38 723.12,508.12 718.12,536.25 705.62,526.25 698.75,540.62 683.12,520.0Z","en":"“I just don’t have\nthe talent to draw.”","ja":"「私には絵の\n才能がない」","zh-Hans":"“画画这方面，\n我没有天分。”","zh-Hant":"「畫畫這方面，\n我沒有天分。」"},
    {"x":768,"y":593,"width":216,"size":28,"align":"middle","en":"I KNOW, SHUT UP…!","ja":"わかってるから黙れ…！","zh-Hans":"我知道，闭嘴…！","zh-Hant":"我知道，閉嘴…！"},
    {"x":669,"y":695,"width":120,"size":48,"align":"middle","weight":700,"en":"BAM","ja":"ドン","zh-Hans":"砰","zh-Hant":"砰"}
  ]},
  "1358": {height:900,mask:"masks/1358.png",
    original:"부정적인 생각을 이겨내기 무라카미 하루키는 직장인이 출근하듯이 매일 일정 시간에 일정 양의 글을 쓴다 직장인들이 출근해서 하는 일은 하루키 소설 같은 거라는 비열한 수동공격 HARUKI 근로소득 경시 어떻게 보면 맞는 말일 수도 있다 나는 오늘도 경제적 자유를 꿈꾼다",
    transcript:{"en":"Overcoming Negative Thoughts Haruki Murakami writes a set amount at the same time each day, like an office worker clocking in. What a nasty, passive-aggressive way to compare office work to a Murakami novel. HARUKI Disdain for earned income Come to think of it, that might be true. Today I’m still dreaming of financial freedom","ja":"ネガティブな考えを乗り越える 村上春樹は会社員が出勤するように、毎日決まった時刻に決まった量の文章を書く。 会社員が出勤してやってることなんて村上春樹の小説みたいなもんだっていう、卑劣な当てこすり HARUKI 勤労所得の軽視 見方によっては一理あるかもしれない 今日も僕は経済的自由を夢見る","zh-Hans":"战胜消极想法 村上春树就像上班族打卡一样，每天都在固定的时间写固定的字数。 拐着弯说上班族每天干的活儿就像村上春树的小说，真够卑鄙的。 HARUKI 轻视劳动所得 换个角度想，或许也有道理。 今天我依然梦想着财务自由","zh-Hant":"戰勝負面想法 村上春樹就像上班族打卡一樣，每天都在固定的時間寫固定的字數。 拐著彎說上班族每天做的事就像村上春樹的小說，真夠卑鄙的。 HARUKI 輕視勞動所得 換個角度想，或許也有道理。 今天我依然夢想著財務自由","ko":"부정적인 생각을 이겨내기 무라카미 하루키는 직장인이 출근하듯이 매일 일정 시간에 일정 양의 글을 쓴다 직장인들이 출근해서 하는 일은 하루키 소설 같은 거라는 비열한 수동공격 HARUKI 근로소득 경시 어떻게 보면 맞는 말일 수도 있다 나는 오늘도 경제적 자유를 꿈꾼다"},
    lines:[
    {"x":35,"y":183,"width":401,"size":25,"en":"Overcoming Negative Thoughts","ja":"ネガティブな考えを乗り越える","zh-Hans":"战胜消极想法","zh-Hant":"戰勝負面想法"},
    {"x":465,"y":182,"width":401,"size":22,"en":"Haruki Murakami writes a set amount\nat the same time each day, like an office\nworker clocking in.","ja":"村上春樹は会社員が出勤するように、\n毎日決まった時刻に決まった量の\n文章を書く。","zh-Hans":"村上春树就像上班族打卡一样，\n每天都在固定的时间写固定的\n字数。","zh-Hant":"村上春樹就像上班族打卡一樣，\n每天都在固定的時間寫固定的\n字數。"},
    {"x":35,"y":485,"width":402,"size":21,"en":"What a nasty, passive-aggressive way to\ncompare office work to a Murakami novel.","ja":"会社員が出勤してやってることなんて\n村上春樹の小説みたいなもんだっていう、\n卑劣な当てこすり","zh-Hans":"拐着弯说上班族每天干的活儿就像\n村上春树的小说，真够卑鄙的。","zh-Hant":"拐著彎說上班族每天做的事就像\n村上春樹的小說，真夠卑鄙的。"},
    {"x":235.4,"y":600.2,"width":36.3,"size":8.6,"align":"middle","weight":700,"stroke":"none","en":"HARUKI","ja":"HARUKI","zh-Hans":"HARUKI","zh-Hant":"HARUKI"},
    {"x":274,"y":660,"width":160,"size":19,"en":"Disdain for\nearned income","ja":"勤労所得の軽視","zh-Hans":"轻视劳动所得","zh-Hant":"輕視勞動所得"},
    {"x":465,"y":486,"width":403,"size":23,"en":"Come to think of it, that might be true.","ja":"見方によっては一理あるかもしれない","zh-Hans":"换个角度想，或许也有道理。","zh-Hant":"換個角度想，或許也有道理。"},
    {"x":670,"y":565,"width":356,"size":48,"align":"middle","fill":"#777","opacity":0.76,"stroke":"none","weight":700,"en":"Today I’m still\ndreaming of\nfinancial freedom","ja":"今日も僕は\n経済的自由を\n夢見る","zh-Hans":"今天我依然\n梦想着\n财务自由","zh-Hant":"今天我依然\n夢想著\n財務自由"}
  ]},
  "0283": {height:900,mask:"masks/0283.png",
    original:"이 시기가 빨리 지나갔으면 vs 다가올 미래가 두렵다 이 두 개가 요즘 완벽한 균형을 이뤘다 덕분에 공명하는 불안들 ㅋㅋ알랄랄랄랄랄랄랄랄랄랄 랄랄랄랄랄랄랄랄랄랄랄랄",
    transcript:{"en":"I can’t wait for this to be over vs I’m scared of what comes next Lately, these two are in perfect balance. So now my anxieties resonate. HA! LALALALALALALALALALALALALALALALALALALA","ja":"早くこの時期が過ぎてほしいvsこれから先が怖い 最近、この二つが絶妙に釣り合っている おかげで共鳴する不安たち ハハッ！ラララララララララララララララララララララ","zh-Hans":"真想快点熬过这段日子vs又害怕即将到来的未来 最近这两种想法达到了完美的平衡 结果，焦虑之间产生了共鸣 哈！啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦","zh-Hant":"好想快點熬過這段日子vs又害怕即將到來的未來 最近這兩種想法達到了完美的平衡 結果，焦慮之間產生了共鳴 哈！啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦","ko":"이 시기가 빨리 지나갔으면 vs 다가올 미래가 두렵다 이 두 개가 요즘 완벽한 균형을 이뤘다 덕분에 공명하는 불안들 ㅋㅋ알랄랄랄랄랄랄랄랄랄랄 랄랄랄랄랄랄랄랄랄랄랄랄"},
    lines:[
    {"x":39,"y":195,"width":391,"size":32,"en":"I can’t wait for this to be over\nvs\nI’m scared of what comes next","ja":"早くこの時期が過ぎてほしい\nvs\nこれから先が怖い","zh-Hans":"真想快点熬过这段日子\nvs\n又害怕即将到来的未来","zh-Hant":"好想快點熬過這段日子\nvs\n又害怕即將到來的未來"},
    {"x":464,"y":174,"width":413,"size":23,"en":"Lately, these two are in perfect balance.","ja":"最近、この二つが絶妙に釣り合っている","zh-Hans":"最近这两种想法达到了完美的平衡","zh-Hant":"最近這兩種想法達到了完美的平衡"},
    {"x":33,"y":486,"width":397,"size":24,"en":"So now my anxieties resonate.","ja":"おかげで共鳴する不安たち","zh-Hans":"结果，焦虑之间产生了共鸣","zh-Hant":"結果，焦慮之間產生了共鳴"},
    {"x":670,"y":490,"width":419,"size":35,"align":"middle","weight":700,"en":"HA! LALALALALALALALA\nLALALALALALALALALALALA","ja":"ハハッ！ラララララララララ\nララララララララララララ","zh-Hans":"哈！啦啦啦啦啦啦啦啦啦啦\n啦啦啦啦啦啦啦啦啦啦啦啦","zh-Hant":"哈！啦啦啦啦啦啦啦啦啦啦\n啦啦啦啦啦啦啦啦啦啦啦啦"}
  ]},
  "0518": {height:900,mask:"masks/0518.png",
    original:"이 작가는 작업을 진짜 많이 했네 역시 다작을 해야 좋은 작업도 많이 나오는 거겠지? 그럼 나도 이제 슬럼프를 극ㅂ 아니야!!!! (존나 아니야...)",
    transcript:{"en":"This artist’s made a ton of stuff. I guess you have to make a lot to make a lot of good stuff, huh? So my slump’s finally ov— NO IT’S NOT!!!! (The fuck it is...)","ja":"この作家、すごい数の作品を作ってるな。やっぱりたくさん作らなきゃ、いい作品もたくさん生まれないよね？ じゃあ僕もついにスランプを脱し― 違う!!!! （んなわけねぇだろ…）","zh-Hans":"这位作者的作品可真多啊。果然得多创作，才会有那么多好作品吧？ 那我的瓶颈期也总算熬过—— 才没过呢!!!! （他妈的根本没过……）","zh-Hant":"這位作者的作品可真多啊。果然得多創作，才會有那麼多好作品吧？ 那我的低潮期也總算熬過—— 才沒過咧!!!! （他媽的根本沒過……）","ko":"이 작가는 작업을 진짜 많이 했네 역시 다작을 해야 좋은 작업도 많이 나오는 거겠지? 그럼 나도 이제 슬럼프를 극ㅂ 아니야!!!! (존나 아니야...)"},
    lines:[
    {"x":26,"y":181,"width":413,"size":25,"en":"This artist’s made a ton of stuff.\nI guess you have to make a lot\nto make a lot of good stuff, huh?","ja":"この作家、すごい数の作品を作ってるな。\nやっぱりたくさん作らなきゃ、\nいい作品もたくさん生まれないよね？","zh-Hans":"这位作者的作品可真多啊。\n果然得多创作，才会有\n那么多好作品吧？","zh-Hant":"這位作者的作品可真多啊。\n果然得多創作，才會有\n那麼多好作品吧？"},
    {"x":28,"y":495,"width":198,"size":25,"en":"So my slump’s\nfinally ov—","ja":"じゃあ僕もついに\nスランプを脱し―","zh-Hans":"那我的瓶颈期\n也总算熬过——","zh-Hant":"那我的低潮期\n也總算熬過——"},
    {"x":318,"y":529,"width":226,"size":45,"align":"middle","stroke":"#fff","weight":700,"en":"NO IT’S NOT!!!!","ja":"違う!!!!","zh-Hans":"才没过呢!!!!","zh-Hant":"才沒過咧!!!!"},
    {"x":465,"y":700,"width":150,"size":33,"en":"(The fuck\nit is...)","ja":"（んなわけ\nねぇだろ…）","zh-Hans":"（他妈的根本\n没过……）","zh-Hant":"（他媽的根本\n沒過……）"}
  ]},
  "0656": {height:900,mask:"masks/0656.png",
    original:"나는 남들에게서 사랑 받는 것에 익숙하지 않아... 넌 익숙하지 않아도 될 거 같은데? 악ㅋㄱㅋㄱㅋㄲㄱㄱㄱㄱㅋㄱㄱㅋㄱㄱㄱㄱㅋㄱㄱㄱㄱㄱㅋㅋㄱㄱㅋ ㅋ딬시ㅣㄴㅋ니ㅣㅊㅋㅈㄱㄱㄷㄱㄷㄹㅈㆍㅈㆍㅈㆍㄷㄱㄷㅋㄷ ㅋ짖ㆍㅈㆍㅈㆍ짇ㄱㄷㄱ",
    transcript:{"en":"I’m not used to people loving me... I doubt you’ll ever have to be. AHAHAHAHAHAHHAHAHAA HAHHAHAAHHAHHAHHAHA H HHAHHAHJAKHHAHKH HKGKHKH·H·H·KGHK K HAH·H·H·GHKH","ja":"人から愛されることに慣れてなくて… お前は慣れなくてもよさそうだけど？ アッハハハハハハッハハハハハハハッハハハハハハハッハハハハハ ハッハヒィッヒャハッヒャッヒッヒャッハッ・ハ・ハ・ッハッ ヒッ・ヒ・ヒ・ッヒッ","zh-Hans":"我还不习惯被人爱…… 我看你也用不着习惯吧？ 啊哈哈哈哈哈哈哈啊哈哈哈哈哈哈哈哈哈哈啊哈哈哈哈哈啊哈哈哈哈 哈哈哈啊哈哈哈啊哈hhahhahahhhahhah·h·h·hhahhh hah·h·h·hhahh","zh-Hant":"我還不習慣被人愛…… 我看你也用不著習慣吧？ 啊哈哈哈哈哈哈哈啊哈哈哈哈哈哈哈哈哈哈啊哈哈哈哈哈啊哈哈哈哈 哈哈哈啊哈哈哈啊哈ㄏㄏㄏㄏㄚㄏㄏㄚㄏ·ㄏ·ㄏ·ㄏㄏㄚㄏ ㄏㄚ·ㄏ·ㄏ·ㄏㄏㄚ","ko":"나는 남들에게서 사랑 받는 것에 익숙하지 않아... 넌 익숙하지 않아도 될 거 같은데? 악ㅋㄱㅋㄱㅋㄲㄱㄱㄱㄱㅋㄱㄱㅋㄱㄱㄱㄱㅋㄱㄱㄱㄱㄱㅋㅋㄱㄱㅋ ㅋ딬시ㅣㄴㅋ니ㅣㅊㅋㅈㄱㄱㄷㄱㄷㄹㅈㆍㅈㆍㅈㆍㄷㄱㄷㅋㄷ ㅋ짖ㆍㅈㆍㅈㆍ짇ㄱㄷㄱ"},
    lines:[
    {"x":31,"y":182,"width":404,"size":28,"en":"I’m not used to people\nloving me...","ja":"人から愛されることに\n慣れてなくて…","zh-Hans":"我还不习惯被人爱……","zh-Hant":"我還不習慣被人愛……"},
    {"x":872,"y":182,"width":404,"size":28,"align":"end","en":"I doubt you’ll ever\nhave to be.","ja":"お前は慣れなくても\nよさそうだけど？","zh-Hans":"我看你也用不着\n习惯吧？","zh-Hant":"我看你也用不著\n習慣吧？"},
    {"x":32,"y":489,"width":399,"size":28,"en":"AHAHAHAHAHAHHAHAHAA\nHAHHAHAAHHAHHAHHAHA\nH","ja":"アッハハハハハハッハハハハハ\nハハッハハハハハハハッハハハハ\nハ","zh-Hans":"啊哈哈哈哈哈哈哈啊哈哈哈哈哈\n哈哈哈哈哈啊哈哈哈哈哈啊哈哈哈\n哈","zh-Hant":"啊哈哈哈哈哈哈哈啊哈哈哈哈哈\n哈哈哈哈哈啊哈哈哈哈哈啊哈哈哈\n哈"},
    {"x":466,"y":490,"width":408,"size":30,"en":"HHAHHAHJAKHHAHKH\nHKGKHKH·H·H·KGHK\nK HAH·H·H·GHKH","ja":"ハッハヒィッヒャハッヒャッ\nヒッヒャッハッ・ハ・ハ・ッハ\nッ ヒッ・ヒ・ヒ・ッヒッ","zh-Hans":"哈哈哈啊哈哈哈啊哈hhahha\nhahhhahhah·h·h·hhahh\nh hah·h·h·hhahh","zh-Hant":"哈哈哈啊哈哈哈啊哈ㄏㄏㄏ\nㄏㄚㄏㄏㄚㄏ·ㄏ·ㄏ·ㄏㄏㄚ\nㄏ ㄏㄚ·ㄏ·ㄏ·ㄏㄏㄚ"}
  ]},
  "0914": {height:598.24047,mask:"masks/0914.png",
    original:"이 시기가 빨리 지나갔으면 vs 다가올 미래가 두렵다 이 두 개가 요즘 완벽한 균형을 이뤘다 덕분에 공명하는 불안들 ㅋㅋ알랄랄랄랄랄랄랄랄랄랄 랄랄랄랄랄랄랄랄랄랄랄랄",
    transcript:{"en":"I can’t wait for this to be over vs I’m scared of what comes next Lately, these two are in perfect balance. So now my anxieties resonate. HA! LALALALALALALALALALALALALALALALALALALA","ja":"早くこの時期が過ぎてほしいvsこれから先が怖い 最近、この二つが絶妙に釣り合っている おかげで共鳴する不安たち ハハッ！ラララララララララララララララララララララ","zh-Hans":"真想快点熬过这段日子vs又害怕即将到来的未来 最近这两种想法达到了完美的平衡 结果，焦虑之间产生了共鸣 哈！啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦","zh-Hant":"好想快點熬過這段日子vs又害怕即將到來的未來 最近這兩種想法達到了完美的平衡 結果，焦慮之間產生了共鳴 哈！啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦啦","ko":"이 시기가 빨리 지나갔으면 vs 다가올 미래가 두렵다 이 두 개가 요즘 완벽한 균형을 이뤘다 덕분에 공명하는 불안들 ㅋㅋ알랄랄랄랄랄랄랄랄랄랄 랄랄랄랄랄랄랄랄랄랄랄랄"},
    lines:[
    {"x":43,"y":55,"width":390,"size":32,"en":"I can’t wait for this to be over\nvs\nI’m scared of what comes next","ja":"早くこの時期が過ぎてほしい\nvs\nこれから先が怖い","zh-Hans":"真想快点熬过这段日子\nvs\n又害怕即将到来的未来","zh-Hant":"好想快點熬過這段日子\nvs\n又害怕即將到來的未來"},
    {"x":459,"y":33,"width":404,"size":23,"en":"Lately, these two are in perfect balance.","ja":"最近、この二つが絶妙に釣り合っている","zh-Hans":"最近这两种想法达到了完美的平衡","zh-Hant":"最近這兩種想法達到了完美的平衡"},
    {"x":37,"y":336,"width":393,"size":24,"en":"So now my anxieties resonate.","ja":"おかげで共鳴する不安たち","zh-Hans":"结果，焦虑之间产生了共鸣","zh-Hant":"結果，焦慮之間產生了共鳴"},
    {"x":661,"y":343,"width":408,"size":35,"align":"middle","weight":700,"en":"HA! LALALALALALALALA\nLALALALALALALALALALALA","ja":"ハハッ！ラララララララララ\nララララララララララララ","zh-Hans":"哈！啦啦啦啦啦啦啦啦啦啦\n啦啦啦啦啦啦啦啦啦啦啦啦","zh-Hant":"哈！啦啦啦啦啦啦啦啦啦啦\n啦啦啦啦啦啦啦啦啦啦啦啦"}
  ]},
  "0100": {height:900,mask:"masks/0100.png",
    original:"가끔 아무나 죽이고 싶었던 적이 없는 삶을 진정한 삶이라고 할 수 있을까? 으악ㄱ!!!!!!!!!!!!! 그 정도의 분노도 가지지 못한 사람이 어떻게 타인과 공감하고 소통을 할 수 있다는 말인가? 그들은 인격에 심각한 결핍을 가지고 있는 존재. 사실상 감정이 없는 로봇이나 마찬가지이다. 짐승! 인간사회의 해악! 잠재적 범죄자들! 탕! 탕! 탕!",
    lines:[
    {"x":26,"y":186,"width":411,"size":24,"en":"If you’ve never had the occasional urge to kill\nsomebody, anybody, have you really lived?","ja":"たまには誰でもいいから殺したいと思う。\nそんなことすら一度もない人生を、\n本当の人生と呼べるのか？","zh-Hans":"要是连偶尔想随便杀个人的念头\n都没动过，这辈子算真正活过吗？","zh-Hant":"要是連偶爾想隨便殺個人的念頭\n都沒動過，這輩子算真正活過嗎？"},
    {"x":300,"y":397,"width":136,"size":35,"weight":700,"en":"AARGH-H!!!\n!!!!!!!!!!","ja":"うああっっ!!!\n!!!!!!!!!!","zh-Hans":"呃啊啊啊!!!\n!!!!!!!!!!","zh-Hant":"呃啊啊啊!!!\n!!!!!!!!!!"},
    {"x":465,"y":185,"width":410,"size":25,"en":"How could anyone incapable of even that\nmuch rage possibly empathize or connect\nwith another human being?","ja":"それしきの怒りも持てない人間が、\nどうして他人に共感し、心を通わせる\nことができるというのか？","zh-Hans":"连这点愤怒都没有的人，\n究竟怎么可能与他人共情，\n又怎么可能与他人沟通？","zh-Hant":"連這點憤怒都沒有的人，\n到底要怎麼對他人感同身受，\n怎麼跟別人溝通？"},
    {"x":26,"y":496,"width":411,"size":24,"en":"There’s something seriously lacking in their\nmakeup. They’re practically robots,\nincapable of feeling a thing.","ja":"彼らは人格に重大な欠落を抱えた存在だ。\n事実上、感情のないロボットも同然だ。","zh-Hans":"这些人的人格存在严重缺陷。\n他们实际上跟没有感情的机器人\n没什么两样。","zh-Hant":"這些人的人格有嚴重缺陷。\n他們其實跟沒有感情的機器人\n沒什麼兩樣。"},
    {"x":465,"y":499,"width":391,"size":25,"en":"Animals! A menace to society!\nCriminals in the making!","ja":"獣め！人間社会の害悪！\n潜在的犯罪者ども！","zh-Hans":"畜生！人类社会的祸害！\n一群潜在的罪犯！","zh-Hant":"畜生！人類社會的禍害！\n一群潛在的罪犯！"},
    {"x":655,"y":672,"width":76,"size":25,"align":"middle","weight":700,"en":"BANG!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
    {"x":672,"y":710,"width":76,"size":25,"align":"middle","weight":700,"en":"BANG!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
    {"x":689,"y":748,"width":76,"size":25,"align":"middle","weight":700,"en":"BANG!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"}
  ]},
  "0198": {height:900,mask:"masks/0198.png",
    original:"정신적으로 강한 사람들의 67,549가지 특징 1.우울감을 분노로 치환시킬 줄 안다 우울과 분노는 동전의 양면. 정신적으로 강한 사람은 자기 자신을 매우 잘 파악하고 있어, 자신의 우울이 각종 문학작품들에서 표현되는 그런 고요하고 아름다운 감정이 아니라 단순히 억눌려 뒤틀린 분노에 불과한 하찮은 분비물이라는 것을 알고 있습니다. 두근두근두근두근",
    lines:[
    {"x":28,"y":191,"width":406,"size":34,"weight":700,"en":"67,549 Traits of the","ja":"メンタルが強い人の","zh-Hans":"内心强大的人有","zh-Hant":"內心強大的人有"},
    {"x":28,"y":234,"width":295,"size":34,"weight":700,"en":"Mentally Strong","ja":"67,549の特徴","zh-Hans":"67,549个特征","zh-Hant":"67,549 個特徵"},
    {"x":465,"y":181,"width":410,"size":24,"en":"1. They can turn depression into rage.","ja":"1. 憂うつを怒りに変えられる","zh-Hans":"1. 懂得把抑郁转化为愤怒","zh-Hant":"1. 懂得把憂鬱轉化為憤怒"},
    {"x":26,"y":493,"width":411,"size":24,"en":"Depression and rage are two sides of the\nsame coin. Mentally strong people know\nthemselves very well. They know their\ndepression is nothing like the serene,\nbeautiful emotion depicted in literature.\nIt’s a measly little secretion, nothing\nmore than rage twisted out of shape\nby repression.","ja":"憂うつと怒りは表裏一体。メンタルが\n強い人は自分のことをよくわかっている\nので、自分の憂うつが数々の文学作品に\n描かれるような静かで美しい感情など\nではなく、ただ抑えつけられて歪んだ\n怒りにすぎない、取るに足らない分泌物\nだと知っています。","zh-Hans":"抑郁与愤怒是一枚硬币的两面。\n内心强大的人非常了解自己，\n知道自己的抑郁并非各种文学作品里\n描绘的那种宁静而优美的情感，\n而是一点微不足道的分泌物，\n说到底，不过是被压抑得扭曲了的\n愤怒罢了。","zh-Hant":"憂鬱與憤怒是一體兩面。\n內心強大的人非常了解自己，\n知道自己的憂鬱並非各種文學作品裡\n描寫的那種寧靜而優美的情感，\n而是一點微不足道的分泌物，\n說到底，不過是被壓抑得扭曲了的\n憤怒罷了。"},
    {"x":671,"y":501,"width":417,"size":43,"align":"middle","weight":700,"en":"THUMP THUMP THUMP THUMP","ja":"ドキドキドキドキ","zh-Hans":"怦咚怦咚怦咚怦咚","zh-Hant":"怦咚怦咚怦咚怦咚"}
  ]},
  "0199": {height:900,mask:"masks/0199.png",
    original:"과거는 늪이고 미래는 낭떠러지라 까딱이기만 하기 하지만 각자가 자살키트를 소유하게 된다면, 최악이래봐야 쭉 잠을 자는 것뿐이라면 그래서 미래에 대한 두려움 없어진다면 얼마나 많은 것들이 가능할지 과거에서 얼마나 멀리 도망갈 수 있을지 생각해보세요",
    lines:[
    {"x":26,"y":177,"width":411,"size":22,"en":"The past is a swamp, the future a sheer drop.\nAll you can do is rock in place.","ja":"過去は沼、未来は断崖絶壁。\nその場でちょっと揺れるだけ。","zh-Hans":"过去是泥潭，未来是悬崖，\n只能在原地晃一晃。","zh-Hant":"過去是泥沼，未來是懸崖，\n只能在原地晃一晃。"},
    {"x":465,"y":177,"width":410,"size":22,"en":"But if we each had a suicide kit,\nif the worst that could happen was sleeping\nand never waking up,","ja":"でも、一人ひとりが自殺キットを持っていて、\n最悪でもずっと眠っているだけだとしたら、","zh-Hans":"可要是每个人都有一套自杀工具，\n要是最坏的结果也不过是一直睡下去，","zh-Hant":"可是如果每個人都有一套自殺工具，\n如果最壞的結果也不過是一直睡下去，"},
    {"x":26,"y":487,"width":411,"size":22,"en":"if that took away our fear of the future,\njust think how much would be possible.","ja":"それで未来への恐怖がなくなったら、\nどれだけのことができるようになるか。","zh-Hans":"这样一来，要是对未来的恐惧消失了，\n会有多少事变得可能，","zh-Hant":"這樣一來，如果對未來的恐懼消失了，\n會有多少事變得可能，"},
    {"x":465,"y":487,"width":410,"size":22,"en":"Think how far we could run from the past.","ja":"過去からどれだけ遠くまで逃げられるか、\n考えてみてください。","zh-Hans":"又能逃到离过去多远的地方，\n请想一想。","zh-Hant":"又能逃到離過去多遠的地方，\n請想一想。"}
  ]},
  "0428": {height:900,mask:"masks/0428.png",
    original:"자살이 자연스런 삶의 한 형태인 세상이 왔으면 좋겠다 하고 싶은 게 없어 왜 사는지 모르겠어. 그럼 죽어야겠지? 어 뭐 그렇지? 그런 경우에 가장 합리적인 선택이지 세상엔 열심히 살고 싶은 사람들만 남아서 자살이란 건 옛날 현인류가 갈라져 나오기 전에 존재했던 어떤 형질로만 기억되고 하하 호호 고대에서부터 대대로 전해지던 상처는 드디어 아물다",
    lines:[
    {"x":26,"y":170,"width":411,"size":22,"en":"I wish we lived in a world where suicide\nwas a natural way of life.","ja":"自殺が自然な生き方の一つであるような\n世の中になればいい。","zh-Hans":"希望有一天，自杀也能成为\n一种自然而然的生活方式。","zh-Hant":"希望有一天，自殺也能成為\n一種自然而然的生活方式。"},
    {"x":463,"y":165,"width":187,"size":20,"en":"There’s nothing I want to do.\nI don’t know why I’m alive.\nSo I should die, right?","ja":"やりたいこともないし\n何のために生きてるのか\nわかんない。じゃあ\n死ぬべきだよね？","zh-Hans":"我没什么想做的，\n也不知道为什么活着。\n那我该去死了吧？","zh-Hant":"我沒什麼想做的，\n也不知道為什麼活著。\n那我該去死了吧？"},
    {"x":695,"y":165,"width":184,"size":20,"en":"Uh, I guess?\nThat’d be the most rational\nchoice in your case.","ja":"ああ、まあ、そうかな？\nそういう場合はそれが\n一番合理的な選択だよ。","zh-Hans":"呃，算是吧？\n这种情况下，那是\n最合理的选择。","zh-Hant":"呃，算是吧？\n這種情況下，那是\n最合理的選擇。"},
    {"x":26,"y":478,"width":411,"size":21,"en":"Only people eager to live life to the fullest\nwould be left. Suicide would be remembered\nas a trait that existed long ago, before modern\nhumans branched off.","ja":"世の中には精いっぱい生きたい人だけが残り、\n自殺なんてものは、遠い昔、現生人類が\n枝分かれする前に存在したある形質として\n記憶されるだけになり、","zh-Hans":"世上只剩下想努力生活的人，\n人们记忆中的自杀，也不过是远古时代\n现代人类分化出来之前曾经存在过的\n某种性状。","zh-Hant":"世上只剩下想努力生活的人，\n人們記憶中的自殺，也不過是遠古時代\n現代人類分化出來之前曾經存在過的\n某種性狀。"},
    {"x":249,"y":645,"width":47,"size":19,"align":"middle","en":"Ha ha","ja":"ハハ","zh-Hans":"哈哈","zh-Hant":"哈哈"},
    {"x":294,"y":702,"width":55,"size":19,"align":"middle","en":"Ho ho","ja":"ホホ","zh-Hans":"呵呵","zh-Hant":"呵呵"},
    {"x":465,"y":479,"width":410,"size":22,"en":"And at last, a wound handed down through\nthe ages would heal.","ja":"太古の昔から代々受け継がれてきた傷は、\nついに癒える。","zh-Hans":"自远古以来代代相传的伤口，\n终于愈合了。","zh-Hant":"自遠古以來代代相傳的傷口，\n終於癒合了。"}
  ]},
  "0437": {height:1610.9589,mask:"masks/0437.png",
    original:"죽을 준비 죽을 준비. 죽을 준비란 도대체 뭘까요? 너 죽을 준비 됐니? 아뇨 탕탕 이 이 거짓말쟁이! 이렇게 잘 죽으면서!! 이제 알겠죠? 죽을 준비 같은 건 필요없다는걸 비록 삶엔 서툴지라도 죽음엔 모두가 프로. 조금 뒤쳐진다고 낙담 마 언젠간 너도 반드시 해낼 테니... 우린 모두가 타고난 죽음천재야",
    lines:[
    {"x":889,"y":44,"width":550,"size":45,"align":"end","en":"Ready to Die","ja":"死ぬ準備","zh-Hans":"准备好去死","zh-Hant":"準備好去死"},
    {"x":437,"y":89,"width":398,"size":26,"align":"end","en":"Ready to die.","ja":"死ぬ準備。","zh-Hans":"准备好去死。","zh-Hant":"準備好去死。"},
    {"x":878,"y":89,"width":410,"size":25,"align":"end","en":"What does it even mean to be ready to die?","ja":"死ぬ準備って一体何でしょう？","zh-Hans":"准备好去死，到底是什么意思？","zh-Hant":"準備好去死，到底是什麼意思？"},
    {"x":21,"y":403,"width":418,"size":26,"en":"Are you ready to die?","ja":"君、死ぬ準備はできた？","zh-Hans":"你准备好去死了吗？","zh-Hant":"你準備好去死了嗎？"},
    {"x":876,"y":406,"width":117,"size":27,"align":"end","en":"No.","ja":"いいえ","zh-Hans":"没有","zh-Hant":"還沒"},
    {"x":333,"y":848,"width":108,"size":35,"align":"middle","weight":700,"en":"BANG BANG","ja":"パンパン","zh-Hans":"砰砰","zh-Hant":"砰砰"},
    {"x":414,"y":812,"width":46,"size":39,"align":"middle","en":"Y—","ja":"こっ","zh-Hans":"你","zh-Hant":"你"},
    {"x":465,"y":720,"width":410,"size":28,"en":"You liar!\nLook how good you are at dying!!","ja":"この嘘つき！\nこんなに上手に死ねるくせに！！","zh-Hans":"你这个骗子！\n这不死得挺熟练的嘛！！","zh-Hant":"你這個騙子！\n這不是死得很熟練嗎！！"},
    {"x":20,"y":1028,"width":410,"size":25,"en":"See what I mean? There’s no need\nto get ready to die.","ja":"もうおわかりですね？死ぬ準備なんて\nいらないんです。","zh-Hans":"这下明白了吧？去死这件事，\n根本不用准备。","zh-Hant":"這下懂了吧？死這件事，\n根本不用準備。"},
    {"x":465,"y":1028,"width":410,"size":25,"en":"We may be amateurs at living,\nbut we’re all pros at dying.","ja":"生きるのは下手でも、\n死ぬことにかけてはみんなプロ。","zh-Hans":"活着，或许我们还不在行。\n可要说死，人人都是专业的。","zh-Hant":"也許我們不太會活，\n但說到死，人人都是專家。"},
    {"x":20,"y":1336,"width":414,"size":25,"en":"Don’t let it get you down if you’re a little behind.\nYou’ll get there someday, too. I promise...","ja":"少し出遅れたくらいで落ち込むなよ。\nいつか君にも必ずできるから…","zh-Hans":"落后一点别灰心，\n总有一天你也一定能做到……","zh-Hant":"落後一點別灰心，\n總有一天你也一定辦得到……"},
    {"x":464,"y":1335,"width":410,"size":24,"en":"We’re all born geniuses at dying.","ja":"僕らはみんな、生まれつき死ぬ天才だ。","zh-Hans":"我们都是天生的死亡天才。","zh-Hant":"我們都是天生的死亡天才。"}
  ]},
  "0441": {height:900,mask:"masks/0441.png",
    original:"내가 맞서고 있는 세계가 내 가장 깊은 내면과 아무 관계도 없다는 사실을 깨달으면 모든 고통이 사라질 것이다. 하지만 정작 난 굶으면 죽는 등 세계와 관계가 존나 있다 결국 선은 세계가 아니라 나와 나의 내면 사이에 그어지고 세계 나 내면 깊은 내면과 나는 아무 관계도 없다 내면이 고통 탈출하든 말든 나는 그냥 죽을 때까지 고통과 하나다 라는 결론이 나옵니다",
    lines:[
    {"x":26,"y":190,"width":411,"size":23,"en":"Once I realize that the world I’m up against\nhas nothing to do with my innermost self,\nall suffering will cease.","ja":"私が対峙している世界は私の最も深い内面と\n何の関係もない。その事実に気づけば、\nあらゆる苦しみが消えるだろう。","zh-Hans":"一旦我意识到，我所面对的世界\n和我内心最深处毫无关系，\n一切痛苦就都会消失。","zh-Hant":"一旦我領悟到，我所面對的世界\n和我內心最深處毫無關係，\n一切痛苦就都會消失。"},
    {"x":465,"y":189,"width":410,"size":23,"en":"But me? I’m pretty fucking tied to the world.\nFor instance, if I don’t eat, I die.","ja":"でも実際の俺は、食わなきゃ死ぬとか、\n世界とクソほど関係がある。","zh-Hans":"可我跟世界的关系他妈的大了去了，\n比如不吃饭就会死。","zh-Hant":"可是我跟世界的關係他媽的可大了，\n比如不吃飯就會死。"},
    {"x":26,"y":500,"width":411,"size":22,"en":"So the line cuts me off from my inner self\ninstead of the world.","ja":"結局、線が引かれるのは世界との間じゃなく\n俺と俺の内面の間で、","zh-Hans":"结果那条线没把我和世界隔开，\n倒把我和内心隔开了。","zh-Hant":"結果那條線沒把我跟世界隔開，\n倒把我跟內心隔開了。"},
    {"x":88,"y":677,"width":128,"size":38,"align":"middle","en":"World","ja":"世界","zh-Hans":"世界","zh-Hant":"世界"},
    {"x":237,"y":676,"width":74,"size":42,"align":"middle","en":"Me","ja":"俺","zh-Hans":"我","zh-Hant":"我"},
    {"x":389,"y":656,"width":93,"size":29,"align":"middle","en":"Inner\nself","ja":"内面","zh-Hans":"内心","zh-Hant":"內心"},
    {"x":465,"y":498,"width":410,"size":21,"en":"I conclude that my innermost self and I have\nnothing to do with each other. Whether it escapes\nsuffering or not, I’ll just be one with suffering\nuntil the day I die.","ja":"俺と俺の深い内面は何の関係もない。\n内面が苦しみから逃れようが逃れまいが、\n俺はただ死ぬまで苦しみと一体だ、\nという結論になります。","zh-Hans":"由此得出结论，我和我的内心深处毫无关系。\n不管内心能不能摆脱痛苦，反正我到死\n都跟痛苦浑然一体。","zh-Hant":"由此得出結論，我跟我的內心深處毫無關係。\n不管內心能不能擺脫痛苦，反正我到死\n都跟痛苦渾然一體。"}
  ]},
  "0639": {height:900,mask:"masks/0639.png",
    original:"세상에 다른 작업에서 말하는 솔직함이 심해봐야 총상이나 자상에서 흘러나오는 피라면 그건 적어도 할복해서 끄집어낸 내장, 혹은 엽총에 뚫려 욕실 사방으로 튄 뇌조각들을 보는 것 같은 끔찍함이었습니다 하지만 그건 그것들처럼 곧 죽어 차갑게 식을 것들이 아니고 지금도 앞으로도 생생히 살아 숨쉴, 진짜 인간의 내면이 퓨피ㅏ픂퍞",
    lines:[
    {"x":26,"y":184,"width":411,"size":23,"en":"My God.","ja":"なんてことだ。","zh-Hans":"天哪。","zh-Hant":"天啊。"},
    {"x":465,"y":181,"width":410,"size":21,"en":"If what passes for honesty in other works is,\nat its most extreme, the blood that seeps from\na gunshot or a stab wound,","ja":"ほかの作品でいう正直さが、せいぜい\n銃創や刺し傷から流れ出る血だとすれば、","zh-Hans":"如果说其他作品里所谓的坦诚，\n再怎么惊人也不过是从枪伤或刀伤里\n淌出来的血，","zh-Hant":"如果說其他作品裡所謂的坦率，\n再怎麼驚人也不過是從槍傷或刀傷裡\n流出來的血，"},
    {"x":26,"y":491,"width":411,"size":21,"en":"this was at least as horrifying as seeing guts\npulled out of a slit belly, or bits of brain\nsplattered all over a bathroom by a shotgun.","ja":"あれは少なくとも、腹を切って引きずり出した\n内臓や、猟銃で撃ち抜かれて浴室中に飛び散った\n脳のかけらを見るようなおぞましさでした。","zh-Hans":"那它至少也像亲眼看见剖腹后掏出来的内脏，\n或是被猎枪打穿后溅得浴室里到处都是的\n脑组织碎片一样可怕。","zh-Hant":"那它至少也像親眼看到剖腹後掏出來的內臟，\n或是被獵槍打穿後濺得浴室裡到處都是的\n腦組織碎片一樣可怕。"},
    {"x":465,"y":491,"width":410,"size":21,"en":"But unlike those things, it wouldn’t soon die\nand go cold. A real human being’s inner life,\nalive and breathing now and for years to come—","ja":"でもあれは、そんなふうにすぐに死んで冷たく\nなるものではなく、今もこれからも生き生きと\n息づく、本物の人間の内面が","zh-Hans":"可它不会像那些东西一样很快死去、冷掉。\n一个真正的人的内心，此刻依然鲜活地呼吸着，\n往后也一直会——","zh-Hant":"可是它不會像那些東西一樣很快死去、冷掉。\n一個真正的人的內心，此刻依然鮮活地呼吸著，\n往後也一直會——"},
    {"x":467,"y":752,"width":166,"size":23,"en":"Pff pi ah pffpyap","ja":"ピュピァ プュッピャッ","zh-Hans":"噗皮啊噗啪","zh-Hant":"噗皮啊噗啪"}
  ]},
  "1090": {height:900,mask:"masks/1090.png",
    original:"한때 서커스단의 우리에 갇혀 구경거리가 됐을 만큼 기괴한 겉모습을 하고 있지만 보통 사람 같은 지성과 감성을 지녀서 많은 관심과 애정을 받았던 존 메릭이 내가 사랑 받는 걸 알기에 내 인생은 완전해요 어느 날 밤 갑자기 보통 사람처럼 똑바로 누워서 잠을 자다가 질식해서 죽는 것은 혹시 자기가 보통 사람이 됐다는 착각 때문은 아니었을까 거울",
    lines:[
    {"x":26,"y":169,"width":411,"size":21,"en":"John Merrick looked so grotesque that a circus\nonce put him on display in a cage.","ja":"ジョン・メリックは、かつてサーカスの檻に\n入れられ見世物にされたほど異様な姿だったが、","zh-Hans":"约翰·梅里克长相怪异，一度被马戏团\n关在笼子里供人围观，","zh-Hant":"約翰・梅里克長相怪異，一度被馬戲團\n關在籠子裡供人圍觀，"},
    {"x":465,"y":167,"width":410,"size":21,"en":"Yet his ordinary human intellect and feelings\nwon him much attention and affection.","ja":"普通の人と同じ知性と感性を持つことから、\n多くの人の関心と愛情を集めた。","zh-Hans":"却因为有着和普通人一样的才智和情感，\n赢得了许多人的关注和喜爱。","zh-Hant":"卻因為有著和普通人一樣的才智和情感，\n贏得了許多人的關注與喜愛。"},
    {"x":675,"y":401,"width":268,"size":20,"align":"middle","en":"I know I’m loved.\nMy life is complete.","ja":"愛されているとわかるから\n私の人生は完璧です","zh-Hans":"知道有人爱我，\n我的人生就圆满了。","zh-Hant":"知道有人愛我，\n我的人生就圓滿了。"},
    {"x":26,"y":481,"width":411,"size":21,"en":"Then one night, out of the blue, he went to sleep\nflat on his back like an ordinary person\nand suffocated.","ja":"そんな彼がある晩、突然、普通の人のように\n仰向けに寝て窒息死したのは、","zh-Hans":"有一天晚上，他突然像普通人一样\n平躺着睡觉，结果窒息而死。","zh-Hant":"有一天晚上，他突然像普通人一樣\n平躺著睡覺，結果窒息而死。"},
    {"x":465,"y":481,"width":410,"size":21,"en":"Could it be he’d gotten the wrong idea\nthat he’d become ordinary?","ja":"ひょっとして、自分も普通の人になれたと\n勘違いしたからじゃないか。","zh-Hans":"会不会是因为他误以为自己\n也变成了普通人？","zh-Hant":"會不會是因為他誤以為自己\n也變成了普通人？"},
    {"x":635,"y":694,"width":73,"size":17,"align":"middle","weight":700,"angle":104,"en":"MIRROR","ja":"鏡","zh-Hans":"镜子","zh-Hant":"鏡子"}
  ]},
  "1092": {height:900,mask:"masks/1092.png",
    original:"노후대비하면 내 삶은 쪼그라들 것이다 흑흑 절대 안돼ㅠㅠ (내가 정함) 그냥 있는 거 다 쓰면서 '아, 그럼 내 노후는 지금보다도 처참하겠구나'를 매일 되뇔 수밖에 내가 자초한 미래 카르페 디엠.. 월급을.. 다 써라 \"Carpe Diem! 순간을 붙들어라. 인생이란, 살아있는 연극이며,",
    transcript:{"en":"If I save for retirement, my life will shrink. *sob* No, I can’t ㅠㅠ (I’ve decided.) So I have to spend it all and remind myself daily, “Ah. That means I’ll be even more miserable in my old age.” The future I brought on myself Carpe diem.. Blow.. your whole paycheck. \"Carpe Diem! Seize the day. Life is a living play,","ja":"老後に備えたら、今の生活がしぼんでしまう。 ううっ 絶対 イヤだよぉ （自分で決めた） だから、あるだけ使って「ああ、これじゃ 老後は今よりもっと悲惨だな」と毎日 唱えるしかない。 自分で招いた未来 カルペ・ディエム‥ 給料を‥使い切れ \"Carpe Diem! この瞬間をつかめ。 人生とは、 生きた芝居であり、","zh-Hans":"要是为养老存钱，我的生活就会缩水。 呜呜 绝对 不行呜呜 （我说了算） 只好有多少花多少，每天念叨着： 「啊，那我老了岂不是比现在还惨。」 我自找的未来 及时行乐…… 把工资……花光吧 \"Carpe Diem! 抓住这一刻。 人生， 是一出活生生的戏，","zh-Hant":"要是為了養老存錢，我的生活就會縮水。 嗚嗚 絕對 不行嗚嗚 （我說了算） 只好有多少花多少，每天唸著： 「啊，那我老了豈不是比現在還慘。」 我自找的未來 及時行樂…… 把薪水……花光吧 \"Carpe Diem! 把握這一刻。 人生， 是一齣活生生的戲，"},
    lines:[
    {"x":28,"y":174,"width":410,"size":23,"en":"If I save for retirement, my life will shrink.","ja":"老後に備えたら、今の生活がしぼんでしまう。","zh-Hans":"要是为养老存钱，我的生活就会缩水。","zh-Hant":"要是為了養老存錢，我的生活就會縮水。"},
    {"x":322,"y":281,"width":114,"size":21,"en":"*sob* No,\nI can’t ㅠㅠ","ja":"ううっ 絶対\nイヤだよぉ","zh-Hans":"呜呜 绝对\n不行呜呜","zh-Hant":"嗚嗚 絕對\n不行嗚嗚"},
    {"x":436,"y":425,"width":242,"size":21,"align":"end","en":"(I’ve decided.)","ja":"（自分で決めた）","zh-Hans":"（我说了算）","zh-Hant":"（我說了算）"},
    {"x":469,"y":170,"width":404,"size":20,"en":"So I have to spend it all and remind myself daily,\n“Ah. That means I’ll be even more miserable\nin my old age.”","ja":"だから、あるだけ使って「ああ、これじゃ\n老後は今よりもっと悲惨だな」と毎日\n唱えるしかない。","zh-Hans":"只好有多少花多少，每天念叨着：\n「啊，那我老了岂不是比现在还惨。」","zh-Hant":"只好有多少花多少，每天唸著：\n「啊，那我老了豈不是比現在還慘。」"},
    {"x":26,"y":488,"width":411,"size":23,"en":"The future I brought on myself","ja":"自分で招いた未来","zh-Hans":"我自找的未来","zh-Hant":"我自找的未來"},
    {"x":689,"y":490,"width":184,"size":21,"en":"Carpe diem.. Blow..\nyour whole paycheck.","ja":"カルペ・ディエム‥\n給料を‥使い切れ","zh-Hans":"及时行乐……\n把工资……花光吧","zh-Hant":"及時行樂……\n把薪水……花光吧"},
    {"x":560,"y":616,"width":190,"size":23,"angle":-6,"en":"Seize the day.","ja":"この瞬間をつかめ。","zh-Hans":"抓住这一刻。","zh-Hant":"把握這一刻。"},
    {"x":569,"y":712,"width":212,"size":21,"angle":-6,"en":"Life is\na living play,","ja":"人生とは、\n生きた芝居であり、","zh-Hans":"人生，\n是一出活生生的戏，","zh-Hant":"人生，\n是一齣活生生的戲，"}
  ]},
  "1259": {height:900,mask:"masks/1259.png",
    original:"공중의 새를 보아라 새는 씨를 뿌리거나 거두지도 않고 곳간에 모아들이지도 않는다 비둘기 먹이주기 금지 비둘기가 스스로 먹이를 찾아 생태계의 당당한 일원이 될 수 있도록 도와주세요 비둘기에게 먹이를 주지 마세요 용산구청 공원녹지과 그러나 하늘에 계시는 너희 아버지께서 새를 기르신다 비둘기 사냥하는 쥐 포착 너희는 새보다 더 귀하지 않느냐?",
    transcript:{"en":"Look at the birds of the air. They neither sow nor reap, nor do they gather into barns. NO FEEDING PIGEONS Help pigeons find their own food and take their rightful place in the ecosystem. Please don’t feed the pigeons Yongsan District Office, Parks and Green Spaces Division Yet your heavenly Father feeds them. Rat caught on camera hunting a pigeon Aren’t you worth more than the birds?","ja":"空の鳥を見なさい。 種も蒔かず、刈り入れもせず、 倉に納めることもしない。 ハトの餌やり禁止 ハトが自分で餌を探し、生態系の 立派な一員になれるよう ご協力ください。 ハトに餌を与えないでください 龍山区庁 公園緑地課 それでも、天の父は鳥たちを 養ってくださる。 ハトを狩るネズミの姿を捉えた あなたがたは鳥よりも尊いではないか。","zh-Hans":"你们看那天上的飞鸟。 它们不撒种，也不收割， 也不把粮食收进仓里。 禁止投喂鸽子 请帮助鸽子自己觅食， 让它们堂堂正正地成为 生态系统的一员。 请勿给鸽子喂食 龙山区厅公园绿地科 可是你们的天父养活它们。 拍到老鼠捕猎鸽子的画面 你们不比飞鸟贵重得多吗？","zh-Hant":"你們看那天上的飛鳥。 牠們不撒種，也不收割， 也不把糧食收進倉裡。 禁止餵食鴿子 請幫助鴿子自己覓食， 讓牠們堂堂正正地成為 生態系的一員。 請勿餵食鴿子 龍山區廳公園綠地科 可是你們的天父養活牠們。 拍到老鼠獵捕鴿子的畫面 你們不比飛鳥貴重得多嗎？"},
    lines:[
    {"x":33,"y":185,"width":391,"size":25,"en":"Look at the birds of the air.","ja":"空の鳥を見なさい。","zh-Hans":"你们看那天上的飞鸟。","zh-Hant":"你們看那天上的飛鳥。"},
    {"x":465,"y":186,"width":410,"size":23,"en":"They neither sow nor reap,\nnor do they gather into barns.","ja":"種も蒔かず、刈り入れもせず、\n倉に納めることもしない。","zh-Hans":"它们不撒种，也不收割，\n也不把粮食收进仓里。","zh-Hant":"牠們不撒種，也不收割，\n也不把糧食收進倉裡。"},
    {"x":665,"y":297,"width":257,"size":24,"align":"middle","weight":700,"angle":3,"en":"NO FEEDING PIGEONS","ja":"ハトの餌やり禁止","zh-Hans":"禁止投喂鸽子","zh-Hant":"禁止餵食鴿子"},
    {"x":665,"y":325,"width":244,"size":17,"align":"middle","angle":5,"en":"Help pigeons find their own food\nand take their rightful place\nin the ecosystem.","ja":"ハトが自分で餌を探し、生態系の\n立派な一員になれるよう\nご協力ください。","zh-Hans":"请帮助鸽子自己觅食，\n让它们堂堂正正地成为\n生态系统的一员。","zh-Hant":"請幫助鴿子自己覓食，\n讓牠們堂堂正正地成為\n生態系的一員。"},
    {"x":662,"y":398,"width":213,"size":15,"align":"middle","angle":6,"fill":"#555","en":"Please don’t feed the pigeons","ja":"ハトに餌を与えないでください","zh-Hans":"请勿给鸽子喂食","zh-Hant":"請勿餵食鴿子"},
    {"x":32,"y":487,"width":406,"size":23,"en":"Yet your heavenly Father feeds them.","ja":"それでも、天の父は鳥たちを\n養ってくださる。","zh-Hans":"可是你们的天父养活它们。","zh-Hant":"可是你們的天父養活牠們。"},
    {"x":88,"y":741,"width":320,"size":18,"en":"Rat caught on camera hunting a pigeon","ja":"ハトを狩るネズミの姿を捉えた","zh-Hans":"拍到老鼠捕猎鸽子的画面","zh-Hant":"拍到老鼠獵捕鴿子的畫面"},
    {"x":465,"y":487,"width":410,"size":23,"en":"Aren’t you worth more than the birds?","ja":"あなたがたは鳥よりも尊いではないか。","zh-Hans":"你们不比飞鸟贵重得多吗？","zh-Hant":"你們不比飛鳥貴重得多嗎？"}
  ]},
  "1283": {height:900,mask:"masks/1283.png",
    original:"낮은 출산율의 해결법 이놈~! 썩 태어나서 함께 존재의 멍에를 거들지 못할까! 출산율이요? 설마 지금 산 사람들을 위해 아기들이 태어나야 한다는 뭐 그런 좆빨은 개씹쓰레기 사상에 세뇌돼서 지배계급에게 정신조종을 당하고 있는 거 아니죠? 그래서 저희가 당신을 정의의 이름으로 죽여버려야 되는 거 아니죠? 자 해결됐습니다 썩~! 물러가라 지배계급 귀신아!",
    lines:[
    {"x":34,"y":197,"width":402,"size":35,"weight":700,"en":"How to Fix the Low Birth Rate","ja":"低出生率の解決法","zh-Hans":"如何解决低生育率问题","zh-Hant":"如何解決低生育率問題"},
    {"x":437,"y":225,"width":258,"size":19,"align":"end","en":"You little brat! Get born this minute\nand help us shoulder the burden\nof existence!","ja":"こらっ！さっさと生まれて\n存在のくびきを一緒に\n背負わんか！","zh-Hans":"小兔崽子！还不赶快出生，\n跟我们一起分担\n存在的重负！","zh-Hant":"小兔崽子！還不快出生，\n跟我們一起分擔\n存在的重擔！"},
    {"x":465,"y":185,"width":401,"size":22,"en":"The birth rate? You haven’t been brainwashed\nby that absolute fucking dogshit about how\nbabies owe it to the living to be born,\nand put under the mind control of the\nruling class, have you?","ja":"出生率ですか？まさか、今生きてる人のために\n赤ん坊は生まれてくるべきだとかいう\nクソったれのド畜生みたいなゴミ思想に\n洗脳されて、支配階級に精神を操られてる\nわけじゃないですよね？","zh-Hans":"生育率？您该不会是被那套「婴儿就该为了\n现在活着的人而出生」之类的狗屁不通的\n他妈的垃圾思想洗了脑，正受统治阶级的\n精神控制吧？","zh-Hant":"生育率？您該不會是被那套「嬰兒就該為了\n現在活著的人而出生」之類的狗屁不通的\n他媽的垃圾思想洗了腦，正受統治階級的\n精神控制吧？"},
    {"x":34,"y":488,"width":401,"size":23,"en":"So we won’t have to kill you in the name\nof justice, will we?","ja":"それで我々が正義の名のもとにあなたを\nぶっ殺さなきゃいけないってこと、ないですよね？","zh-Hans":"所以我们应该不用以正义的名义\n把您给宰了吧？","zh-Hant":"所以我們應該不用以正義之名\n把您給宰了吧？"},
    {"x":465,"y":490,"width":410,"size":24,"en":"There. Problem solved.","ja":"はい、解決しました。","zh-Hans":"好了，问题解决了。","zh-Hant":"好了，問題解決了。"},
    {"x":866,"y":739,"width":391,"size":21,"align":"end","en":"Begone, you demon of the ruling class!","ja":"去れい！支配階級の悪霊め！","zh-Hans":"速速退散！统治阶级的恶鬼！","zh-Hant":"速速退散！統治階級的惡鬼！"}
  ]},
  "1310": {height:900,mask:"masks/1310.png",
    original:"계급구조에서 파생됐던 상징폭력은 어느덧 하나의 스포츠로 발전 Fight VS 상징파이터 대중들의 유흥거리로 자리매김한다 (Social Networking Service) 상호 SNS 계정 교환 FIGHT!! SNS 게시물을 통해 드러나는 상대방의 경제자본, 문화자본, 사회자본을 스캔하기 딩딩딩- 퍽 우오오오오!!!!!",
    transcript:{"en":"Born of class divisions, symbolic violence has since evolved into a sport Fight VS Symbolic Fighter and is now a pastime for the masses. (Social Networking Service) Exchange social media handles FIGHT!! Scan their posts for signs of economic, cultural and social capital. DING DING DING— THUD WOOOOO!!!!!","ja":"階級構造から生まれた象徴暴力は いつしか一つのスポーツへと発展し、 Fight VS 象徴ファイター 大衆の娯楽として定着する。 (Social Networking Service) 互いのSNSアカウントを交換 FIGHT!! 投稿から相手の 経済資本、文化資本、 社会関係資本を スキャンする カンカンカンー ドサッ ウオオオオ!!!!!","zh-Hans":"从阶级结构中衍生出的象征暴力， 不知不觉间发展成了一项运动， Fight VS 象征格斗家 成了大众喜闻乐见的消遣。 (Social Networking Service) 互换社交平台账号 FIGHT!! 扫描对方动态中的 经济资本、文化资本 和社会资本 叮叮叮— 扑通 噢噢噢噢噢!!!!!","zh-Hant":"從階級結構衍生出的象徵暴力， 不知不覺間發展成了一項運動， Fight VS 象徵格鬥家 成了大眾喜愛的消遣。 (Social Networking Service) 交換社群平台帳號 FIGHT!! 掃描對方貼文中的 經濟資本、文化資本 和社會資本 噹噹噹— 撲通 喔喔喔喔喔!!!!!"},
    lines:[
    {"x":32,"y":191,"width":406,"size":22,"en":"Born of class divisions, symbolic violence\nhas since evolved into a sport","ja":"階級構造から生まれた象徴暴力は\nいつしか一つのスポーツへと発展し、","zh-Hans":"从阶级结构中衍生出的象征暴力，\n不知不觉间发展成了一项运动，","zh-Hant":"從階級結構衍生出的象徵暴力，\n不知不覺間發展成了一項運動，"},
    {"x":248,"y":355,"width":176,"size":23,"align":"middle","weight":700,"en":"Symbolic Fighter","ja":"象徴ファイター","zh-Hans":"象征格斗家","zh-Hant":"象徵格鬥家"},
    {"x":465,"y":192,"width":410,"size":23,"en":"and is now a pastime for the masses.","ja":"大衆の娯楽として定着する。","zh-Hans":"成了大众喜闻乐见的消遣。","zh-Hant":"成了大眾喜愛的消遣。"},
    {"x":677,"y":248,"width":292,"size":21,"align":"middle","en":"Exchange social media handles","ja":"互いのSNSアカウントを交換","zh-Hans":"互换社交平台账号","zh-Hant":"交換社群平台帳號"},
    {"x":254,"y":529,"width":124,"size":15,"align":"middle","en":"Scan their posts for\nsigns of economic,\ncultural and\nsocial capital.","ja":"投稿から相手の\n経済資本、文化資本、\n社会関係資本を\nスキャンする","zh-Hans":"扫描对方动态中的\n经济资本、文化资本\n和社会资本","zh-Hant":"掃描對方貼文中的\n經濟資本、文化資本\n和社會資本"},
    {"x":826,"y":507,"width":87,"size":17,"align":"middle","weight":700,"angle":19,"en":"DING DING DING—","ja":"カンカンカンー","zh-Hans":"叮叮叮—","zh-Hant":"噹噹噹—"},
    {"x":589,"y":615,"width":46,"size":17,"align":"middle","weight":700,"angle":-16,"en":"THUD","ja":"ドサッ","zh-Hans":"扑通","zh-Hant":"撲通"},
    {"x":695,"y":740,"width":343,"size":51,"align":"middle","weight":700,"fill":"#414141","opacity":0.88,"en":"WOOOOO!!!!!","ja":"ウオオオオ!!!!!","zh-Hans":"噢噢噢噢噢!!!!!","zh-Hant":"喔喔喔喔喔!!!!!"}
  ]},
  "1336": {height:900,mask:"masks/1336.png",
    original:"자유민주주의 한 줄 요약 모든 책임은 피지배계급이 각자 진다 (지배계급은 잘못 없음) 責任 내가 선택한 길이다 責任 내가 선택한 길이다 責 존나 사 존나 써 나무 존나 베고 고기 존나 잡아 그물 존나 바다에 버려 화석연료 존나 태워 피지배계급의 무절제한 자유로 더 부자가 되어버린 지배계급 니들때매 환경 파괴됐잖아 責任 죄송합니다 활활",
    lines:[
    {"x":32,"y":185,"width":409,"size":25,"weight":700,"en":"Liberal democracy in one sentence","ja":"自由民主主義を一行で","zh-Hans":"一句话概括自由民主制","zh-Hant":"一句話概括自由民主制"},
    {"x":462,"y":184,"width":407,"size":23,"en":"The ruled each bear full responsibility.\n(The ruling class is blameless.)","ja":"すべての責任は被支配階級の各人が負う。\n（支配階級は悪くない）","zh-Hans":"一切责任由被统治阶级的每个人自行承担。\n（统治阶级没有错）","zh-Hant":"一切責任由被統治階級的每個人自行承擔。\n（統治階級沒有錯）"},
    {"x":535,"y":318,"width":119,"size":15,"align":"middle","weight":700,"en":"RESPONSIBILITY","ja":"責任","zh-Hans":"责任","zh-Hant":"責任"},
    {"x":613,"y":392,"width":62,"size":20,"align":"middle","en":"I chose\nthis\npath.","ja":"自分で\n選んだ\n道だ","zh-Hans":"是我\n自己选\n的路","zh-Hant":"是我\n自己選\n的路"},
    {"x":701,"y":318,"width":119,"size":15,"align":"middle","weight":700,"en":"RESPONSIBILITY","ja":"責任","zh-Hans":"责任","zh-Hant":"責任"},
    {"x":778,"y":392,"width":62,"size":20,"align":"middle","en":"I chose\nthis\npath.","ja":"自分で\n選んだ\n道だ","zh-Hans":"是我\n自己选\n的路","zh-Hant":"是我\n自己選\n的路"},
    {"x":182,"y":499,"width":103,"size":22,"align":"middle","weight":700,"en":"Buy like hell.\nSpend like hell.","ja":"買いまくれ\n使いまくれ","zh-Hans":"他妈的买爆\n他妈的花光","zh-Hant":"他媽的買爆\n他媽的花光"},
    {"x":235,"y":729,"width":402,"size":16,"align":"middle","en":"Cut down a shitload of trees. Catch a shitload of fish.\nDump a shitload of nets at sea. Burn a shitload of fossil fuels.","ja":"木をクソほど伐れ　魚をクソほど獲れ\n網をクソほど海に捨てろ　化石燃料をクソほど燃やせ","zh-Hans":"使劲他妈的砍树，使劲他妈的捕鱼，\n渔网他妈的全扔海里，化石燃料他妈的使劲烧。","zh-Hant":"他媽的狂砍樹，他媽的狂捕魚，\n他媽的狂往海裡丟漁網，他媽的狂燒化石燃料。"},
    {"x":462,"y":705,"width":239,"size":17,"en":"The ruling class, now even richer\nthanks to the unchecked freedom\nof the ruled","ja":"被支配階級の野放図な自由で\nさらに豊かになってしまった\n支配階級","zh-Hans":"被统治阶级毫无节制的自由\n让统治阶级变得更有钱了","zh-Hant":"被統治階級毫無節制的自由\n讓統治階級變得更有錢了"},
    {"x":574,"y":538,"width":211,"size":18,"weight":700,"angle":38,"en":"You lot wrecked the environment!","ja":"お前らのせいで環境が壊れたぞ","zh-Hans":"还不是你们把环境毁了！","zh-Hant":"還不都是你們害環境被破壞！"},
    {"x":807,"y":608,"width":100,"size":15,"align":"middle","weight":700,"en":"RESPONSIBILITY","ja":"責任","zh-Hans":"责任","zh-Hant":"責任"},
    {"x":735,"y":742,"width":96,"size":17,"en":"We’re sorry.","ja":"すみません","zh-Hans":"对不起","zh-Hant":"對不起"},
    {"x":834,"y":742,"width":38,"size":15,"weight":700,"en":"FWOOSH","ja":"メラメラ","zh-Hans":"呼呼","zh-Hant":"轟轟"}
  ]},
  "1359": {height:900,mask:"masks/1359.png",
    original:"외면이란 건, 알다시피 중력 같은 거야! 살짝 밀어주기만 하면 되거든 joker 비둘기에게 먹이를 주지마세요 장애인 탈시설예산 보장하라",
    transcript:{"en":"Turning a blind eye, you see, is like gravity! All it takes is a little push. joker Please don’t feed the pigeons FUND COMMUNITY LIVING FOR DISABLED PEOPLE","ja":"見て見ぬふりってのは、ほら、重力と同じさ！ ほんのちょっと背中を押せばいい。 joker ハトに エサを与え ないで 障害者の 脱施設に 予算を 保障せよ","zh-Hans":"你知道，视而不见就像重力！ 只要轻轻推一把就行。 joker 请勿 给鸽子 喂食 保障残障者 离开机构 回归社区的 预算","zh-Hant":"你知道，視而不見就像重力！ 只要輕輕推一把就行。 joker 請勿 餵食 鴿子 保障障礙者 離開機構 回歸社區的 預算"},
    lines:[
    {"x":36,"y":181,"width":402,"size":23,"en":"Turning a blind eye, you see, is like gravity!\nAll it takes is a little push.","ja":"見て見ぬふりってのは、ほら、重力と同じさ！\nほんのちょっと背中を押せばいい。","zh-Hans":"你知道，视而不见就像重力！\n只要轻轻推一把就行。","zh-Hant":"你知道，視而不見就像重力！\n只要輕輕推一把就行。"},
    {"x":586,"y":297,"width":108,"size":21,"align":"middle","weight":700,"en":"Please\ndon’t feed\nthe pigeons","ja":"ハトに\nエサを与え\nないで","zh-Hans":"请勿\n给鸽子\n喂食","zh-Hant":"請勿\n餵食\n鴿子"},
    {"x":349,"y":609,"width":92,"size":16,"align":"middle","weight":700,"angle":-16,"en":"FUND\nCOMMUNITY\nLIVING FOR\nDISABLED\nPEOPLE","ja":"障害者の\n脱施設に\n予算を\n保障せよ","zh-Hans":"保障残障者\n离开机构\n回归社区的\n预算","zh-Hant":"保障障礙者\n離開機構\n回歸社區的\n預算"}
  ]},
  "1395": {height:900,mask:"masks/1395.png",
    original:"비둘기랑 고양이는 굶는데 인간은 왜 먹어 인간도 굶어! 체제안정을 위한 여러 사회적 안전장치 중의 하나로 Why? 고양이밥X 어릴 적 배우는 평등 개념에서 졸업하고 자본계급을 내면화하는 과정에서 반발심리의 정당성을 박탈하는 동시에 계급고착화의 면역억제제로 작용하도록 이미 사실상 내면화되어있던 종계급의 해상도를 높입니다",
    transcript:{"en":"Pigeons and cats go hungry, so why do we eat? Humans can starve too! One of the many social safeguards that keep the system stable Why? Cat food × kicks in as we graduate from the notion of equality we learned as children and internalize the class structure of capitalism. It sharpens the image of the species hierarchy we’ve already all but internalized, robbing our resistance of legitimacy while suppressing our immune response to class entrenchment.","ja":"ハトも猫も飢えてるのになんで人間は食うんだ。 人間も飢えろ！ 体制の安定を保つための数ある 社会的安全装置の一つとして、 Why? 猫の餌 × 幼い頃に教わった平等の概念を卒業し、 資本による階級を内面化する過程で、 すでに事実上内面化していた種の階級の解像度を 上げます。反発することの正当性を奪うと同時に、 階級の固定化に対する免疫抑制剤として 作用させるためです。","zh-Hans":"鸽子和猫都饿着，凭什么人能吃？ 人也给我饿着！ 为了维持体制稳定，社会设有多重 保险机制。其中一种是， Why? 猫粮 × 当人们告别儿时学到的平等观念， 逐渐把资本划分的阶级内化时， 提高人们实际上早已内化的物种等级的分辨率， 使反抗心理失去正当性，同时让它充当 免疫抑制剂，抑制人们对阶级固化的 免疫反应。","zh-Hant":"鴿子跟貓都餓著，憑什麼人可以吃？ 人也給我餓著！ 為了維持體制穩定，社會設有多重 保險機制。其中一種是， Why? 貓食 × 當人們告別兒時學到的平等觀念， 逐漸把資本劃分的階級內化時， 提高人們實際上早已內化的物種階級的解析度， 使反抗心理失去正當性，同時讓它充當 免疫抑制劑，抑制人們對階級固化的 免疫反應。"},
    lines:[
    {"x":32,"y":183,"width":405,"size":22,"en":"Pigeons and cats go hungry, so why do we eat?\nHumans can starve too!","ja":"ハトも猫も飢えてるのになんで人間は食うんだ。\n人間も飢えろ！","zh-Hans":"鸽子和猫都饿着，凭什么人能吃？\n人也给我饿着！","zh-Hant":"鴿子跟貓都餓著，憑什麼人可以吃？\n人也給我餓著！"},
    {"x":465,"y":183,"width":410,"size":22,"en":"One of the many social safeguards\nthat keep the system stable","ja":"体制の安定を保つための数ある\n社会的安全装置の一つとして、","zh-Hans":"为了维持体制稳定，社会设有多重\n保险机制。其中一种是，","zh-Hant":"為了維持體制穩定，社會設有多重\n保險機制。其中一種是，"},
    {"x":615,"y":381,"width":88,"size":16,"align":"middle","en":"Cat food ×","ja":"猫の餌 ×","zh-Hans":"猫粮 ×","zh-Hant":"貓食 ×"},
    {"x":32,"y":485,"width":404,"size":20,"en":"kicks in as we graduate from the notion of\nequality we learned as children and internalize\nthe class structure of capitalism.","ja":"幼い頃に教わった平等の概念を卒業し、\n資本による階級を内面化する過程で、","zh-Hans":"当人们告别儿时学到的平等观念，\n逐渐把资本划分的阶级内化时，","zh-Hant":"當人們告別兒時學到的平等觀念，\n逐漸把資本劃分的階級內化時，"},
    {"x":464,"y":486,"width":402,"size":21,"en":"It sharpens the image of the species hierarchy\nwe’ve already all but internalized, robbing our\nresistance of legitimacy while suppressing our\nimmune response to class entrenchment.","ja":"すでに事実上内面化していた種の階級の解像度を\n上げます。反発することの正当性を奪うと同時に、\n階級の固定化に対する免疫抑制剤として\n作用させるためです。","zh-Hans":"提高人们实际上早已内化的物种等级的分辨率，\n使反抗心理失去正当性，同时让它充当\n免疫抑制剂，抑制人们对阶级固化的\n免疫反应。","zh-Hant":"提高人們實際上早已內化的物種階級的解析度，\n使反抗心理失去正當性，同時讓它充當\n免疫抑制劑，抑制人們對階級固化的\n免疫反應。"}
  ]},
  "1486": {height:900,mask:"masks/1486.png",
    original:"이 버튼을 누르면 당신은 이 세상에서 사라집니다. 누르시겠습니까? 헉헉 쾅! 개꿀~ 야호 남은 놈들 좆뱅이쳐라 팟- (지옥불에 구워지는, 버튼을 누른 사람들) 하루라도 더 사세요 어차피 다 죽어요 한국자살방지협회",
    lines:[
    {"x":35,"y":178,"width":404,"size":21,"en":"Press this button and you’ll vanish from this world.\nPress it?","ja":"このボタンを押すとこの世から消えます。\n押しますか？","zh-Hans":"按下这个按钮，您就会从这个世界消失。\n要按吗？","zh-Hant":"按下這個按鈕，您就會從這世上消失。\n要按嗎？"},
    {"x":436,"y":310,"width":66,"size":15,"align":"end","en":"Huff huff","ja":"ハァハァ","zh-Hans":"呼哧呼哧","zh-Hant":"呼哧呼哧"},
    {"x":548,"y":264,"width":128,"size":72,"align":"middle","weight":700,"angle":-19,"en":"BAM!","ja":"バン！","zh-Hans":"砰！","zh-Hant":"砰！"},
    {"x":829,"y":197,"width":81,"size":26,"align":"middle","weight":700,"en":"Sweet~","ja":"ラッキ〜","zh-Hans":"爽啊～","zh-Hant":"爽啦～"},
    {"x":130,"y":519,"width":105,"size":24,"align":"middle","en":"Woohoo!","ja":"やっほー","zh-Hans":"耶嘿","zh-Hant":"耶嘿"},
    {"x":361,"y":485,"width":145,"size":20,"align":"middle","en":"Have fun working\nyour asses off,\nfuckers!","ja":"残った奴らは\nクソほど苦労しろ","zh-Hans":"剩下的傻逼们\n慢慢受罪吧","zh-Hant":"剩下的蠢蛋們\n他媽的慢慢熬吧"},
    {"x":299,"y":630,"width":73,"size":23,"align":"middle","weight":700,"en":"Poof—","ja":"パッ","zh-Hans":"唰—","zh-Hant":"唰—"},
    {"x":666,"y":483,"width":405,"size":21,"align":"middle","en":"(Everyone who pressed the button, roasting in hell)","ja":"（地獄の業火で焼かれる、ボタンを押した人々）","zh-Hans":"（在地狱之火中被炙烤的，按了按钮的人们）","zh-Hant":"（在地獄之火中被炙烤的，按了按鈕的人們）"},
    {"x":801,"y":512,"width":112,"size":18,"align":"middle","en":"Live one more day.\nWe all die\nanyway.","ja":"一日でも長く\n生きましょう\nどうせ皆死にます","zh-Hans":"多活一天也好\n反正大家\n都得死","zh-Hant":"多活一天也好\n反正大家\n都得死"},
    {"x":748,"y":768,"width":148,"size":16,"en":"Korea Suicide\nPrevention Association","ja":"韓国自殺防止協会","zh-Hans":"韩国防止自杀协会","zh-Hant":"韓國自殺防治協會"}
  ]},
  "0714": {height:1294.375,mask:"masks/0714.png",
    original:"난 수시로 내 위치를 확인하며 거의 모든 시간을 썼고 남은 시간에야 버둥거렸다 오직 불안과 열등감만이 내 방향을 알려줬다 나는 무언가를 향한 적이 없다 늘 피해갔을 뿐 내가 가지고 있는 유일한 확신은 내가 부끄럽다는 것 난 주기적으로 모든 것을 허물고 질질 짜곤 했다 정신없이 종이조각들을 쌓다보면",
    lines:[
    {"x":27,"y":64,"width":250,"size":23,"en":"I spent almost all my time\nchecking where I stood,","ja":"何度も自分の位置を確かめ、\nほぼ全ての時間を費やし、","zh-Hans":"我几乎把所有时间都花在了\n一遍遍确认自己的位置上，","zh-Hant":"我幾乎把所有時間都花在了\n一再確認自己的位置上，"},
    {"x":27,"y":375,"width":409,"size":24,"en":"and only flailed around\nin the time I had left.","ja":"残った時間でやっともがいた。","zh-Hans":"只在剩下的时间里扑腾了几下。","zh-Hant":"只在剩下的時間裡掙扎了幾下。"},
    {"x":466,"y":375,"width":408,"size":24,"en":"Only anxiety and a sense of inferiority\never told me which way to go.","ja":"僕に方向を教えてくれたのは\n不安と劣等感だけだった。","zh-Hans":"只有不安和自卑感\n给我指过方向。","zh-Hant":"只有不安和自卑感\n替我指過方向。"},
    {"x":27,"y":686,"width":410,"size":23,"en":"I never ran toward anything.\nAlways away.","ja":"何かに向かったことは一度もない。\nいつも避けてきただけだ。","zh-Hans":"我从没奔向过什么。\n一直都只是在躲。","zh-Hant":"我從沒奔向過什麼。\n一直都只是在躲。"},
    {"x":466,"y":684,"width":400,"size":23,"en":"The only thing I’m sure of\nis that I’m ashamed of myself.","ja":"僕が唯一確信しているのは、\n自分が恥ずかしいということだ。","zh-Hans":"我唯一确信的，\n就是我为自己感到羞耻。","zh-Hant":"我唯一確信的，\n就是我為自己感到羞恥。"},
    {"x":27,"y":995,"width":409,"size":24,"en":"Every so often I’d tear it all down\nand bawl my eyes out.","ja":"僕は定期的に何もかもぶち壊しては\nめそめそ泣いていた。","zh-Hans":"每隔一阵子，我就会把一切都拆了，\n哭哭啼啼的。","zh-Hant":"每隔一陣子，我就會把一切都拆了，\n哭哭啼啼的。"},
    {"x":466,"y":994,"width":410,"size":24,"en":"As I frantically piled up scraps of paper,","ja":"夢中で紙切れを積み上げていると、","zh-Hans":"每次我埋头拼命往上摞纸片，","zh-Hant":"每次我埋頭拚命把紙片往上疊，"}
  ]},
  "0715": {height:1015.625,mask:"masks/0715.png",
    original:"어느 순간 스스로가 부끄러워 참을 수 없는 때가 꼭 왔다 그럴 때면 나는 결국 다 무너트렸다 어차피 쉽게 쌓인 것 금방 또 다시 쌓으면 되는거지만 그 잠깐 동안은 알고 있다 난 이때껏 아무것도 한 게 없다는 걸",
    lines:[
    {"x":27,"y":81,"width":409,"size":24,"en":"there always came a point when I was\nso ashamed of myself I couldn’t stand it.","ja":"必ずどこかで、自分が恥ずかしくて\nたまらなくなる瞬間が来た。","zh-Hans":"总有那么一刻，\n我会羞愧得受不了自己。","zh-Hant":"總有那麼一刻，\n我會羞愧得受不了自己。"},
    {"x":465,"y":81,"width":413,"size":23,"en":"And every time, I’d knock it all down.","ja":"そのたびに結局、全部崩した。","zh-Hans":"每次到头来，我都把它全推倒了。","zh-Hant":"每次到頭來，我都把它全推倒了。"},
    {"x":27,"y":391,"width":409,"size":24,"en":"It went up easy enough.\nI could pile it all back up in no time.","ja":"どうせ簡単に積めたものだ。\nまたすぐ積み直せばいいんだけど、","zh-Hans":"反正摞起来也不费劲，\n很快就能重新摞好，可是","zh-Hant":"反正疊起來也不費事，\n一下子就能再疊好，可是"},
    {"x":466,"y":391,"width":409,"size":25,"en":"But for that brief moment, I know.","ja":"そのほんの一瞬だけはわかっている。","zh-Hans":"就在那短短的一瞬间，我知道。","zh-Hant":"就在那短短的一瞬間，我知道。"},
    {"x":463,"y":700,"width":415,"size":24,"en":"All this time, I’ve done nothing.","ja":"僕は今まで何ひとつしてこなかったと。","zh-Hans":"我一直以来，什么都没做。","zh-Hant":"我一直以來，什麼都沒做。"}
  ]},
  "1398": {height:900.0,mask:"masks/1398.png",
    original:"내 지금껏 소비해온 콘텐츠들이 전부 먹고살 만한 사람들이 내려다본 풍경이다 보니까 평생 양눈의 초점도 안 맞는 채로 살아왔다는 생각이 들었다 예수님은 천국으로 돌아간 후에 그간의 경험을 적은 르포르타주로 천국퓰리처상을 받았지만 Pulitzer Prizes 원래 거기 살던 인간들이 예수님의 눈으로 이 세상을 봐버리면 어떻게 돌아버리는 것인지 역사가 말해주는 것처럼",
    transcript:{"en":"All the content I’d ever consumed showed the world as seen from above by people who could make ends meet. I felt like I’d gone my whole life with my two eyes out of sync. Jesus went back to Heaven and won Heaven’s Pulitzer Prize for his reporting on his time down here. But… Pulitzer Prizes …history shows us just how crazy it drives the people who actually live here when they start seeing the world through Jesus’ eyes.","ja":"今まで僕が消費してきたコンテンツは どれも、食うに困らない人たちが 上から見下ろした景色だったから、 僕は一生、両目の焦点も合わないまま 生きてきた気がした。 イエス様は天国に帰ってから、 地上での体験を綴ったルポで 天国ピュリツァー賞を取ったけど、 Pulitzer Prizes もともと地上に住んでいた人間が イエス様の目でこの世を見てしまうと どんなふうに狂うのか、 歴史が物語っているように。","zh-Hans":"我一直以来消费的内容， 全都是衣食无忧的人 从上往下看到的风景， 我忽然觉得，自己这辈子， 连两只眼睛都没对上过焦。 耶稣回到天堂后， 凭一篇记录这段经历的报道文学 拿了天堂普利策奖，可是… Pulitzer Prizes 原本就住在这里的人， 一旦透过耶稣的眼睛去看这个世界， 会怎么发疯， 历史早就告诉我们了。","zh-Hant":"我一直以來消費的內容， 全都是衣食無虞的人 從上往下看到的風景， 我忽然覺得，自己這輩子， 連兩隻眼睛都沒對過焦。 耶穌回到天堂後， 靠一篇記錄這段經歷的報導文學 拿了天堂普立茲獎，可是… Pulitzer Prizes 原本就住在這裡的人， 一旦透過耶穌的眼睛看這個世界， 會怎麼發瘋， 歷史早就告訴我們了。"},
    lines:[
    {"x":34,"y":183,"width":403,"size":21,"en":"All the content I’d ever consumed\nshowed the world as seen from above\nby people who could make ends meet.","ja":"今まで僕が消費してきたコンテンツは\nどれも、食うに困らない人たちが\n上から見下ろした景色だったから、","zh-Hans":"我一直以来消费的内容，\n全都是衣食无忧的人\n从上往下看到的风景，","zh-Hant":"我一直以來消費的內容，\n全都是衣食無虞的人\n從上往下看到的風景，"},
    {"x":465,"y":185,"width":402,"size":23,"en":"I felt like I’d gone my whole life\nwith my two eyes out of sync.","ja":"僕は一生、両目の焦点も合わないまま\n生きてきた気がした。","zh-Hans":"我忽然觉得，自己这辈子，\n连两只眼睛都没对上过焦。","zh-Hant":"我忽然覺得，自己這輩子，\n連兩隻眼睛都沒對過焦。"},
    {"x":34,"y":482,"width":405,"size":20,"en":"Jesus went back to Heaven and won\nHeaven’s Pulitzer Prize for his reporting\non his time down here. But…","ja":"イエス様は天国に帰ってから、\n地上での体験を綴ったルポで\n天国ピュリツァー賞を取ったけど、","zh-Hans":"耶稣回到天堂后，\n凭一篇记录这段经历的报道文学\n拿了天堂普利策奖，可是…","zh-Hant":"耶穌回到天堂後，\n靠一篇記錄這段經歷的報導文學\n拿了天堂普立茲獎，可是…"},
    {"x":464,"y":483,"width":403,"size":21,"en":"…history shows us just how crazy\nit drives the people who actually live here\nwhen they start seeing the world\nthrough Jesus’ eyes.","ja":"もともと地上に住んでいた人間が\nイエス様の目でこの世を見てしまうと\nどんなふうに狂うのか、\n歴史が物語っているように。","zh-Hans":"原本就住在这里的人，\n一旦透过耶稣的眼睛去看这个世界，\n会怎么发疯，\n历史早就告诉我们了。","zh-Hant":"原本就住在這裡的人，\n一旦透過耶穌的眼睛看這個世界，\n會怎麼發瘋，\n歷史早就告訴我們了。"}
  ]},
  "0001": {height:900.0,mask:"masks/0001.png",
    original:"악ㅋㄱㄱㄱㅋㅋㅋㅋㅋㅋㅋㄱ 죽어",
    lines:[
    {"x":29,"y":176,"width":400,"size":24,"en":"AHAHAHAHAHAHAHA","ja":"アハハハハハハハハ","zh-Hans":"啊哈哈哈哈哈哈哈哈","zh-Hant":"啊哈哈哈哈哈哈哈哈"},
    {"x":466,"y":176,"width":400,"size":25,"en":"Die.","ja":"死ね。","zh-Hans":"去死。","zh-Hant":"去死。"}
  ]},
  "0058": {height:900.0,mask:"masks/0058.png",
    original:"아시발시발씨발씨발씨발!!!!!!!! 내꺼 씨발개좆구려!!!!!!!! 악!!!!! 북북북 씨발 뒤져!뒤져!뒤져!뒤져!뒤져!!!! 쾅! 쾅! 쾅! 난 잘 모르지만 너 정도면 잘하는 거 같은데...ㅎ 잘 모르면 칭찬하지 마 씨발!!!!!",
    lines:[
    {"x":26,"y":166,"width":413,"size":25,"en":"Ah fuck fuck fuck fuck fuck!!!!!!!!","ja":"あークソクソクソクソクソ!!!!!!!!","zh-Hans":"啊操操操操操!!!!!!!!","zh-Hant":"啊幹幹幹幹幹!!!!!!!!"},
    {"x":26,"y":199,"width":310,"size":25,"en":"Mine’s absolute fucking shit!!!!!!!!","ja":"俺のクソダサすぎるだろ!!!!!!!!","zh-Hans":"我这破玩意儿他妈的烂透了!!!!!!!!","zh-Hant":"我這東西他媽的爛透了!!!!!!!!"},
    {"x":230,"y":236,"width":107,"size":36,"en":"AGH!!!!!","ja":"ああっ!!!!!","zh-Hans":"啊!!!!!","zh-Hant":"啊!!!!!","angle":-10,"weight":700},
    {"x":295,"y":273,"width":133,"size":21,"en":"SKR SKR SKR","ja":"ガリガリガリ","zh-Hans":"嚓嚓嚓","zh-Hant":"嚓嚓嚓","angle":-10,"weight":700},
    {"x":465,"y":167,"width":407,"size":26,"en":"Fuck! Die! Die! Die! Die! Die!!!!","ja":"クソ 死ね! 死ね! 死ね! 死ね! 死ね!!!!","zh-Hans":"操 去死! 去死! 去死! 去死! 去死!!!!","zh-Hant":"幹 去死! 去死! 去死! 去死! 去死!!!!"},
    {"x":701,"y":201,"width":180,"size":29,"en":"BAM! BAM! BAM!","ja":"ドン! ドン! ドン!","zh-Hans":"砰！砰！砰！","zh-Hant":"砰！砰！砰！","angle":15,"weight":700},
    {"x":27,"y":477,"width":408,"size":25,"en":"I don’t know much about it, but\nI think you’re pretty good… heh.","ja":"よくわかんないけど、お前くらいなら\n上手いほうだと思うよ…ふふ。","zh-Hans":"我也不太懂，不过我觉得你这样\n算挺厉害了吧……嘿嘿。","zh-Hant":"我也不太懂，不過我覺得你這樣\n算滿厲害的吧……嘿嘿。"},
    {"x":471,"y":479,"width":356,"size":29,"en":"If you don’t know, don’t fucking\ncompliment me!!!!!","ja":"わかんねえなら褒めんなよ、\nクソが!!!!!","zh-Hans":"不懂就别他妈的夸我，\n操!!!!!","zh-Hant":"不懂就別他媽的誇我，\n幹!!!!!"}
  ]},
  "0105": {height:1017.5342465753424,mask:"masks/0105.png",
    original:"내 꿈은 무대 위에서 죽는 것 마지막 순간까지 관객들 앞에서 음악을 하고 싶다 그게 뮤지션으로서의 내 사명... 아... 드디어... 끼이이이이이이이이이이이이이이이이 꺄앆!! 그날 밤 모두 악몽을 꾸었다",
    lines:[
    {"x":25,"y":76,"width":406,"size":25,"en":"My dream is to die onstage.","ja":"僕の夢はステージの上で死ぬこと。","zh-Hans":"我的梦想是死在舞台上。","zh-Hant":"我的夢想是死在舞臺上。"},
    {"x":466,"y":79,"width":407,"size":25,"en":"I want to play for an audience\nright up to my last breath.","ja":"最期の瞬間まで、観客の前で\n演奏していたい。","zh-Hans":"直到生命的最后一刻，\n我都想在观众面前演奏。","zh-Hant":"直到生命的最後一刻，\n我都想在觀眾面前演奏。"},
    {"x":25,"y":393,"width":409,"size":26,"en":"That’s my calling as a musician…","ja":"それがミュージシャンとしての僕の使命…","zh-Hans":"这就是我身为音乐人的使命……","zh-Hant":"這就是我身為音樂人的使命……"},
    {"x":469,"y":393,"width":266,"size":27,"en":"Ah… finally…","ja":"ああ…ついに…","zh-Hans":"啊……终于……","zh-Hant":"啊……終於……"},
    {"x":381,"y":695,"width":98,"size":22,"en":"EEEE\nEEEEE\nEEEEE\nEEE","ja":"キイイイ\nイイイイイ\nイイイイイ\nイイイ","zh-Hans":"咿咿咿咿\n咿咿咿咿咿\n咿咿咿咿咿\n咿咿咿","zh-Hant":"咿咿咿咿\n咿咿咿咿咿\n咿咿咿咿咿\n咿咿咿","align":"middle"},
    {"x":813,"y":750,"width":62,"size":59,"en":"AA\nGH\n!!","ja":"きゃ\nあっ\n!!","zh-Hans":"啊\n啊\n!!","zh-Hant":"啊\n啊\n!!","align":"middle","weight":700},
    {"x":881,"y":1002,"width":348,"size":25,"en":"That night, everyone had nightmares.","ja":"その夜、全員が悪夢を見た。","zh-Hans":"那天夜里，所有人都做了噩梦。","zh-Hant":"那天晚上，所有人都做了惡夢。","align":"end"}
  ]},
  "0392": {height:695.625,mask:"masks/0392.png",
    original:"내가 일하는 곳에는 다른 층에 가져가지 말라는 뜻으로 \"1층에 있고 싶어요\"라고 써있는 귀여운 핸드카가 있는데 나도 등에다 \"집에 있고 싶어요\"라고 써놓고 싶다 집에 있고 싶어요 >_< 그럼 막 자기도 모르게 나를 집에 데려다놓고 싶은 마음이 생기지 않을까 아니, 이 청년은 집에 있어야 되는데 누가 여기에 놔둔 거야? 당장 일당 주고 퇴근시켜! 근데 나는 삼층에서 일함 1층에 있고 싶어요",
    transcript:{"en":"At work there’s this cute hand truck. It says “I wanna stay on the first floor” so nobody takes it to another floor. I wanna write “I wanna stay home” on my back, too. I wanna stay home >_< Maybe then someone would feel this irresistible urge to take me home. Hey, this young man belongs at home! Who left him here? Pay him for the day and send him home right now! Thing is, I work on the third floor. I wanna stay on the first floor","ja":"職場にかわいい台車がある。 他の階に持っていかれないように 「１階にいたいです」って書いてある。 僕も背中に「家にいたいです」って 書いておきたい。 家に いたい です >_< そしたら、つい僕を家に戻して あげたくなるんじゃないかな。 おい、この青年は家にいなきゃ！ 誰だ、こんな所に置いたのは？ 今すぐ日当を渡して帰らせろ！ ちなみに僕の職場は３階。 １階にいたいです","zh-Hans":"上班的地方有辆很可爱的小推车， 为了不让人把它推到别的楼层去， 上面写着“我想待在一楼”。 我也想在背上写一句 “我想待在家里”。 我想 待在 家里 >_< 这样一来，会不会就有人 忍不住想把我送回家去呢？ 咦，这小伙子应该待在家里啊！ 谁把他放这儿的？ 马上把今天的工钱给他，让他下班！ 可我是在三楼上班的。 我想待在一楼","zh-Hant":"上班的地方有臺很可愛的手推車， 為了不讓人把它推去別的樓層， 上面寫著「我想待在一樓」。 我也想在背上寫一句 「我想待在家裡」。 我想 待在 家裡 >_< 這樣一來，會不會就有人 忍不住想把我送回家去呢？ 咦，這年輕人應該待在家裡啊！ 誰把他放在這裡的？ 快把今天的工錢給他，讓他下班！ 可是我在三樓上班。 我想待在一樓"},
    lines:[
    {"x":27,"y":70,"width":409,"size":23,"en":"At work there’s this cute hand truck.\nIt says “I wanna stay on the first floor”\nso nobody takes it to another floor.","ja":"職場にかわいい台車がある。\n他の階に持っていかれないように\n「１階にいたいです」って書いてある。","zh-Hans":"上班的地方有辆很可爱的小推车，\n为了不让人把它推到别的楼层去，\n上面写着“我想待在一楼”。","zh-Hant":"上班的地方有臺很可愛的手推車，\n為了不讓人把它推去別的樓層，\n上面寫著「我想待在一樓」。"},
    {"x":468,"y":71,"width":405,"size":24,"en":"I wanna write “I wanna stay home”\non my back, too.","ja":"僕も背中に「家にいたいです」って\n書いておきたい。","zh-Hans":"我也想在背上写一句\n“我想待在家里”。","zh-Hant":"我也想在背上寫一句\n「我想待在家裡」。"},
    {"x":670,"y":232,"width":85,"size":19,"en":"I wanna\nstay\nhome","ja":"家に\nいたい\nです","zh-Hans":"我想\n待在\n家里","zh-Hant":"我想\n待在\n家裡","align":"middle","angle":-6},
    {"x":27,"y":382,"width":408,"size":23,"en":"Maybe then someone would feel this\nirresistible urge to take me home.","ja":"そしたら、つい僕を家に戻して\nあげたくなるんじゃないかな。","zh-Hans":"这样一来，会不会就有人\n忍不住想把我送回家去呢？","zh-Hant":"這樣一來，會不會就有人\n忍不住想把我送回家去呢？"},
    {"x":79,"y":578,"width":358,"size":22,"en":"Hey, this young man belongs at home!\nWho left him here? Pay him for the day\nand send him home right now!","ja":"おい、この青年は家にいなきゃ！\n誰だ、こんな所に置いたのは？\n今すぐ日当を渡して帰らせろ！","zh-Hans":"咦，这小伙子应该待在家里啊！\n谁把他放这儿的？\n马上把今天的工钱给他，让他下班！","zh-Hant":"咦，這年輕人應該待在家裡啊！\n誰把他放在這裡的？\n快把今天的工錢給他，讓他下班！"},
    {"x":466,"y":384,"width":406,"size":25,"en":"Thing is, I work on the third floor.","ja":"ちなみに僕の職場は３階。","zh-Hans":"可我是在三楼上班的。","zh-Hant":"可是我在三樓上班。"},
    {"x":676,"y":481,"width":386,"size":31,"en":"I wanna stay on the first floor","ja":"１階にいたいです","zh-Hans":"我想待在一楼","zh-Hant":"我想待在一樓","align":"middle","angle":-2,"fill":"#515151"}
  ]},
  "1157": {height:900.0,mask:"masks/1157.png",
    original:"죄를 지은 최초의 인간들을 에덴동산에서 쫓아내며 당장 죽이지 않고 번식하게 하신 이유는 하나님은 아주아주 크신 분이시라 우리가 개미 한두 마리 밟아죽이는 걸로는 아무 느낌도 없는 것처럼 꼴랑 인간 둘의 고통으로는 성에 차질 않기 때문이죠. 그리고 아직도요 하나님의 스케일이란 바로 이런 것입니다 빡치게 한 건 2명인데~♪ 죽는 건 108,210,625,562명~♫",
    lines:[
    {"x":28,"y":185,"width":409,"size":23,"en":"When God cast the first sinners out of\nEden, why did He let them multiply\ninstead of killing them on the spot?","ja":"罪を犯した最初の人間たちを\nエデンの園から追い出したとき、神様は\nなぜすぐ殺さずに子孫を増やさせたのか。","zh-Hans":"上帝把最初犯了罪的人类逐出伊甸园时，\n为什么不当场杀了他们，\n反倒让他们繁衍后代呢？","zh-Hant":"上帝把最初犯了罪的人類逐出伊甸園時，\n為什麼不當場殺了他們，\n反倒讓他們繁衍後代呢？"},
    {"x":466,"y":185,"width":404,"size":23,"en":"Well, God is very, very big. Just as\nwe feel nothing when we step on\nan ant or two and kill them,","ja":"神様はとてもとても大きな方です。\n私たちがアリを一匹や二匹踏み殺しても\nなんとも思わないのと同じで、","zh-Hans":"因为上帝实在是太大太大了，\n就像我们踩死一两只蚂蚁，\n根本不会有什么感觉一样，","zh-Hant":"因為上帝實在是太大太大了，\n就像我們踩死一兩隻螞蟻，\n根本不會有什麼感覺一樣，"},
    {"x":28,"y":495,"width":408,"size":23,"en":"the suffering of a measly two humans\ncouldn’t satisfy Him. He’s still not satisfied.","ja":"たかが人間二人の苦しみじゃ\n物足りないんですね。今でもまだ。","zh-Hans":"区区两个人的痛苦，哪能让他过瘾。\n到现在都还没过瘾呢。","zh-Hant":"區區兩個人的痛苦，哪能讓祂過癮。\n到現在都還沒過癮呢。"},
    {"x":466,"y":495,"width":404,"size":24,"en":"That’s the scale God works on.","ja":"これぞ神様のスケールです。","zh-Hans":"这就是上帝的手笔。","zh-Hant":"這就是上帝的手筆。"},
    {"x":496,"y":714,"width":377,"size":24,"en":"2 people pissed Him off～♪\n108,210,625,562 end up dead～♫","ja":"キレさせたのは２人なのに〜♪\n死ぬのは108,210,625,562人〜♫","zh-Hans":"惹他发火的才2个人～♪\n死的却有108,210,625,562人～♫","zh-Hant":"惹祂發火的才2個人～♪\n死的卻有108,210,625,562人～♫"}
  ]},
  "0361": {height:900.0,mask:"masks/0361.png",
    original:"야 욕심 부리지 말고 흘러가는 대로 살자 힘들면 그냥 흐름에 몸을 맡겨봐 단지 내 존재를 유지하는 데만 해도 얼마나 많은 고통이 따르는지 알아? 넌 아는지 모르겠지만 단지 흘러만 갈 수는 없어 그것도 엄청난 노력이 필요한 거야 씨발아 내가 언제 뒤져서 둥둥 떠다니랬냐? 깝치지 말고 니 몸 건사나 잘 하자고 씹새야 하 새끼 얼마나 긍정적으로 자라왔길래 사고방식이 존나",
    lines:[
    {"x":27,"y":169,"width":408,"size":23,"en":"Hey, let’s quit wanting so much and go\nwith the flow. When it gets hard,\njust let the current carry you.","ja":"なあ、欲張らずに流れに任せて生きようぜ。\nつらいときはそのまま流れに身を任せてみろよ。","zh-Hans":"喂，咱别那么贪心，顺其自然地活吧。\n累了就试着放松身体，随波漂流嘛。","zh-Hant":"欸，咱們別太貪心，順其自然地活吧。\n累了就試著放鬆身體，隨波漂流嘛。"},
    {"x":465,"y":166,"width":410,"size":20,"en":"Do you know how much pain it takes\njust to keep existing? You might not\nrealize this, but you can’t just drift.\nEven that takes a hell of a lot of effort.","ja":"存在し続けるだけでどれほど苦痛を伴うか\nわかる？ お前は知らないかもしれないけど、\nただ流されるなんて無理なんだよ。\nそれだってものすごい努力が要るんだ。","zh-Hans":"你知道光是维持自己的存在，\n就得承受多大的痛苦吗？你可能不知道，\n人是不可能就这么漂着的。\n就连那也得付出巨大的努力。","zh-Hant":"你知道光是維持自己的存在，\n就得承受多大的痛苦嗎？你可能不知道，\n人不可能就這麼漂著。\n光是那樣也得付出巨大的努力。"},
    {"x":438,"y":477,"width":412,"size":21,"en":"When the fuck did I tell you to drop dead\nand float around? Quit showing off. Take\ncare of yourself, asshole.","ja":"てめえ、いつ死んでプカプカ浮いてろっつった？\nイキってねえで自分の面倒くらい見ようぜ\nってんだよ、クソ野郎。","zh-Hans":"操，我他妈什么时候叫你死了漂在水上？\n我是说别他妈瞎嘚瑟，先把自己照顾好，\n你个狗东西。","zh-Hant":"幹，我他媽什麼時候叫你死了漂在水上？\n我是說別他媽在那邊耍屌，先顧好自己，\n你這個混蛋。","align":"end"},
    {"x":465,"y":480,"width":407,"size":22,"en":"Christ, how much positivity did this guy\ngrow up with? His whole way of thinking\nis so fucking—","ja":"はあ、こいつどんだけ前向きに育ったら\nこんなクソみたいな発想に…","zh-Hans":"哈，这小子从小得有多乐观，\n这脑回路也他妈太……","zh-Hant":"哈，這傢伙從小得有多樂觀，\n這思路也他媽太……"}
  ]},
  "1356": {height:900.0,mask:"masks/1356.png",
    original:"천국이 없는 이유 있었으면 세상에 남아서 고통 받는 사람들 안쓰러워서 못 견디는 천국민 최소 1퍼는 있어야 됨 죄책감도 없이 행복 누리면서 편하게 있을 수가 없지 지가 진짜 사람이면 아주여 우주는 왜 이렇게 불공평한 것입니까 내가 착하게 잘 살아서 천국 온 건데 내가 왜 미안해야 됨?ㅋㅋ~ 야 나도 다 겪어 봤어~ 요즘 인생이 인생이냐? 캠프지ㅋㅋ 지옥은 있을 듯",
    lines:[
    {"x":34,"y":185,"width":252,"size":24,"en":"Why there’s no heaven","ja":"天国がない理由","zh-Hans":"为什么没有天堂","zh-Hant":"為什麼沒有天堂"},
    {"x":463,"y":185,"width":405,"size":22,"en":"If there were, at least 1% of the people\nin heaven would be sick with pity for\nthose left suffering on earth. You couldn’t\njust kick back and enjoy eternal bliss\nwithout a shred of guilt. Not if you’re human.","ja":"あったら、地上に残って苦しんでる人が\n不憫でたまらない天国民が、最低でも１％は\nいるはずだろ。罪悪感もなくのんびり\n幸せを満喫なんてできるわけない。\n本当に人間なら。","zh-Hans":"要是真有，天堂里起码得有1%的人\n心疼那些留在人间受苦的人，\n心疼得受不了吧。哪能一点愧疚都没有，\n就那么舒舒服服地享福呢？\n但凡是个人都做不到。","zh-Hant":"要是真有，天堂裡起碼得有1%的人\n心疼那些留在人間受苦的人，\n心疼得受不了吧。哪能一點愧疚都沒有，\n就這麼舒舒服服地享福呢？\n但凡是個人都做不到。"},
    {"x":715,"y":384,"width":151,"size":20,"en":"Oh Lord, why\nis the universe\nso unfair?","ja":"ああ主よ、なぜ\n宇宙はこんなに\n不公平なのですか","zh-Hans":"啊，主啊，宇宙\n为何如此\n不公平？","zh-Hant":"啊，主啊，宇宙\n為何如此\n不公平？"},
    {"x":33,"y":487,"width":159,"size":20,"en":"I was good. I got\ninto heaven. Why\nshould I feel bad?\nHaha～","ja":"善い行いをして\n天国に来たのに\nなんで俺が謝るの？\nハハッ〜","zh-Hans":"我一辈子行善\n才上了天堂，\n我凭什么要内疚？\n哈哈～","zh-Hant":"我一輩子行善\n才上了天堂，\n憑什麼要內疚？\n哈哈～"},
    {"x":282,"y":484,"width":154,"size":19,"en":"Been there, kid.\nYou call that life\nthese days? It’s\nsummer camp! Ha!","ja":"俺も経験済みだよ〜\n今のが人生かよ？\nあんなのキャンプだろ\nハハッ","zh-Hans":"嘿，我也都熬过来啦～\n现在那也叫人生？\n那叫夏令营，\n哈哈","zh-Hant":"欸，我也都熬過來啦～\n現在那也叫人生？\n那叫夏令營，\n哈哈"},
    {"x":464,"y":489,"width":392,"size":25,"en":"Hell, though? Probably real.","ja":"地獄はありそう。","zh-Hans":"地狱倒是很可能有。","zh-Hant":"地獄倒是很可能有。"}
  ]},
  "0288": {height:900,
    original:"나 자존감이 너무 낮아서 걱정이야 니가 자존감 높아서 뭐하게 악ㄱㄱㄱㄱㅋㄱㄱㅋㅋㄱ끼ㄱㄱㅋ ㄱㄱㅋㅋㅋㅋㅋㄲㄲ니ㅑ캬컬ㅋㅑ 갿ㅋㄷㄱㄴㅋㄱㄲ ㅍㅈㅂㅈㅂㄷㄱ 아니 진짜로 뭐하게?",
    masks:["M28.13 155H438.13V185H28.13Z","M554.38 154.38H876.25V185.63H554.38Z","M28.13 463.13H432.5V529.38H28.13Z","M28.75 533H57V563H28.75Z","M57 538H440V557H57Z","M626.25 465H879.38V495.63H626.25Z"],
    lines:[
      {"x":29,"y":181,"width":408,"size":25,"en":"I’m worried my self-esteem’s too low.","ja":"自己肯定感が低すぎて悩んでるんだ。","zh-Hans":"我担心自己的自尊水平太低了。","zh-Hant":"我擔心自己的自尊程度太低了。"},
      {"x":874,"y":181,"width":405,"size":25,"align":"end","en":"What would YOU do with high self-esteem?","ja":"お前が自己肯定感高くてどうすんの？","zh-Hans":"你要那么高的自尊干嘛？","zh-Hant":"你要那麼高的自尊幹嘛？"},
      {"x":31,"y":486,"width":405,"size":25,"en":"AHAHAHAHHAHAAHEEHAH\nHAHAHAHHKKKNYAKYAKHLKYA\nGAAKHKDGNKHK PJBJBDG","ja":"アハハハハハッハハハッヒヒッ\nハハハハッッキッニャキャギャッ\nギャッカッガッゲッ プッブッゴッ","zh-Hans":"啊哈哈哈哈哈哈哈哈哈嘻哈哈哈\n哈哈哈哈哈哈咔咔咿呀咔咯呀\n嘎咔哒咯呐咔咯噗叽吧叽吧哒咯","zh-Hant":"啊哈哈哈哈哈哈哈哈哈嘻哈哈哈\n哈哈哈哈哈哈咔咔咿呀咔咯呀\n嘎咔噠咯吶咔咯噗嘰吧嘰吧噠咯"},
      {"x":875,"y":491,"width":395,"size":25,"align":"end","en":"No, seriously. What for?","ja":"いや、マジでどうすんの？","zh-Hans":"不是，说真的，你要来干嘛？","zh-Hant":"不是，說真的，你要來幹嘛？"}
  ]},
  "0295": {height:900,
    original:"진정한 나를 찾아라 찾아서 죽여라 그리고 그만 찾아라 타당탕타ㄷㅌ 탕탕ㅌㅇ타 ㅌㄱ",
    masks:["M25 152.5H260.63V181.25H25Z","M463.75 152.5H640V184.38H463.75Z","M26.88 463.13H266.88V495H26.88Z","M591 662.5H717.5V697.5H591Z","M717.5 668.75H779.38V697.5H717.5Z","M590 703.75H819.38V740H590Z"],
    lines:[
      {"x":28,"y":177,"width":319,"size":25,"en":"Find your true self.","ja":"本当の自分を探せ","zh-Hans":"找到真正的自己","zh-Hant":"找到真正的自己"},
      {"x":467,"y":179,"width":398,"size":26,"en":"Find it and kill it.","ja":"見つけて殺せ","zh-Hans":"找到了就杀掉","zh-Hant":"找到了就殺掉"},
      {"x":31,"y":490,"width":399,"size":26,"en":"Then stop looking.","ja":"そしてもう探すな","zh-Hans":"然后就别再找了","zh-Hant":"然後就別再找了"},
      {"x":591,"y":692,"width":243,"size":28,"en":"BA-DANG-BANG BA D T\nBANG BANG TNG BA TK","ja":"タダンタンタッダッ\nタンタンッンタ ッカッ","zh-Hans":"哒当砰哒咚嗒\n砰砰嗒嗯哒 嗒咔","zh-Hant":"噠當砰噠咚嗒\n砰砰嗒嗯噠 嗒咔"}
  ]},
  "0413": {height:900,
    original:"사회에서 끈기가 중요한 덕목으로 강조되는 것은 이 버티기 게임에 유리한 사람들, 민중들이 참고 견딜 때 이득을 보는 사람들이 누구인가를 생각해봤을 때 아주 당연한 일이라고 할 수 있죠 이렇게 주입된 지배계급의 사상은 개인을 다른 개인에 대한 지배수단으로 사용되게 합니다 \"한 시대의 지배사상은 늘 지배계급의 사상이다.\" 이차돈 순교의 결과가 신라의 왕권 강화였던 것처럼 말입니다",
    masks:["M23.33 165H440.83V195H23.33Z","M23.33 197.5H161.67V229.17H23.33Z","M462.5 165H878.33V262.5H462.5Z","M461.67 264.17H575.83V295.83H461.67Z","M643.33 264.17H873.33V295.83H643.33Z","M25 475.83H437.5V538.33H25Z","M25 541.67H214.17V571.67H25Z","M40 659.17H428.33V748.33H40Z","M464.17 475H865V508.33H464.17Z","M465.83 510H771.67V539.17H465.83Z"],
    lines:[
      {"x":27,"y":191,"width":409,"size":24,"en":"It makes perfect sense that society\nputs such a premium on perseverance","ja":"社会で忍耐が大事な美徳として\n強調されるのは、","zh-Hans":"社会为什么这么强调坚忍这项美德？","zh-Hant":"社會為什麼這麼強調堅忍這項美德？"},
      {"x":465,"y":190,"width":410,"size":23,"en":"when you think about who has the edge\nin this game of endurance. Who profits\nwhen the masses grit their teeth and bear it?","ja":"この我慢比べで有利なのは誰か、\n民衆がじっと耐えることで得をするのは\n誰かを考えれば、ごく当然のことですよね。","zh-Hans":"想想看，这场比谁更能熬的游戏里谁占优势？\n老百姓咬牙忍耐，谁能从中得利？\n这么一想，就再自然不过了。","zh-Hant":"想想看，這場比誰更能撐的遊戲裡誰佔優勢？\n老百姓咬牙忍耐，誰能從中得利？\n這麼一想，就再自然不過了。"},
      {"x":28,"y":498,"width":406,"size":23,"en":"Drill the ruling class’s ideas into people\nlike this, and one person becomes a tool\nfor keeping another in line.","ja":"こうして植えつけられた支配階級の思想は、\n個人を、別の個人を支配するための\n道具にするんです。","zh-Hans":"统治阶级的思想就这样被灌输给人们，\n让一个人成了统治另一个人的工具。","zh-Hant":"統治階級的思想就這樣被灌輸給人們，\n讓一個人成了統治另一個人的工具。"},
      {"x":43,"y":694,"width":385,"size":25,"en":"“The ruling ideas of any age\nare always those of the ruling class.”","ja":"「ある時代の支配的な思想は、\n常に支配階級の思想である。」","zh-Hans":"“一个时代的统治思想，\n始终是统治阶级的思想。”","zh-Hant":"「一個時代的統治思想，\n始終是統治階級的思想。」"},
      {"x":467,"y":496,"width":406,"size":22,"en":"Just as Ichadon’s martyrdom ended up\nstrengthening the royal authority of Silla.","ja":"異次頓の殉教が、結果として新羅の王権を\n強めたようにね。","zh-Hans":"就像异次顿的殉教，结果却加强了\n新罗的王权一样。","zh-Hant":"就像異次頓的殉教，結果卻強化了\n新羅的王權一樣。"}
  ]},
  "0431": {height:900,
    original:"자살은 죄라는 말 맞는 거 같다 난 자유로워질거야 기껏 인생 좆같이 만들어놨는데 그걸 쉽게 탈출하게 해줬을 리가 없지 (신에게 이입해봄) 내가 신이라면, 이제 이 끔찍한 고통을 끝내려고 스스로 목숨을 끊었는데 끄... 알고보니 그것이 사실 바로바로 진정한 고통을 불러일으키는 방아쇠였다....... 지옥불 이런 극적 장치를 해놨을 거 같다",
    masks:["M28.13 143.75H347.5V171.88H28.13Z","M206.88 205.63H406.25V234.38H206.88Z","M464.38 141.88H846.88V200.63H464.38Z","M683.75 208.75H874.38V241.88H683.75Z","M26.88 454.38H436.88V514.38H26.88Z","M26.25 516.25H200.63V545H26.25Z","M271.25 622.5H316.25V648.13H271.25Z","M462.5 453.13H869.38V513.75H462.5Z","M678.75 551.88H770.63V585.63H678.75Z","M535 704.38H876.88V736.25H535Z"],
    lines:[
      {"x":30,"y":166,"width":407,"size":23,"en":"I guess suicide really is a sin.","ja":"自殺は罪だっていうの、当たってる気がする。","zh-Hans":"说自杀是罪，好像还真没说错。","zh-Hant":"說自殺是罪，好像還真沒說錯。"},
      {"x":402,"y":230,"width":240,"size":25,"align":"end","en":"I’m gonna be free","ja":"僕は自由になるんだ","zh-Hans":"我要自由了","zh-Hant":"我要自由了"},
      {"x":468,"y":166,"width":403,"size":22,"en":"I went to all that trouble to make life hell.\nLike I’d give them an easy way out.","ja":"せっかく人生をクソみたいにしてやったのに、\nそう簡単に逃がすわけないだろ。","zh-Hans":"我好不容易才把人生搞得这么操蛋，\n哪能让人轻轻松松就逃出去。","zh-Hant":"我好不容易才把人生搞得這麼爛，\n哪能讓人輕輕鬆鬆就逃出去。"},
      {"x":873,"y":234,"width":374,"size":22,"align":"end","en":"(Putting myself in God’s shoes)","ja":"（神の気持ちになってみた）","zh-Hans":"（代入了一下上帝的视角）","zh-Hant":"（試著代入了一下上帝的視角）"},
      {"x":29,"y":476,"width":407,"size":23,"en":"If I were God,\nyou’d take your own life to put an end\nto this horrible pain once and for all…","ja":"僕が神なら、\nもうこのひどい苦しみを終わらせようと\n自ら命を絶ったら、","zh-Hans":"我要是上帝，\n你为了结束这可怕的痛苦，\n终于了结了自己的生命，结果……","zh-Hant":"我要是上帝，\n你為了結束這可怕的痛苦，\n終於了結了自己的生命，結果……"},
      {"x":274,"y":643,"width":125,"size":24,"en":"Ghh…","ja":"ぐっ…","zh-Hans":"呃……","zh-Hant":"呃……"},
      {"x":465,"y":476,"width":407,"size":22,"en":"only to find out that was the very trigger\nthat set off the REAL pain.......","ja":"なんとそれこそが、本当の苦しみの\n引き金だったという.......","zh-Hans":"没想到，正是这一举动，\n才扣响了真正痛苦的扳机.......","zh-Hant":"沒想到，正是這一舉動，\n才扣下了真正痛苦的扳機......."},
      {"x":681,"y":581,"width":174,"size":28,"en":"Hellfire","ja":"地獄の業火","zh-Hans":"地狱之火","zh-Hant":"地獄之火"},
      {"x":874,"y":731,"width":402,"size":22,"align":"end","en":"I’d probably rig up a plot twist like that.","ja":"そういう劇的な仕掛けを用意すると思う。","zh-Hans":"我大概会安排这么个戏剧性的反转。","zh-Hant":"我大概會安排這麼個戲劇性的反轉。"}
  ]},
  "0453": {height:900,
    original:"타인의 눈치를 보지 말고 있는 그대로의 나에 집중하라는 위로를 받는 대중은 구조를 벗어나 존재하는 개인이 있다는 환상 속에 빠져 구조 자체를 조망하는 것에 방해를 받게 되고 결국 무력한 개인으로서 구조에 종속된 채로 남아있게 된다 체제는 개체의 고유성이라는 환영 뒤에 숨고 개인은 허공에 주먹을 휘두르며, 그 주먹에 맞는 것은 우연히 그 자리에 서있던 다른 개인이 되는 것이다",
    masks:["M24.17 155H420.83V216.67H24.17Z","M24.17 222.5H104.17V253.33H24.17Z","M461.67 155H879.17V218.33H461.67Z","M461.67 222.5H776.67V250.83H461.67Z","M25 465H439.17V495.83H25Z","M25 498.33H278.33V528.33H25Z","M463.33 465H877.5V497.5H463.33Z","M463.33 499.17H859.17V530H463.33Z","M463.33 533.33H873.33V563.33H463.33Z","M462.5 566.67H799.17V597.5H462.5Z","M462.5 600.83H517.5V633.33H462.5Z","M800 567.5H824.17V585.83H800Z","M802.5 585.83H808.33V594.17H802.5Z","M801.67 591.67H823.33V595H801.67Z","M831.67 568.33H857.5V582.5H831.67Z","M832.5 581.67H840.83V586.67H832.5Z","M850.83 581.67H855.83V587.5H850.83Z","M844 584H849V589L856 596H851L847 591L840 596H835L843 588Z"],
    lines:[
      {"x":27,"y":179,"width":405,"size":22,"en":"People are told, for comfort, “Forget what\nothers think. Focus on yourself as you are.”","ja":"「人の目を気にせず、ありのままの自分に\n目を向けて」と慰められた人々は、","zh-Hans":"人们听着这样的安慰：“别在意别人的眼光，\n把注意力放在真实的自己身上。”","zh-Hant":"人們聽著這樣的安慰：「別在意別人的眼光，\n把注意力放在真實的自己身上。」"},
      {"x":465,"y":179,"width":408,"size":22,"en":"They fall for the illusion that individuals\ncan exist outside the social structure.\nIt keeps them from seeing it as a whole.","ja":"社会構造の外に個人が存在するという\n幻想にとらわれ、構造そのものを\n見渡せなくなる。","zh-Hans":"他们便陷入一种幻想，以为个人能脱离\n社会结构而存在，反而看不清结构本身。","zh-Hant":"他們便陷入一種幻想，以為個人能脫離\n社會結構而存在，反而看不清結構本身。"},
      {"x":28,"y":486,"width":405,"size":23,"en":"In the end, they’re still powerless,\nstill subject to that structure.","ja":"結局、無力な個人として\nその構造に従属したままになる。","zh-Hans":"到头来，他们依旧是无力的个体，\n依旧受制于这一结构。","zh-Hant":"到頭來，他們依舊是無力的個體，\n依舊受制於這個結構。"},
      {"x":465,"y":486,"width":409,"size":22,"en":"The system hides behind the illusion that\neach of us is unique. You swing at thin air,\nand your fist hits someone else who just\nhappened to be there.","ja":"体制は個々の人間の独自性という幻想の\n陰に隠れ、個人は宙に向かって拳を振るう。\nその拳が当たるのは、たまたまそこに\nいた別の個人だ。","zh-Hans":"体制躲在“每个人都独一无二”的幻象背后。\n个人朝着空气挥拳，挨了这一拳的，\n却是碰巧站在那里的另一个人。","zh-Hant":"體制躲在「每個人都獨一無二」的幻象背後。\n個人朝著空氣揮拳，挨了這一拳的，\n卻是碰巧站在那裡的另一個人。"}
  ]},
  "0335": {height:1013.75,
    original:"\"안락사는 구려요ㅠㅠ\" 힙한자살이 뜬다!! 안락사가 자유로운 어느 미래 저희는 누워서 죽임당하지 않을 겁니다 스스로 쟁취할 거예요! 인간이니까!! 탕! 짝짝짝짝",
    mask:"masks/0335.png",
    lines:[
      {"x":28,"y":50,"width":399,"size":28,"en":"“Euthanasia is so lame T_T”","ja":"「安楽死ってダサいよね（泣）」","zh-Hans":"“安乐死太土了呜呜”","zh-Hant":"「安樂死好俗喔嗚嗚」"},
      {"x":420,"y":92,"width":390,"size":30,"align":"end","weight":700,"en":"“Hip suicide” is in!!","ja":"今、「ヒップな自殺」がアツい!!","zh-Hans":"“潮流自杀”火了!!","zh-Hant":"「潮流自殺」正夯!!"},
      {"x":329,"y":253,"width":208,"size":21,"align":"middle","en":"A future where anyone\ncan opt for euthanasia","ja":"誰もが自由に安楽死を\n選べる未来のある日","zh-Hans":"在人人都能自由选择\n安乐死的未来","zh-Hant":"在人人都能自由選擇\n安樂死的未來"},
      {"x":465,"y":44,"width":407,"size":23,"en":"We won’t just lie down and let them kill us.\nWe’ll claim it for ourselves!","ja":"黙って寝たまま殺されたりしません。\n自分たちの手で勝ち取ります！","zh-Hans":"我们不会躺着任人杀死。\n我们要靠自己去争取！","zh-Hant":"我們不會躺著讓人殺死。\n我們要靠自己去爭取！"},
      {"x":851,"y":281,"width":307,"size":36,"align":"end","weight":700,"en":"We’re human, after all!!","ja":"人間ですから!!","zh-Hans":"因为我们是人啊!!","zh-Hant":"因為我們是人啊!!"},
      {"x":434,"y":379,"width":166,"size":47,"align":"end","weight":700,"en":"BANG!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":806,"y":977,"width":169,"size":23,"align":"middle","weight":700,"en":"CLAP CLAP CLAP CLAP","ja":"パチパチパチパチ","zh-Hans":"啪啪啪啪","zh-Hant":"啪啪啪啪"}
  ]},
  "0301": {"height":934.375,"mask":"masks/0301.png","original":"나는 삶의 의미를 모르겠다 하시는 분 계시나요? 그럼 죽어! 탕탕탕 탕탕 ㅋㅋ 농담입니다 그런 건 없구요 아무나 죽인 거였습니다~~^^ ㅋ ㄲ ㅋ ㄱ ㅋ ㄱ ㅋ ㄲ ㄱ ㄱ ㅋ ㄱ ㄱ ㅋ ㅋ ㅋ ㄱ ㅋ ㄱ ㅋ ㅋ ㅣ ㅣ ㅣ ㅋ ㄱ ㅋ ㄱ ㅋ ㄱ ㄱ ㄱ ㄱ ㄱ ㄱ ㅋ ㅋ ㄱ ㄱ ㄱ ㄱ ㄱ ㄱ ㅋ ㄱ","lines":[
      {"x":28,"y":41,"width":410,"size":26,"en":"Anyone here thinking, “I don’t know\nwhat the meaning of life is”?","ja":"「生きる意味がわからない」\nという方、いらっしゃいますか？","zh-Hans":"请问，在座有哪位觉得\n自己不懂人生的意义？","zh-Hant":"在座有沒有哪位覺得\n「我不懂人生的意義」？"},
      {"x":30,"y":353,"width":265,"size":28,"en":"Then die!","ja":"じゃあ死ね！","zh-Hans":"那就去死吧！","zh-Hant":"那就去死吧！"},
      {"x":30,"y":442,"width":207,"size":26,"en":"BANG BANG BANG\nBANG BANG","ja":"パンパンパン\nパンパン","zh-Hans":"砰砰砰\n砰砰","zh-Hant":"砰砰砰\n砰砰"},
      {"x":29,"y":655,"width":408,"size":23,"en":"Haha, just kidding. There’s no meaning.\nI just killed a few people at random~~^^","ja":"へへ、冗談です。意味なんてないですよ\n適当に何人か殺しただけです～～^^","zh-Hans":"哈哈，开玩笑的，哪有什么意义啊\n我就是随便杀了几个人而已～～^^","zh-Hant":"哈哈，開玩笑的，哪有什麼意義啊\n我只是隨便殺了幾個人而已～～^^"},
      {"x":474,"y":652,"width":402,"size":27,"en":"HA HHA HA H HA H HA HHA H H HA H H HA HA\nHA H HA H HA HA I I I HA H HA H HA H\nH H H H H HA HA H H H H H H HA H","ja":"ｗＷｗｖｗｖｗＷｖｖｗｖｖｗｗ\nｗｖｗｖｗｗｌｌｌｗｖｗｖｗｖ\nｖｖｖｖｖｗｗｖｖｖｖｖｖｗｖ","zh-Hans":"哈哈哈呵哈呵哈哈呵呵哈呵呵哈哈\n哈呵哈呵哈哈丨丨丨哈呵哈呵哈呵\n呵呵呵呵呵哈哈呵呵呵呵呵呵哈呵","zh-Hant":"哈哈哈呵哈呵哈哈呵呵哈呵呵哈哈\n哈呵哈呵哈哈丨丨丨哈呵哈呵哈呵\n呵呵呵呵呵哈哈呵呵呵呵呵呵哈呵"}
  ]},
  "0306": {"height":991.875,"mask":"masks/0306.png","original":"삶에 의미가 없어서 그만둔다면 그걸 그만두는 것에는 무슨 의미가 있죠? 정말로 삶에 의미가 없다면 그냥 살던 대로 살면 되는 거 아닌가요? 재미로 하는 게 아니면 의미가 없다고 되뇌이는 것조차 의미가 없으니까 오래 살아요 삶에는 의미가 없기에... 혹시나 의미가 있다면 있으니까 살아야 되구요 큽...! 흑. ㄱ흑흨..흑. .. 흑큭... 흑. . 싫어","lines":[
      {"x":26,"y":66,"width":408,"size":22,"en":"If you quit living because life is pointless,\nwhat’s the point of quitting?","ja":"生きる意味がないからやめるんだとしたら、\nやめることに何の意味があるんですか？","zh-Hans":"要是因为活着没意义就不活了，\n那不活了又有什么意义呢？","zh-Hant":"要是因為活著沒意義就不活了，\n那不活了又有什麼意義呢？"},
      {"x":466,"y":66,"width":406,"size":22,"en":"If life really has no meaning, can’t you just\nkeep living like you always have?","ja":"本当に生きる意味がないなら、\n今までどおり生きればいいんじゃないですか？","zh-Hans":"如果活着真的没意义，\n照原来的样子活下去不就行了吗？","zh-Hant":"如果活著真的沒意義，\n照原來的樣子活下去不就好了嗎？"},
      {"x":26,"y":374,"width":407,"size":22,"en":"Unless you do it for fun, even repeating\n“It’s pointless” is pointless.","ja":"面白くてやってるんじゃなきゃ、\n「意味がない」と繰り返すことすら無意味ですし","zh-Hans":"除非是为了好玩，不然就连反复念叨\n“没意义”都没意义。","zh-Hant":"除非是為了好玩，不然就連反覆唸著\n「沒意義」都沒意義。"},
      {"x":466,"y":374,"width":403,"size":22,"en":"Live a long life. It has no meaning…\nAnd if by chance it does, well,\nthat’s a reason to live.","ja":"長生きしてください。人生に意味はないので…\n万が一、意味があるなら、\nあるんだから生きなきゃいけませんし","zh-Hans":"长命百岁吧，反正活着没意义……\n万一有意义呢，\n那有意义就得活嘛。","zh-Hant":"長命百歲吧，反正活著沒意義……\n萬一有意義呢，\n那有意義就得活嘛。"},
      {"x":644,"y":627,"width":70,"size":22,"en":"Ghk…!","ja":"ぐっ…！","zh-Hans":"呃……！","zh-Hant":"嗚……！"},
      {"x":29,"y":686,"width":262,"size":22,"en":"Sob. S-sob hhk.. sob. ..","ja":"ひっ。ひ、ひぐっ‥ひっ。‥","zh-Hans":"呜。呜、呜呃‥呜。‥","zh-Hant":"嗚。嗚、嗚呃‥嗚。‥"},
      {"x":166,"y":716,"width":141,"size":22,"en":"Hic… sob. .","ja":"ひぐっ…ひっ。｡","zh-Hans":"呜咽…呜。 。","zh-Hant":"嗚咽…嗚。 。"},
      {"x":469,"y":688,"width":182,"size":24,"en":"I don’t want to.","ja":"やだ","zh-Hans":"不要","zh-Hant":"不要"}
  ]},
  "0313": {"height":900.0,"mask":"masks/0313.png","original":"저는 이러저러한 이유로 다른 사람들처럼 삶을 살아낼 능력이 없습니다 저런 딱하구나 그렇다면 너에게 망한 인생을 허하노라 야호 그리고 만약 자식을 낳는다면 그 자식들에게도 추가로 망한 인생을 허락한다 ㅇㅇㅇㅇㅇㅑㅑㅑㅑㅑㅑㅎㅇㅇㅇㅇ 망한 인생 허가증 이 허가증을 소지한 자는 망한 인생에 대해 다른 사람에게 꼬투리를 잡히지 않는다 왜냐면 이제 와서 그런 것들은 전부 부질없는 짓이기 때문","lines":[
      {"x":25,"y":171,"width":409,"size":22,"en":"For one reason or another, I don’t have\nwhat it takes to get through life like others do.","ja":"諸々の事情で、私には人並みに\n人生を生き抜く力がありません","zh-Hans":"由于种种原因，我没能力像别人那样\n把这辈子过下去。","zh-Hant":"因為種種原因，我沒能力像別人那樣\n把這輩子過下去。"},
      {"x":54,"y":402,"width":196,"size":22,"en":"Oh, you poor thing.","ja":"おお、気の毒に","zh-Hans":"哎呀，真可怜。","zh-Hant":"哎呀，真可憐。"},
      {"x":465,"y":173,"width":407,"size":23,"en":"Then I hereby grant you license to fail at life.","ja":"ならば、そなたにしくじった人生を許そう","zh-Hans":"那吾就准你过失败的一生。","zh-Hant":"那吾就准你過失敗的一生。"},
      {"x":780,"y":295,"width":92,"size":22,"en":"Yahoo!","ja":"やっほー","zh-Hans":"呀呼！","zh-Hant":"呀呼！"},
      {"x":26,"y":482,"width":410,"size":22,"en":"And should you have children, I hereby\ngrant them license to fail at life as well.","ja":"そしてもし子をなしたなら、その子らにも\nしくじった人生を許そう","zh-Hans":"你若生儿育女，吾也一并准许你的子女\n过失败的一生。","zh-Hant":"你若生兒育女，吾也一併准許你的子女\n過失敗的一生。"},
      {"x":96,"y":575,"width":193,"size":21,"angle":45,"en":"Y Y Y Y Y A A A A A A","ja":"やああああああああ","zh-Hans":"呀啊啊啊啊啊啊啊啊","zh-Hant":"呀啊啊啊啊啊啊啊啊"},
      {"x":219,"y":667,"width":112,"size":21,"angle":45,"en":"H O O O O","ja":"ほおおおお","zh-Hans":"呼呜呜呜呜","zh-Hant":"呼嗚嗚嗚嗚"},
      {"x":650,"y":567,"width":175,"size":21,"align":"middle","en":"License to Fail at Life","ja":"しくじり人生許可証","zh-Hans":"失败人生许可证","zh-Hant":"失敗人生許可證"},
      {"x":464,"y":649,"width":410,"size":23,"en":"No one may find fault with the holder\nof this license for failing at life.\nBecause at this point, all that\nis a waste of time anyway.","ja":"本証の所持者は、人生をしくじったことで\n他人からとやかく言われることはない。\nなぜなら今さらそんなことをしても\nすべて無駄だからである。","zh-Hans":"持此证者，人生再失败，\n旁人也不得以此为由挑刺。\n因为事到如今，\n做这些全是白费劲。","zh-Hant":"持有本證者，人生再失敗，\n旁人也不得藉此挑毛病。\n因為事到如今，\n做這些全是白費力氣。"}
  ]},
  "0394": {"height":949.167,"mask":"masks/0394.png","original":"롤모델의 의미가 뭘까요? Role model의 중요성 오리지널리티의 부재로 인한 짝퉁문화? 강제로 개화를 당한 민족 역사의 비극? 일제의 잔재? 남들이 다져만들어놓은 길로만 다닌 성장기로 인한 독립성과 주체성의 부족? 뭐 하나 잘 되면 우르르 몰려서 공멸하는 한국인 특유 공유지의 비극 민족성? 그냥 남 따라하면서 쉽게 가기? 땡땡땡~ 전부 틀렸어요 아오!!!","lines":[
      {"x":29,"y":45,"width":403,"size":25,"en":"What does “role model” mean?","ja":"ロールモデルとは何でしょう？","zh-Hans":"“榜样”是什么意思？","zh-Hant":"「榜樣」是什麼意思？"},
      {"x":30,"y":133,"width":157,"size":26,"angle":-2,"en":"Why Role\nModels Matter","ja":"Role model\nの重要性","zh-Hans":"Role model\n的重要性","zh-Hant":"Role model\n的重要性"},
      {"x":466,"y":43,"width":194,"size":21,"en":"A culture of knockoffs\nborn of a lack of\noriginality?","ja":"独創性の欠如が\n生んだパクリ文化？","zh-Hans":"缺乏原创性催生的\n山寨文化？","zh-Hant":"缺乏原創性催生的\n山寨文化？"},
      {"x":704,"y":43,"width":173,"size":21,"en":"The historic tragedy\nof a nation forced\nto modernize?","ja":"開化を強いられた\n民族の歴史の悲劇？","zh-Hans":"一个民族被迫开化\n的历史悲剧？","zh-Hant":"一個民族被迫開化\n的歷史悲劇？"},
      {"x":878,"y":301,"width":280,"size":22,"align":"end","en":"A relic of Japanese colonial rule?","ja":"日本の植民地支配の名残？","zh-Hans":"日本殖民统治的残余？","zh-Hant":"日本殖民統治的遺毒？"},
      {"x":27,"y":353,"width":411,"size":21,"en":"A lack of independence and agency from growing up\nwalking only the paths others paved for us?","ja":"人が踏み固めた道ばかり歩いて育ったせいで\n自立心も主体性もないってこと？","zh-Hans":"从小只走别人铺好的路，\n所以缺乏独立性和自主性？","zh-Hant":"從小只走別人鋪好的路，\n所以缺乏獨立性和自主性？"},
      {"x":466,"y":351,"width":410,"size":21,"en":"That uniquely Korean tragedy of the commons?\nOne thing takes off, we all pile in and go bust together?","ja":"何かが当たると皆で群がって共倒れになる、\n韓国人特有の「共有地の悲劇」的な国民性？","zh-Hans":"一看什么火了就一拥而上，一起完蛋，\n这种韩国人特有的“公地悲剧”式民族性？","zh-Hant":"一看什麼紅了就一窩蜂跟上，一起完蛋，\n這種韓國人特有的「公地悲劇」式民族性？"},
      {"x":467,"y":540,"width":150,"size":23,"en":"Just copying\nothers to\nmake it easy?","ja":"人のまねして\n楽するって\nこと？","zh-Hans":"就图省事，\n跟着别人\n学？","zh-Hant":"就圖輕鬆，\n跟著別人\n學？"},
      {"x":27,"y":663,"width":385,"size":24,"en":"Bzzzt, bzzzt, bzzzt~ All wrong.","ja":"ブッブッブー、全部ハズレです","zh-Hans":"哔哔哔～全错了","zh-Hant":"嗶嗶嗶～全錯了"},
      {"x":875,"y":916,"width":196,"size":60,"align":"end","weight":700,"en":"ARGH!!!","ja":"ああっ!!!","zh-Hans":"啊啊!!!","zh-Hant":"啊啊!!!"}
  ]},
  "1365": {"height":900.0,"mask":"masks/1365.png","original":"부자 되면 가난한 사람들 도와줄 거라는 말이 거짓말인 이유 하느님부처님예수님알라신님성모마리아님천지신명님 제발제발제발 인류는 실제로 포식자들한테서 도망다니던 시절을 겪다가 Remember, with great power comes great responsibility 나는 절대 안 그래 후에 생태계 정점에 섰을 때는 오히려 더 악질됨 동물원 공장식 축산","lines":[
      {"x":34,"y":185,"width":395,"size":24,"en":"Why “I’ll help the poor when I get rich”\nis a lie","ja":"「金持ちになったら貧しい人を助ける」\nというのが嘘な理由","zh-Hans":"为什么说“等我有钱了就帮穷人”\n是句假话","zh-Hant":"為什麼說「等我有錢了就幫窮人」\n是句假話"},
      {"x":338,"y":214,"width":102,"size":15,"en":"God Buddha\nJesus Allah\nVirgin Mary\nall ye gods\nplease please\nplease","ja":"神様仏様\nイエス様アッラー様\n聖母マリア様\n天地の神々よ\nお願いお願い\nお願い","zh-Hans":"上帝佛祖耶稣\n真主安拉\n圣母玛利亚\n天地神明啊\n求求你们求求你们\n求求你们","zh-Hant":"上帝佛祖耶穌\n真主阿拉\n聖母瑪利亞\n天地神明啊\n拜託拜託拜託"},
      {"x":464,"y":186,"width":402,"size":24,"en":"There really was a time when humans\nhad to run from predators.","ja":"人類には実際、捕食者から\n逃げ回っていた時代があったのに","zh-Hans":"人类确实经历过一段\n被捕食者追得四处逃命的日子，","zh-Hant":"人類確實經歷過一段\n被掠食者追得四處逃命的日子，"},
      {"x":40,"y":488,"width":394,"size":28,"en":"Remember, with great power\ncomes great responsibility","ja":"忘れるな、大いなる力には\n大いなる責任が伴う","zh-Hans":"记住，能力越大，\n责任越大","zh-Hant":"記住，能力越大，\n責任越大"},
      {"x":440,"y":671,"width":71,"size":26,"align":"end","en":"I’d\nnever\ndo that","ja":"僕は\n絶対\nしない","zh-Hans":"我\n绝不\n那样","zh-Hant":"我\n絕不\n那樣"},
      {"x":466,"y":488,"width":398,"size":22,"en":"Then we reached the top of the food chain\nand proved even crueler.","ja":"その後、生態系の頂点に立ったら\nもっとタチが悪くなった","zh-Hans":"后来站上了生态系统的顶端，\n反而更恶劣了。","zh-Hant":"後來站上了生態系的頂端，\n反而更惡劣了。"},
      {"x":551,"y":614,"width":65,"size":22,"en":"Zoo","ja":"動物園","zh-Hans":"动物园","zh-Hant":"動物園"},
      {"x":752,"y":611,"width":115,"size":20,"en":"Factory farming","ja":"工場式畜産","zh-Hans":"工厂化养殖","zh-Hant":"工廠化畜牧"}
  ]},
  "0350": {"height":693.125,"mask":"masks/0350.png","original":"11층에서 뛰어내리기 전 나는 세상에서 제일 불행한 사람이라고 생각했는데... '남들도 다들 그렇게 사니까...'라는 별 좆같은 위안만으로도 죽지 않고 살아갈 수 있는 저들이 제일 불쌍한 거였다. 처량하고 한심하고 비참하고 좆같은 저 시궁창 속에서 지금이나마 나왔다는 것 얗호","lines":[
      {"x":28,"y":70,"width":408,"size":22,"en":"Before I jumped from the 11th floor, I thought\nI was the most miserable person in the world…","ja":"11階から飛び降りる前は、自分が世界で\n一番不幸な人間だと思ってたけど…","zh-Hans":"从11楼跳下来之前，我以为自己是\n全世界最不幸的人……","zh-Hant":"從11樓跳下來之前，我以為自己是\n全世界最不幸的人……"},
      {"x":465,"y":70,"width":407,"size":22,"en":"Turns out the ones I pity most are those\nwho can go on living instead of dying\non the strength of some bullshit consolation\nlike “Everyone else lives that way too…”","ja":"「みんなそうやって生きてるんだから…」\nなんてクソみたいな慰めだけで\n死なずに生きていけるあいつらが\n一番哀れだったんだ。","zh-Hans":"原来最可怜的是那些光靠\n“别人不也都这么过嘛……”\n这种狗屁安慰就能不去死、\n继续活下去的人。","zh-Hant":"原來最可憐的是那些光靠\n「別人不也都這樣過嘛……」\n這種狗屁安慰就能不去死、\n繼續活下去的人。"},
      {"x":27,"y":381,"width":408,"size":24,"en":"The fact that I finally got out of that sad,\npathetic, miserable fucking sewer,\neven this late…","ja":"あの哀れで情けなくて惨めでクソみたいな\nドブから、今になってでも\n抜け出せたこと","zh-Hans":"虽说晚了点，我到底还是从那条凄凉、\n窝囊、悲惨、操蛋的臭水沟里\n出来了这件事","zh-Hant":"雖然晚了點，我到底還是從那條淒涼、\n窩囊、悲慘、他媽的臭水溝裡\n出來了這件事"},
      {"x":601,"y":467,"width":115,"size":24,"align":"end","en":"Yah-hoo","ja":"やっほ","zh-Hans":"呀哈呼","zh-Hant":"呀哈呼"}
  ]},
  "0334": {"height":1610.959,"mask":"masks/0334.png","original":"웃겨? 웃기냐? 내 손목 긋는 거 봐야 상황의 심각성을 깨닫겠냐고!! 에잇 씨발!! 아이고 씨발 졵나 아프네!! 어어? 이쉐끼들이 아직도 정신을 못 차렸어? 이 쒸발 내가 목 긋는 걸 봐야 정신 차리지? 이게 장난 같냐? 어????? 으악!!!! 쉬익ㅡ쉬익ㅡ 뽀글뽀글(지금도 웃기냐?) 뽀글뽀글뽀글뽀글 (앞으로 까불지 말라고)","lines":[
      {"x":251,"y":92,"width":384,"size":38,"align":"middle","en":"Funny? Is it funny?","ja":"笑える？ 面白いか？","zh-Hans":"好笑？很好笑吗？","zh-Hant":"好笑？很好笑嗎？"},
      {"x":466,"y":86,"width":408,"size":30,"en":"Do I have to slit my wrist for you\nto see how serious this is!!","ja":"俺が手首切るとこ見なきゃ\n事の重大さがわかんねえのかよ!!","zh-Hans":"非得看我割腕，你们才知道\n事情有多严重是吧!!","zh-Hant":"非得看我割腕，你們才知道\n事情有多嚴重是吧!!"},
      {"x":436,"y":439,"width":412,"size":73,"align":"end","weight":700,"en":"Ah, FUCK!!","ja":"えい、クソッ!!","zh-Hans":"妈的，豁了!!","zh-Hant":"幹，豁出去了!!"},
      {"x":463,"y":421,"width":416,"size":34,"en":"Oh fuck, that hurts like hell!!","ja":"いってぇ、クソ、クッソ痛ぇ!!","zh-Hans":"哎哟我操，疼死老子了!!","zh-Hant":"哎唷幹，痛死老子了!!"},
      {"x":34,"y":708,"width":395,"size":32,"en":"Huh? You little shits still\ndon’t get it?","ja":"あれぇ？ てめえらまだ\n目ぇ覚めねえのか？","zh-Hans":"嗯？你们这帮小兔崽子\n还没清醒过来？","zh-Hant":"嗯？你們這群小王八蛋\n還沒清醒過來？"},
      {"x":470,"y":713,"width":397,"size":30,"en":"Fuck, do I have to slit my throat\nto wake you up? You think this\nis a joke? Huh?????","ja":"クッソ、俺が首切るとこ見りゃ\n目ぇ覚めるんだろ？\nふざけてると思ってんのか？ あ?????","zh-Hans":"操，非得看我割喉\n你们才能清醒是吧？\n当我闹着玩呢？啊?????","zh-Hant":"幹，非得看我割喉\n你們才會清醒是不是？\n以為我在開玩笑？蛤?????"},
      {"x":29,"y":1264,"width":399,"size":105,"weight":700,"en":"AAAGH!!!!","ja":"うわあっ!!!!","zh-Hans":"啊啊!!!!","zh-Hant":"啊啊!!!!"},
      {"x":463,"y":1014,"width":364,"size":32,"en":"Hisss— Hisss—","ja":"シューッ シューッ","zh-Hans":"嘶——嘶——","zh-Hant":"嘶——嘶——"},
      {"x":464,"y":1063,"width":408,"size":32,"en":"Glub glub (Still funny?)","ja":"ブクブク（まだ笑えるか？）","zh-Hans":"咕噜咕噜（还好笑吗？）","zh-Hant":"咕嚕咕嚕（還好笑嗎？）"},
      {"x":22,"y":1336,"width":413,"size":38,"en":"Glub glub glub glub\n(Don’t fuck with me again.)","ja":"ブクブクブクブク\n（もうナメた真似すんなよ）","zh-Hans":"咕噜咕噜咕噜咕噜\n（以后别再给我嘚瑟了）","zh-Hant":"咕嚕咕嚕咕嚕咕嚕\n（以後別再給我囂張了）"}
  ]},
  "0351": {"height":963.75,"mask":"masks/0351.png","original":"난 일손이 많이 느린데 이게 왜 그럴까 생각해보니까 같은 시급이면 노동력을 최소로 제공하는 것이 합리적인 것이기 때문이라는 것을 깨달았다. 헉 열심히 일하는 만큼 손해잖아? 합리적 경제인으로서 최대의 이윤을 추구하는 것은 당연한 것 너 뭐하냐? 제 가치를 높이는 중입니다 나의 굼뜸은 결과적으로 내 노동력의 가치를 더욱 높이는 일인 것이다. 나의 노동력의 가치 = 일당 ÷ 내가 한 일 씨발 진짜 너 왜 이렇게 느려터졌냐? 제가 경제학과 출신이라서요ㅎ \"당신은 어째서 열심히 일하나요?\" ██테크 ███대리입니다. 전에 말씀했다시피 위니아 물량감소로 인해 인원감축이 들어가서 현규씨도 명단에 포함되어 오후 3:02 내일부터 출근안하셔도 돼요. 급여일은 다음달 25일이구요. 그동안 수고하셨습니다.","transcript":{"en":"I’m really slow at work. I got to\nthinking about why that is. Then it hit me. For the same hourly\nwage, the rational thing to do is sell\nas little labor as possible. Wait. The harder I work,\nthe more I lose! As a rational economic agent, of course\nI seek to maximize my profit. What are you doing? I’m increasing\nmy value. In the end, my sluggishness only\nmakes my labor more valuable. Value of\nmy labor = Day’s pay ÷ Work I did For fuck’s sake, why are you so\ngoddamn slow? I majored in\neconomics, heh. “Why do you work so hard?” ██Tech ██Assistant Manager here. As I said, orders from Winia are down,\nso we’re cutting staff. Hyeongyu,\nyou’re on the list too, so 3:02 PM you’re off the roster as of tomorrow.\nPayday’s the 25th of next month.\nThanks for all your hard work.","ja":"僕はやたら仕事が遅い。\nどうしてだろうと考えてみたら 時給が同じなら、提供する労働力は\n最小限に抑えるのが合理的だからだ\nと気づいた。 はっ、頑張った分だけ\n損じゃないか！ 合理的経済人として最大限の利益を\n追求するのは当然のこと お前、何してんの？ 自分の価値を\n高めています つまり、僕ののろさは結果的に僕の\n労働力の価値をさらに高めるのだ。 僕の労働力の\n価値 = 日給 ÷ 僕の仕事量 ったく、てめえなんでこんなに\nトロいんだよ？ 経済学部出身な\nもので、へへ 「あなたはなぜ一生懸命働くのですか？」 ██テック ██代理です。 先日お話しした通り、ウィニアの\n受注減で人員削減となり、ヒョンギュ\nさんも対象に入っていますので 午後3:02 明日から出勤は結構です。\n給料日は来月25日です。\n今までお疲れ様でした。","zh-Hans":"我干活特别慢，\n我琢磨了一下这是为什么。 我才发现，时薪相同的情况下，\n尽可能少地提供劳动力，\n才是理性的选择。 啊，那不就是越卖力\n越吃亏吗？ 作为理性经济人，追求利润最大化\n是理所当然的事 你干吗呢？ 我在提升\n自身价值 所以，我的磨蹭最终反而\n提高了我劳动力的价值。 我的劳动力\n价值 = 日薪 ÷ 我干的活 妈的，你他妈怎么\n这么磨蹭啊？ 因为我是经济系\n毕业的嘛，嘿 “你为什么要努力工作呢？” ██科技 ██代理经理。 之前说过，Winia 的订单少了，\n我们要裁员，Hyeongyu，你也在名单上，\n所以 下午3:02 明天起就不用来上班了。\n下个月25号发工资。\n这段时间辛苦了。","zh-Hant":"我做事特別慢，\n仔細想想這是為什麼。 我才發現，時薪相同的情況下，\n盡可能少提供勞動力，\n才是理性的選擇。 啊，那不是越賣力\n越吃虧嗎？ 身為理性經濟人，追求利潤最大化\n是理所當然的事 你在幹嘛？ 我正在提升\n自己的價值 所以，我的慢吞吞到頭來反而\n提高了我勞動力的價值。 我的勞動力\n價值 = 日薪 ÷ 我做的工作量 幹，你他媽怎麼\n這麼慢吞吞的？ 因為我是經濟系\n畢業的啊，嘿 「你為什麼要努力工作呢？」 ██科技 ██代理經理。 之前說過，Winia 的訂單少了，\n我們要裁員，Hyeongyu，你也在名單上，\n所以 下午3:02 明天起就不用來上班了。\n下個月25號發薪水。\n這段時間辛苦了。"},"lines":[
      {"x":25,"y":50,"width":411,"size":25,"en":"I’m really slow at work. I got to\nthinking about why that is.","ja":"僕はやたら仕事が遅い。\nどうしてだろうと考えてみたら","zh-Hans":"我干活特别慢，\n我琢磨了一下这是为什么。","zh-Hant":"我做事特別慢，\n仔細想想這是為什麼。"},
      {"x":463,"y":50,"width":412,"size":25,"en":"Then it hit me. For the same hourly\nwage, the rational thing to do is sell\nas little labor as possible.","ja":"時給が同じなら、提供する労働力は\n最小限に抑えるのが合理的だからだ\nと気づいた。","zh-Hans":"我才发现，时薪相同的情况下，\n尽可能少地提供劳动力，\n才是理性的选择。","zh-Hant":"我才發現，時薪相同的情況下，\n盡可能少提供勞動力，\n才是理性的選擇。"},
      {"x":856,"y":183,"width":317,"size":23,"align":"end","en":"Wait. The harder I work,\nthe more I lose!","ja":"はっ、頑張った分だけ\n損じゃないか！","zh-Hans":"啊，那不就是越卖力\n越吃亏吗？","zh-Hant":"啊，那不是越賣力\n越吃虧嗎？"},
      {"x":25,"y":362,"width":414,"size":25,"en":"As a rational economic agent, of course\nI seek to maximize my profit.","ja":"合理的経済人として最大限の利益を\n追求するのは当然のこと","zh-Hans":"作为理性经济人，追求利润最大化\n是理所当然的事","zh-Hant":"身為理性經濟人，追求利潤最大化\n是理所當然的事"},
      {"x":32,"y":458,"width":375,"size":27,"en":"What are you doing?","ja":"お前、何してんの？","zh-Hans":"你干吗呢？","zh-Hant":"你在幹嘛？"},
      {"x":437,"y":578,"width":215,"size":25,"align":"end","en":"I’m increasing\nmy value.","ja":"自分の価値を\n高めています","zh-Hans":"我在提升\n自身价值","zh-Hant":"我正在提升\n自己的價值"},
      {"x":465,"y":362,"width":410,"size":25,"en":"In the end, my sluggishness only\nmakes my labor more valuable.","ja":"つまり、僕ののろさは結果的に僕の\n労働力の価値をさらに高めるのだ。","zh-Hans":"所以，我的磨蹭最终反而\n提高了我劳动力的价值。","zh-Hant":"所以，我的慢吞吞到頭來反而\n提高了我勞動力的價值。"},
      {"x":565,"y":475,"width":194,"size":27,"weight":700,"align":"middle","en":"Value of\nmy labor","ja":"僕の労働力の\n価値","zh-Hans":"我的劳动力\n价值","zh-Hant":"我的勞動力\n價值"},
      {"x":673,"y":515,"width":25,"size":30,"weight":700,"en":"=","ja":"=","zh-Hans":"=","zh-Hant":"="},
      {"x":783,"y":480,"width":165,"size":26,"weight":700,"align":"middle","en":"Day’s pay","ja":"日給","zh-Hans":"日薪","zh-Hant":"日薪"},
      {"x":783,"y":558,"width":166,"size":26,"weight":700,"align":"middle","en":"Work I did","ja":"僕の仕事量","zh-Hans":"我干的活","zh-Hant":"我做的工作量"},
      {"x":25,"y":670,"width":410,"size":26,"en":"For fuck’s sake, why are you so\ngoddamn slow?","ja":"ったく、てめえなんでこんなに\nトロいんだよ？","zh-Hans":"妈的，你他妈怎么\n这么磨蹭啊？","zh-Hant":"幹，你他媽怎麼\n這麼慢吞吞的？"},
      {"x":434,"y":894,"width":204,"size":24,"align":"end","en":"I majored in\neconomics, heh.","ja":"経済学部出身な\nもので、へへ","zh-Hans":"因为我是经济系\n毕业的嘛，嘿","zh-Hant":"因為我是經濟系\n畢業的啊，嘿"},
      {"x":668,"y":676,"width":409,"size":27,"weight":700,"align":"middle","en":"“Why do you work so hard?”","ja":"「あなたはなぜ一生懸命働くのですか？」","zh-Hans":"“你为什么要努力工作呢？”","zh-Hant":"「你為什麼要努力工作呢？」"},
      {"x":567,"y":765,"width":24,"size":14,"stroke":"#dcdcdc","en":"Tech","ja":"テック","zh-Hans":"科技","zh-Hant":"科技"},
      {"x":643,"y":765,"width":149,"size":14,"stroke":"#dcdcdc","en":"Assistant Manager here.","ja":"代理です。","zh-Hans":"代理经理。","zh-Hant":"代理經理。"},
      {"x":545,"y":782,"width":255,"size":15,"stroke":"#dcdcdc","en":"As I said, orders from Winia are down,\nso we’re cutting staff. Hyeongyu,\nyou’re on the list too, so","ja":"先日お話しした通り、ウィニアの\n受注減で人員削減となり、ヒョンギュ\nさんも対象に入っていますので","zh-Hans":"之前说过，Winia 的订单少了，\n我们要裁员，Hyeongyu，你也在名单上，\n所以","zh-Hant":"之前說過，Winia 的訂單少了，\n我們要裁員，Hyeongyu，你也在名單上，\n所以"},
      {"x":536,"y":843,"width":73,"size":12,"fill":"#999","stroke":"#000","en":"3:02 PM","ja":"午後3:02","zh-Hans":"下午3:02","zh-Hant":"下午3:02"},
      {"x":545,"y":875,"width":185,"size":15,"stroke":"#dcdcdc","en":"you’re off the roster as of tomorrow.\nPayday’s the 25th of next month.\nThanks for all your hard work.","ja":"明日から出勤は結構です。\n給料日は来月25日です。\n今までお疲れ様でした。","zh-Hans":"明天起就不用来上班了。\n下个月25号发工资。\n这段时间辛苦了。","zh-Hant":"明天起就不用來上班了。\n下個月25號發薪水。\n這段時間辛苦了。"}
  ]},
  "0444": {"height":952.5,"mask":"masks/0444.png","original":"자살기계 삐빅 내가 만약 일반적인 가정에서 태어나 그냥저냥 살았다면 이렇게 죽을 생각은 안 했을까 그럼 사실 내 의지는 아닌 건가 내 캐릭터의 결말은 애초에 자살이었나 난 그냥 주어진 역할을 충실히 해내고 있을 뿐일까 혹시 그간 긍정 메세지의 범람은 다 그런 반작용을 노린 속뜻은 자살하라는 속삭임이었던가 삐빅 난 사실 살고 싶은데 이 구조 속에서 죽을 수밖에 없는 운명이라 스스로를 세뇌시켜왔던걸까 사회가 주입한 명령일까 집에서 나가라고 삐빅 그럼... 삐빅 삐— 화륵 자살기계 30분 후 납골함이 배출됩니다","lines":[
      {"x":247,"y":214,"width":206,"size":22,"align":"middle","en":"Suicide Machine","ja":"自殺マシン","zh-Hans":"自杀机器","zh-Hant":"自殺機器"},
      {"x":359,"y":116,"width":80,"size":24,"angle":-12,"en":"Beep bip","ja":"ピピッ","zh-Hans":"哔哔","zh-Hant":"嗶嗶"},
      {"x":464,"y":47,"width":411,"size":24,"en":"If I’d grown up in an ordinary family and\njust muddled along, would I even have\nthought of dying like this? So is it not\nmy choice? Was my character written to\ndie by suicide all along? Am I just playing\nmy part to the letter? Was that flood of\npositive messages meant to backfire,\nsecretly whispering “Go kill yourself”?","ja":"普通の家庭に生まれてそこそこに\n暮らしてたら、こんなふうに死のうとは\n思わなかったかな。じゃあこれって本当は\n僕の意志じゃないのか。僕のキャラの結末は\n最初から自殺だったのか。僕はただ与えられた\n役を忠実に演じてるだけなのか。もしかして\nあの前向きな言葉の洪水は全部その反動を\n狙った、実は自殺しろって囁きだったのか","zh-Hans":"如果我生在一个普通家庭，过着\n还算凑合的日子，是不是就不会\n想着这样死了？那这其实不是我的\n意愿吗？我这个角色的结局从一开始\n就定了是自杀吗？我只是在忠实地\n扮演分给我的角色吗？难道之前铺天盖地\n的正能量话语都是为了激起这种反作用，\n其实是在耳边低语，叫我去自杀吗？","zh-Hant":"如果我生在一個普通家庭，過著\n還算過得去的日子，是不是就不會\n想著這樣死了？那這其實不是我的\n意願嗎？我這個角色的結局打從一開始\n就注定是自殺嗎？我只是在忠實地\n扮演分給我的角色嗎？難道之前鋪天蓋地\n的正能量話語都是為了引起這種反作用，\n其實是在耳邊低語，叫我去自殺嗎？"},
      {"x":797,"y":301,"width":80,"size":24,"angle":-12,"en":"Beep bip","ja":"ピピッ","zh-Hans":"哔哔","zh-Hant":"嗶嗶"},
      {"x":26,"y":356,"width":310,"size":22,"en":"Maybe I do want to live. Have I\nbrainwashed myself because this\nsystem leaves me no choice but to die?\nDid society plant that order in me?","ja":"本当は生きたいのに、この仕組みの中じゃ\n死ぬしかない運命だから、自分で自分を\n洗脳してきたのか。社会に刷り込まれた\n命令なのか。家から","zh-Hans":"其实我想活，可在这个体制下我注定\n只能死，所以一直在给自己洗脑吗？\n是社会给我灌输的命令吗？叫我\n从家里","zh-Hant":"其實我想活，可在這個體制下我注定\n只能死，所以一直在給自己洗腦嗎？\n是社會灌輸給我的命令嗎？叫我\n從家裡"},
      {"x":270,"y":461,"width":218,"size":22,"align":"end","en":"Get out of the house.","ja":"出ていけって","zh-Hans":"搬出去。","zh-Hant":"搬出去。"},
      {"x":31,"y":603,"width":80,"size":24,"angle":-12,"en":"Beep bip","ja":"ピピッ","zh-Hans":"哔哔","zh-Hant":"嗶嗶"},
      {"x":874,"y":356,"width":104,"size":23,"align":"end","en":"Then...","ja":"じゃあ…","zh-Hans":"那…","zh-Hant":"那…"},
      {"x":771,"y":578,"width":80,"size":24,"angle":-12,"en":"Beep bip","ja":"ピピッ","zh-Hans":"哔哔","zh-Hant":"嗶嗶"},
      {"x":60,"y":696,"width":136,"size":26,"angle":-10,"en":"Beeeeep—","ja":"ピーッ","zh-Hans":"哔——","zh-Hant":"嗶——"},
      {"x":777,"y":730,"width":91,"size":21,"en":"Fwoosh","ja":"ボッ","zh-Hans":"呼啦","zh-Hant":"呼啦"},
      {"x":661,"y":832,"width":184,"size":21,"align":"middle","en":"Suicide Machine","ja":"自殺マシン","zh-Hans":"自杀机器","zh-Hant":"自殺機器"},
      {"x":787,"y":871,"width":149,"size":17,"align":"middle","en":"Urn with ashes\nwill be dispensed\nin 30 minutes.","ja":"30分後に骨壺が\n出てきます","zh-Hans":"30分钟后将\n送出骨灰盒","zh-Hant":"30分鐘後將\n送出骨灰罈"}
  ]},
  "0461": {"height":957.5,"mask":"masks/0461.png","original":"아빠는 너무 작은 것들까지 사랑하진 말라고 하셨어 그 많은 것들이 언젠간 모두 날 울게 할 테니까. 하지만 난 아빠 말을 듣지 않는 아주아주 나쁜 아이였지... 뭘 사랑했는데? 속닥속닥 그게 너한텐 작아? 어떻게 사랑한다면서 너무 작은 것들이라고 말할 수 있지 이런 미친 싸이코패스새끼 (너 같이 차가운 가슴을 가진 사람을 살려둬선 안 돼...) 탕","lines":[
      {"x":29,"y":51,"width":406,"size":24,"en":"Dad told me not to go loving even\nthe tiniest things. There’d be so many,\nand one day they’d all make me cry.\nBut I was a very, very bad kid who\nnever listened to Dad...","ja":"父さんが言ってた。あんまり小さなもの\nまで愛するんじゃないよって。そんなに\nたくさんあったら、いつかその全部に\n泣かされるから。でも僕は父さんの言う\nことを聞かないとってもとっても悪い子でね…","zh-Hans":"爸爸说，别连那么小的东西都去爱，\n因为有那么多，总有一天每一样\n都会惹我哭。可我是个很坏很坏的\n孩子，不听爸爸的话……","zh-Hant":"爸爸說，別連那麼小的東西都去愛，\n因為有那麼多，總有一天每一樣\n都會惹我哭。可是我是個很壞很壞的\n孩子，不聽爸爸的話……"},
      {"x":440,"y":310,"width":221,"size":23,"align":"end","en":"What did you love?","ja":"何を愛したの？","zh-Hans":"你爱上什么了？","zh-Hant":"你愛上什麼了？"},
      {"x":510,"y":68,"width":279,"size":25,"en":"Whisper whisper","ja":"ひそひそ","zh-Hans":"嘀嘀咕咕","zh-Hant":"嘀嘀咕咕"},
      {"x":26,"y":362,"width":412,"size":25,"en":"That’s small to you? How can you say\nyou love them and call them tiny,\nyou fucking psychopath?","ja":"お前にとってはそれが小さいのか？\n愛してるくせに、よくも小さなもの\nなんて言えたな、このイカれたサイコ野郎","zh-Hans":"这在你眼里算小？你口口声声说爱，\n怎么能说是那么小的东西？\n你他妈的就是个疯子，变态！","zh-Hant":"這在你眼裡算小？你口口聲聲說愛，\n怎麼能說是那麼小的東西？\n你他媽的根本是個瘋子，變態！"},
      {"x":465,"y":362,"width":408,"size":25,"en":"(I can’t let someone as coldhearted\nas you live...)","ja":"（お前みたいに心の冷たい奴を\n生かしておくわけにはいかない…）","zh-Hans":"（像你这么冷血的人，\n不能让你活着……）","zh-Hant":"（像你這麼冷血的人，\n不能讓你活著……）"},
      {"x":144,"y":833,"width":116,"size":26,"align":"end","en":"BANG","ja":"パン","zh-Hans":"砰","zh-Hant":"砰"}
  ]},
  "0483": {"height":900.0,"mask":"masks/0483.png","original":"앞으로 자살유발정보를 공유하면 처벌 받는다는 게 무슨 뜻인가요? 자살유발정보 신고! 자살하는 사람은 주로 사회취약계층인데 자살률이 높아지다보니 의도치 않게 자살이 계급투쟁의 도구로 기능하게 된 것이에요 지배계급은 이대로는 위험하다고 판단했죠 그래서 우리의 기반이 흔들린다 \"너희 피지배계급에게 특정 죽음을 선택할 자유는 없다 너희에게 죽음이란 타살뿐이다.\" 2019 국민 참여 자살유발 정보 클리닝 활동 라고 공표한 것입니다 아하~ 자살예방법은 출산장려정책의 뚜껑인 거네요. 법제처 더 이상 혼자가 아닙니다 당신곁엔 1393","transcript":{"en":"What do they mean, you’ll be punished\nfor sharing content that encourages suicide? Report pro-suicide content! It’s mostly the vulnerable who die by suicide.\nAs the rate went up, suicide inadvertently\nbecame a tool of class struggle. The ruling\nclass decided it was too dangerous to let\nthis go on. So... Our foundations\nare shaking. “You, the ruled class, have no freedom to\nchoose a particular kind of death. You can\nonly be killed.” 2019 Citizen Pro-Suicide\nContent Cleanup Drive That’s what they proclaimed. Ohhh, so the Suicide Prevention Act is the lid\non the policy to boost births. Ministry of\nLegislation You’re no longer alone By your side: 1393","ja":"今後、自殺を誘発する情報を共有すると\n処罰されるって、どういうことですか？ 自殺を誘発する情報は通報を！ 自殺するのは主に社会的弱者です。\n自殺率が上がるにつれ、図らずも自殺が\n階級闘争の道具として機能し始めたんです。\n支配階級はこのままでは危険だと\n判断しました。そこで 我々の基盤が\n揺らいでいる 「お前たち被支配階級に特定の死を選ぶ\n自由はない。お前たちにとって死とは\n他殺だけだ。」 2019年 市民参加 自殺誘発\n情報 一掃運動 と宣言したのです。 なるほど〜 自殺予防法は出産奨励政策の\nフタなんですね。 法制処 もう一人じゃありません あなたのそばに 1393","zh-Hans":"以后分享诱导自杀的信息就要受罚，\n这是什么意思？ 举报诱导自杀信息！ 自杀的主要是社会弱势群体。随着\n自杀率上升，自杀无意间成了阶级\n斗争的工具。统治阶级认为，\n再这样下去就危险了。\n于是 我们的根基\n动摇了 “你们被统治阶级没有选择某种死亡的\n自由。对你们而言，死法只有一种，\n就是他杀。” 2019 全民参与 诱导自杀\n信息 清理行动 他们就这样宣布了。 啊哈～原来自杀预防法是鼓励生育政策\n的盖子啊。 法制处 你不再孤单 在你身边 1393","zh-Hant":"以後分享誘導自殺的資訊就要受罰，\n這是什麼意思？ 檢舉誘導自殺資訊！ 自殺的主要是社會弱勢族群。隨著\n自殺率上升，自殺無意間成了階級\n鬥爭的工具。統治階級認為，\n再這樣下去就危險了。\n於是 我們的根基\n動搖了 「你們被統治階級沒有選擇某種死亡的\n自由。對你們而言，死法只有一種，\n就是他殺。」 2019 全民參與 誘導自殺\n資訊 清理行動 他們就這樣宣布了。 啊哈～原來自殺預防法是鼓勵生育政策\n的蓋子啊。 法制處 你不再孤單 在你身邊 1393"},"lines":[
      {"x":27,"y":190,"width":406,"size":25,"en":"What do they mean, you’ll be punished\nfor sharing content that encourages suicide?","ja":"今後、自殺を誘発する情報を共有すると\n処罰されるって、どういうことですか？","zh-Hans":"以后分享诱导自杀的信息就要受罚，\n这是什么意思？","zh-Hant":"以後分享誘導自殺的資訊就要受罰，\n這是什麼意思？"},
      {"x":228,"y":269,"width":234,"size":17,"align":"middle","weight":700,"en":"Report pro-suicide content!","ja":"自殺を誘発する情報は通報を！","zh-Hans":"举报诱导自杀信息！","zh-Hant":"檢舉誘導自殺資訊！"},
      {"x":465,"y":186,"width":411,"size":23,"en":"It’s mostly the vulnerable who die by suicide.\nAs the rate went up, suicide inadvertently\nbecame a tool of class struggle. The ruling\nclass decided it was too dangerous to let\nthis go on. So...","ja":"自殺するのは主に社会的弱者です。\n自殺率が上がるにつれ、図らずも自殺が\n階級闘争の道具として機能し始めたんです。\n支配階級はこのままでは危険だと\n判断しました。そこで","zh-Hans":"自杀的主要是社会弱势群体。随着\n自杀率上升，自杀无意间成了阶级\n斗争的工具。统治阶级认为，\n再这样下去就危险了。\n于是","zh-Hant":"自殺的主要是社會弱勢族群。隨著\n自殺率上升，自殺無意間成了階級\n鬥爭的工具。統治階級認為，\n再這樣下去就危險了。\n於是"},
      {"x":812,"y":362,"width":123,"size":20,"align":"middle","en":"Our foundations\nare shaking.","ja":"我々の基盤が\n揺らいでいる","zh-Hans":"我们的根基\n动摇了","zh-Hant":"我們的根基\n動搖了"},
      {"x":27,"y":499,"width":410,"size":24,"en":"“You, the ruled class, have no freedom to\nchoose a particular kind of death. You can\nonly be killed.”","ja":"「お前たち被支配階級に特定の死を選ぶ\n自由はない。お前たちにとって死とは\n他殺だけだ。」","zh-Hans":"“你们被统治阶级没有选择某种死亡的\n自由。对你们而言，死法只有一种，\n就是他杀。”","zh-Hant":"「你們被統治階級沒有選擇某種死亡的\n自由。對你們而言，死法只有一種，\n就是他殺。」"},
      {"x":106,"y":615,"width":161,"size":20,"align":"middle","en":"2019 Citizen","ja":"2019年 市民参加","zh-Hans":"2019 全民参与","zh-Hant":"2019 全民參與"},
      {"x":106,"y":654,"width":161,"size":32,"weight":700,"align":"middle","en":"Pro-Suicide\nContent","ja":"自殺誘発\n情報","zh-Hans":"诱导自杀\n信息","zh-Hant":"誘導自殺\n資訊"},
      {"x":106,"y":752,"width":162,"size":22,"align":"middle","en":"Cleanup Drive","ja":"一掃運動","zh-Hans":"清理行动","zh-Hant":"清理行動"},
      {"x":439,"y":754,"width":241,"size":23,"align":"end","en":"That’s what they proclaimed.","ja":"と宣言したのです。","zh-Hans":"他们就这样宣布了。","zh-Hant":"他們就這樣宣布了。"},
      {"x":464,"y":499,"width":412,"size":24,"en":"Ohhh, so the Suicide Prevention Act is the lid\non the policy to boost births.","ja":"なるほど〜 自殺予防法は出産奨励政策の\nフタなんですね。","zh-Hans":"啊哈～原来自杀预防法是鼓励生育政策\n的盖子啊。","zh-Hant":"啊哈～原來自殺預防法是鼓勵生育政策\n的蓋子啊。"},
      {"x":876,"y":742,"width":87,"size":15,"align":"end","en":"Ministry of\nLegislation","ja":"法制処","zh-Hans":"法制处","zh-Hant":"法制處"},
      {"x":734,"y":785,"width":147,"size":14,"align":"end","weight":700,"en":"You’re no longer alone","ja":"もう一人じゃありません","zh-Hans":"你不再孤单","zh-Hant":"你不再孤單"},
      {"x":733,"y":811,"width":176,"size":22,"align":"end","en":"By your side:","ja":"あなたのそばに","zh-Hans":"在你身边","zh-Hant":"在你身邊"}
  ]},
  "0507": {"height":1289.375,"mask":"masks/0507.png","original":"난 그림을 그릴 때 살아있음을 느껴 그림이야말로 내 행복이야 그러므로 난 그림으로 평생직업을 삼아야만 해 그것이 행복한 인생을 사는 길이지 이보다 더 확신할 수가 없다고!! 안 그럼 내가 그림을 그릴 때 이렇게 행복할 리가 없어!! 헉, 너도? 나도!!! 벌떡 헉, 너도? 나도!!! 벌떡 나도야! 나도야! 나ㄷ 나도야! 나도야! 나도야! 나도야! 나도 나도야! 나도야! 나도야 나도!! 나도!! 나도!! 나도!! 한반도 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 나도!! 지구 나도!! 나도!! 나도!! 나도!! 다 닥쳐 씨발!!!","transcript":{"en":"I feel alive when I draw. Drawing is my\nhappiness. So I have to make a career of\ndrawing for the rest of my life. That’s how\nI’ll live a happy life. I couldn’t be more sure of it!!\nOtherwise there’s no way I’d be this\nhappy when I draw!! Oh, you too?\nMe too!!! JOLT Oh, you too?\nMe too!!! JOLT Me too! Me too! Me too! Me too! Me too! Me too! Me too! Me too! Me too! Me too! Me too! ME TOO!! ME TOO!! ME TOO!! ME TOO!! Korean Peninsula ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! ME TOO!! Earth ME TOO!! ME TOO!! ME TOO!! ME TOO!! SHUT THE FUCK UP, ALL OF YOU!!!","ja":"絵を描いてると生きてるって感じる。\n絵こそが僕の幸せだ。だから僕は絵を\n一生の仕事にしなきゃいけない。\nそれが幸せな人生を送る道だ。 これ以上確かなことなんかないよ!!\nじゃなきゃ絵を描いてるときにこんなに\n幸せなわけがない!! えっ、君も？\n僕も!!! ガタッ えっ、君も？\n僕も!!! ガタッ 僕もだよ！ 僕もだよ！ 僕もだよ！ 僕もだよ！ 僕もだよ！ 僕もだよ！ 僕もだよ！ 僕もだよ！ 僕もだよ！ 僕もだよ！ 僕もだよ！ 僕も!! 僕も!! 僕も!! 僕も!! 朝鮮半島 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 僕も!! 地球 僕も!! 僕も!! 僕も!! 僕も!! 全員黙れクソが!!!","zh-Hans":"画画的时候，我才觉得自己活着。\n画画就是我的幸福，所以我必须\n把画画当成一辈子的职业。\n这样才能过上幸福的人生。 我再确定不过了!!\n不然我画画的时候怎么可能\n这么幸福!! 啊，你也是？\n我也是!!! 噌 啊，你也是？\n我也是!!! 噌 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是!! 我也是!! 我也是!! 我也是!! 朝鲜半岛 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 地球 我也是!! 我也是!! 我也是!! 我也是!! 都他妈给我闭嘴!!!","zh-Hant":"畫畫時，我才覺得自己活著。\n畫畫就是我的幸福，所以我一定要\n把畫畫當成一輩子的職業。\n這樣才能過上幸福的人生。 我再確定不過了!!\n不然我畫畫的時候怎麼可能\n這麼幸福!! 咦，你也是？\n我也是!!! 唰 咦，你也是？\n我也是!!! 唰 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是！ 我也是!! 我也是!! 我也是!! 我也是!! 韓半島 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 我也是!! 地球 我也是!! 我也是!! 我也是!! 我也是!! 全都他媽的給我閉嘴!!!"},"lines":[
      {"x":27,"y":68,"width":410,"size":23,"en":"I feel alive when I draw. Drawing is my\nhappiness. So I have to make a career of\ndrawing for the rest of my life. That’s how\nI’ll live a happy life.","ja":"絵を描いてると生きてるって感じる。\n絵こそが僕の幸せだ。だから僕は絵を\n一生の仕事にしなきゃいけない。\nそれが幸せな人生を送る道だ。","zh-Hans":"画画的时候，我才觉得自己活着。\n画画就是我的幸福，所以我必须\n把画画当成一辈子的职业。\n这样才能过上幸福的人生。","zh-Hant":"畫畫時，我才覺得自己活著。\n畫畫就是我的幸福，所以我一定要\n把畫畫當成一輩子的職業。\n這樣才能過上幸福的人生。"},
      {"x":466,"y":69,"width":409,"size":23,"en":"I couldn’t be more sure of it!!\nOtherwise there’s no way I’d be this\nhappy when I draw!!","ja":"これ以上確かなことなんかないよ!!\nじゃなきゃ絵を描いてるときにこんなに\n幸せなわけがない!!","zh-Hans":"我再确定不过了!!\n不然我画画的时候怎么可能\n这么幸福!!","zh-Hant":"我再確定不過了!!\n不然我畫畫的時候怎麼可能\n這麼幸福!!"},
      {"x":317,"y":384,"width":122,"size":29,"en":"Oh, you too?\nMe too!!!","ja":"えっ、君も？\n僕も!!!","zh-Hans":"啊，你也是？\n我也是!!!","zh-Hant":"咦，你也是？\n我也是!!!"},
      {"x":211,"y":474,"width":37,"size":15,"angle":-20,"en":"JOLT","ja":"ガタッ","zh-Hans":"噌","zh-Hant":"唰"},
      {"x":754,"y":384,"width":122,"size":29,"en":"Oh, you too?\nMe too!!!","ja":"えっ、君も？\n僕も!!!","zh-Hans":"啊，你也是？\n我也是!!!","zh-Hant":"咦，你也是？\n我也是!!!"},
      {"x":648,"y":474,"width":37,"size":15,"angle":-20,"en":"JOLT","ja":"ガタッ","zh-Hans":"噌","zh-Hant":"唰"},
      {"x":102,"y":698,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":251,"y":728,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":397,"y":710,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":35,"y":794,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":330,"y":804,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":184,"y":825,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":88,"y":851,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":384,"y":863,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":239,"y":882,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":22,"y":946,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":317,"y":959,"width":102,"size":30,"clip":"M21 663H444V955H21Z","en":"Me too!","ja":"僕もだよ！","zh-Hans":"我也是！","zh-Hant":"我也是！"},
      {"x":651,"y":721,"width":191,"size":66,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":662,"y":730,"width":191,"size":66,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":672,"y":738,"width":191,"size":66,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":683,"y":747,"width":191,"size":66,"weight":700,"stroke":"#aaa","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":643,"y":803,"width":80,"size":21,"align":"middle","en":"Korean\nPeninsula","ja":"朝\n鮮\n半\n島","zh-Hans":"朝\n鲜\n半\n岛","zh-Hant":"韓\n半\n島"},
      {"x":462,"y":915,"width":136,"size":45,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":469,"y":921,"width":136,"size":45,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":476,"y":927,"width":136,"size":45,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":484,"y":933,"width":136,"size":45,"weight":700,"stroke":"#aaa","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":732,"y":908,"width":102,"size":34,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":737,"y":912,"width":102,"size":34,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":743,"y":917,"width":102,"size":34,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":748,"y":921,"width":102,"size":34,"weight":700,"stroke":"#aaa","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":29,"y":1077,"width":114,"size":40,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":35,"y":1082,"width":114,"size":40,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":42,"y":1087,"width":114,"size":40,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":48,"y":1093,"width":114,"size":40,"weight":700,"stroke":"#aaa","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":203,"y":1033,"width":191,"size":66,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":214,"y":1042,"width":191,"size":66,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":224,"y":1050,"width":191,"size":66,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":235,"y":1059,"width":191,"size":66,"weight":700,"stroke":"#aaa","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":205,"y":1145,"width":84,"size":26,"align":"middle","en":"Earth","ja":"地球","zh-Hans":"地球","zh-Hant":"地球"},
      {"x":166,"y":1231,"width":160,"size":55,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":175,"y":1238,"width":160,"size":55,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":184,"y":1245,"width":160,"size":55,"weight":700,"stroke":"none","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":192,"y":1252,"width":160,"size":55,"weight":700,"stroke":"#aaa","en":"ME TOO!!","ja":"僕も!!","zh-Hans":"我也是!!","zh-Hant":"我也是!!"},
      {"x":466,"y":1029,"width":411,"size":52,"weight":700,"en":"SHUT THE FUCK UP, ALL OF YOU!!!","ja":"全員黙れクソが!!!","zh-Hans":"都他妈给我闭嘴!!!","zh-Hant":"全都他媽的給我閉嘴!!!"}
  ]},
  "0511": {"height":954.167,"mask":"masks/0511.png","original":"혼자 고독한 싸움을 벌이다 결국 꿈을 포기하고 다른 일을 찾는 예술가들이 생기지 않도록 서로가 서로에게 버팀목이 되어주는 예술가 공동체 공동체의 일원은 오로지 자신의 작업물로만 돈을 벌어야 하고 직장을 다니는 순간 제명당한다 당신의 예술가 자격을 박탈한다 털썩 만약 도저히 생계를 유지할 수 없어 작업 외적으로 일을 해 돈을 벌 경우 그 돈은 공동체의 소유가 된다 시발 밤새 12시간 택배 하차 뛰어서 겨우 칠만원 벌었어 야호 그럼 오늘 저녁은 피자파티다~! 탓 우~~ 타다닷 공동체를 탈퇴하는 사람은 동료들의 꿈을 지켜주지 않고 짓밟고 조롱한 자로서 평생 사이버불링 당한다 징징 징징 징징 징징 징징 징징 그 뒤로 나는 핸드폰 알림소리만 들으면 호흡이 가빠졌다 누구나 예술로 먹고 살 수 있다면, 나는 결코 예대를 선택하지 않았을 것이다!","lines":[
      {"x":28,"y":50,"width":411,"size":25,"en":"An artists’ collective where we hold\neach other up so no artist ever has to\nstruggle alone, give up on their dream\nand go find another job.","ja":"孤独な戦いの末に夢を諦めて\n別の仕事を探す芸術家が出ないよう、\nお互いがお互いの支えになる\n芸術家の共同体","zh-Hans":"为了不让任何一个艺术家在孤军奋战后\n最终放弃梦想，另谋出路，\n大家彼此扶持，\n组成了一个艺术家共同体","zh-Hant":"為了不讓任何一個藝術家在孤軍奮戰後\n最終放棄夢想，另謀出路，\n大家彼此扶持，\n組成了一個藝術家共同體"},
      {"x":466,"y":49,"width":410,"size":25,"en":"Members must earn money solely from\ntheir own art. The instant they take a job,\nthey’re expelled.","ja":"メンバーは自分の作品だけで稼ぐこと。\nどこかに就職した瞬間、\n除名される","zh-Hans":"成员只能靠自己的作品挣钱，\n一旦上班，\n立即除名","zh-Hant":"成員只能靠自己的作品賺錢，\n一旦去上班，\n立刻除名"},
      {"x":654,"y":273,"width":219,"size":23,"en":"We hereby strip you\nof your status as an artist.","ja":"君の芸術家としての\n資格を剥奪する","zh-Hans":"现剥夺你的\n艺术家资格","zh-Hant":"現剝奪你的\n藝術家資格"},
      {"x":791,"y":202,"width":67,"size":20,"align":"end","en":"THUD","ja":"へなっ","zh-Hans":"扑通","zh-Hant":"撲通"},
      {"x":26,"y":361,"width":413,"size":25,"en":"If you absolutely can’t make ends meet\nand do some work outside your art,\nwhatever you earn belongs to the collective.","ja":"どうしても食べていけず、\n創作以外の仕事で稼いだ場合、\nその金は共同体のものとなる","zh-Hans":"实在活不下去，\n靠创作以外的工作挣了钱的话，\n这钱就归共同体所有","zh-Hant":"實在活不下去，\n靠創作以外的工作賺了錢的話，\n這筆錢就歸共同體所有"},
      {"x":438,"y":546,"width":213,"size":23,"align":"end","en":"Fuck. Twelve hours unloading\npackages overnight and all\nI made was 70,000 won.","ja":"クソ、一晩中12時間も\n宅配の荷下ろしして\nたったの7万ウォンだよ","zh-Hans":"妈的，通宵卸了\n12个小时的快递，\n才挣了七万韩元","zh-Hant":"幹，熬夜卸了\n12個小時的包裹，\n才賺了七萬韓元"},
      {"x":463,"y":359,"width":415,"size":26,"en":"Woohoo! Pizza party tonight, then~!","ja":"やったー 今夜はピザパーティーだ〜！","zh-Hans":"好耶，那今晚就开披萨派对啦～！","zh-Hant":"好耶，那今晚就開披薩派對啦～！"},
      {"x":540,"y":495,"width":44,"size":24,"align":"middle","en":"TAP","ja":"タッ","zh-Hans":"嗒","zh-Hant":"噠"},
      {"x":770,"y":501,"width":89,"size":23,"angle":11,"en":"Wooo~~","ja":"うお〜〜","zh-Hans":"呜呼～～","zh-Hant":"嗚呼～～"},
      {"x":745,"y":604,"width":88,"size":20,"angle":12,"en":"PATAPAT","ja":"タタタッ","zh-Hans":"哒哒哒","zh-Hant":"噠噠噠"},
      {"x":28,"y":668,"width":410,"size":25,"en":"Quit and you’ll be cyberbullied for life\nfor mocking and trampling on your fellow\nartists’ dreams instead of protecting them.","ja":"共同体を抜けた者は、仲間の夢を守らず\n踏みにじって嘲笑った者として、\n一生ネットでいじめられる","zh-Hans":"退出共同体的人，因没有守护同伴的梦想，\n反而践踏、嘲笑他们的梦想，\n将遭受一辈子的网暴","zh-Hant":"退出共同體的人，因為沒守護同伴的夢想，\n反而踐踏、嘲笑他們的夢想，\n將一輩子遭受網路霸凌"},
      {"x":257,"y":777,"width":104,"size":17,"angle":18,"en":"BZZ BZZ BZZ","ja":"ブブ ブブ ブブ","zh-Hans":"嗡嗡 嗡嗡 嗡嗡","zh-Hant":"嗡嗡 嗡嗡 嗡嗡"},
      {"x":250,"y":799,"width":104,"size":17,"angle":18,"en":"BZZ BZZ BZZ","ja":"ブブ ブブ ブブ","zh-Hans":"嗡嗡 嗡嗡 嗡嗡","zh-Hant":"嗡嗡 嗡嗡 嗡嗡"},
      {"x":440,"y":872,"width":160,"size":20,"align":"end","en":"From then on, even a\nphone notification left\nme short of breath.","ja":"それ以来、スマホの\n通知音を聞くだけで\n息が上がるようになった","zh-Hans":"从那以后，我一听到\n手机提示音，就会\n呼吸急促","zh-Hant":"從那以後，我一聽到\n手機通知聲，就會\n呼吸急促"},
      {"x":479,"y":685,"width":385,"size":25,"en":"If just anyone could make a living off art,\nI’d never have chosen to go to\nart school!","ja":"誰でも芸術で食っていけるなら、\n私は決して芸大なんか\n選ばなかった！","zh-Hans":"要是谁都能靠艺术吃饱饭，\n我绝对不会选\n艺术学院！","zh-Hant":"要是誰都能靠藝術吃飽飯，\n我絕對不會選\n藝術學院！"}
  ]},
  "0524": {"height":900.0,"mask":"masks/0524.png","original":"가끔 sns에서 누가 누구 작업을 따라했다는 글을 읽다보면 분노가 치민다 이보시오 사람들 이놈이 저의 작업을 베꼈습니다 이런 씨발!!! 아니 하필 이런 좆구린 걸 따라해서 두 배로 늘려놨네 십창놈이 !!! 죽어라 ㅋㅋ 하긴 그런 애들이 뭐","lines":[
      {"x":26,"y":174,"width":410,"size":25,"en":"Sometimes I see a post on social media\nabout who ripped off whose work, and\nI seethe.","ja":"たまにSNSで誰かが誰かの作品を\nパクったって投稿を読んでると\n腹が立つ","zh-Hans":"有时在社交平台上看到有人发帖说\n谁抄了谁的作品，我就\n火冒三丈","zh-Hant":"有時在社群網站上看到有人發文說\n誰抄了誰的作品，我就\n火冒三丈"},
      {"x":76,"y":300,"width":238,"size":22,"angle":-10,"en":"Look, everyone! This guy\ncopied my work!","ja":"皆さん、見てください\nこいつが私の作品をパクりました","zh-Hans":"各位快看，这家伙\n抄袭了我的作品","zh-Hant":"各位快看，這傢伙\n抄襲了我的作品"},
      {"x":441,"y":423,"width":139,"size":26,"align":"end","en":"Oh, FUCK!!!","ja":"クッソ!!!","zh-Hans":"我操!!!","zh-Hant":"幹他媽的!!!"},
      {"x":464,"y":177,"width":414,"size":26,"en":"Of all the shit to copy, he picks this crap\nand now there’s TWICE as much, the fucker!!!","ja":"よりによってこんなクソダサいもんを\nパクって倍にしやがって クソ野郎が!!!","zh-Hans":"抄什么不好，偏抄这种烂得要死的玩意儿，\n这下还他妈翻倍了，狗杂种!!!","zh-Hant":"抄什麼不好，偏抄這種爛到爆的東西，\n這下還他媽的變兩倍了，狗雜種!!!"},
      {"x":29,"y":490,"width":138,"size":28,"en":"Drop dead.","ja":"死ね","zh-Hans":"去死吧","zh-Hant":"去死啦"},
      {"x":879,"y":489,"width":332,"size":26,"align":"end","en":"lol yeah, people like that, I mean","ja":"ｗｗ まあ、そういう奴らってさ","zh-Hans":"哈哈 也是，那种人嘛","zh-Hant":"哈哈 也是，那種人嘛"}
  ]},
  "0525": {"height":1610.959,"mask":"masks/0525.png","original":"나는 희망이 없어. 뭔가를 해낼 기운도 없고, 내 스스로가 존나 쓸모없다는 걸 알지만 안 그런 척 연기하고 있고, 모두가 결국 날 떠날 거란 불안에 항상 시달려 그런 걸 표현했어 알아 씨발!!! 존나 식상한 거!!! 이 개새끼야!!! 촤악- 내가 이렇게 극도로 방어적이고 하아... 민감한 것도 존나 뻔하고 식상하지? 알아... 안다고 씹새끼야!!!! 빡!! 쿠당탕 미안. 이런 내가 나도 좆같다고... 좆같네 씨발!!!! 꽈직 후우... 나도 알아","lines":[
      {"x":23,"y":72,"width":415,"size":26,"en":"I’ve got no hope. No energy to get\nanything done. I know how fucking\nuseless I am,","ja":"希望もない。何かをやり遂げる\n気力もない。自分がクソほど\n役立たずだってわかってるけど","zh-Hans":"我没有希望，也没力气去做成\n什么事。我知道自己他妈的\n有多没用，可我","zh-Hant":"我沒有希望，也沒力氣去做成\n什麼事。我知道自己他媽的\n有多沒用，可我"},
      {"x":466,"y":69,"width":411,"size":23,"en":"but I pretend I’m fine. I’m always scared\nthat sooner or later everyone’s going to\nleave me.","ja":"平気なふりしてるし、\n結局みんな離れていくんじゃないかって\nずっと不安だ","zh-Hans":"一直在装作不是这样，整天提心吊胆，\n怕到头来所有人都会\n离开我","zh-Hant":"一直裝作不是這樣，整天提心吊膽，\n怕到頭來所有人都會\n離開我"},
      {"x":620,"y":325,"width":297,"size":24,"align":"middle","en":"That’s what I tried to express.","ja":"そういうのを表現したんだ","zh-Hans":"我表达的就是这些","zh-Hant":"我表達的就是這些"},
      {"x":26,"y":387,"width":407,"size":29,"weight":600,"en":"I fucking KNOW!!!\nIt’s such a fucking cliché!!!","ja":"わかってるよクソッ!!!\nクソほどありきたりだって!!!","zh-Hans":"我他妈知道!!!\n都他妈烂大街了!!!","zh-Hant":"我他媽知道啦!!!\n老掉牙了嘛，幹!!!"},
      {"x":467,"y":402,"width":403,"size":49,"weight":700,"en":"You son of a bitch!!!","ja":"このクソ野郎が!!!","zh-Hans":"你个狗杂种!!!","zh-Hant":"你這狗娘養的!!!"},
      {"x":680,"y":479,"width":114,"size":28,"align":"end","en":"SWISH—","ja":"シュバッ","zh-Hans":"唰——","zh-Hant":"唰——"},
      {"x":23,"y":697,"width":415,"size":26,"en":"And the way I get so defensive","ja":"俺がこんなにムキになって自分を守って、","zh-Hans":"我防备心这么重","zh-Hant":"我防衛心這麼重"},
      {"x":355,"y":825,"width":86,"size":26,"angle":15,"en":"Sigh...","ja":"はぁ…","zh-Hans":"唉……","zh-Hant":"唉……"},
      {"x":466,"y":696,"width":414,"size":25,"en":"and touchy, that’s fucking predictable\nand clichéd too, right? I know...","ja":"いちいち過敏なのもクソほどベタで\nありきたりだろ？ わかってる…","zh-Hans":"又这么敏感，也他妈一猜就中，\n老掉牙了吧？我知道……","zh-Hant":"又這麼敏感，也他媽的一猜就中，\n老掉牙了吧？我知道……"},
      {"x":24,"y":1025,"width":414,"size":43,"weight":700,"en":"I KNOW, motherfucker!!!!","ja":"わかってるっつってんだよクソ野郎!!!!","zh-Hans":"老子说了我知道，狗杂种!!!!","zh-Hant":"就說我知道了，幹你娘!!!!"},
      {"x":279,"y":1124,"width":116,"size":44,"angle":-27,"weight":900,"en":"POW!!","ja":"バキッ!!","zh-Hans":"砰!!","zh-Hant":"砰!!"},
      {"x":27,"y":1259,"width":88,"size":25,"angle":-13,"en":"CRASH","ja":"ガシャーン","zh-Hans":"哐当","zh-Hant":"哐啷"},
      {"x":466,"y":1010,"width":414,"size":26,"en":"Sorry. I fucking hate being like this, too...","ja":"ごめん。こんな自分が俺もクソ嫌なんだよ…","zh-Hans":"对不起。我他妈也讨厌这样的自己啊……","zh-Hant":"對不起。我他媽的也討厭這樣的自己啊……"},
      {"x":436,"y":1342,"width":363,"size":48,"weight":700,"align":"end","en":"I fucking HATE it!!!!","ja":"嫌になるぜクソッ!!!!","zh-Hans":"真他妈恶心，操!!!!","zh-Hant":"有夠他媽的噁心，幹!!!!"},
      {"x":278,"y":1516,"width":136,"size":42,"angle":-14,"weight":700,"en":"CRUNCH","ja":"グシャッ","zh-Hans":"咔嚓","zh-Hant":"喀嚓"},
      {"x":483,"y":1333,"width":108,"size":36,"en":"Phew...","ja":"ふう…","zh-Hans":"呼……","zh-Hant":"呼……"},
      {"x":879,"y":1575,"width":205,"size":30,"align":"end","en":"I know, too.","ja":"俺もわかってる","zh-Hans":"我也知道","zh-Hant":"我也知道"}
  ]},
  "0536": {"height":900.0,"mask":"masks/0536.png","original":"내 그림으로 마음에 상처를 가진 사람들을 치유해주고 앆!!! 앆!!! 앆!!! 앆!!!","lines":[
      {"x":26,"y":189,"width":410,"size":24,"en":"I want my art to heal people’s\nwounded hearts and—","ja":"僕の絵で心に傷を負った人たちを\n癒して、それから","zh-Hans":"我想用我的画治愈那些内心\n受过伤的人，然后","zh-Hant":"我想用我的畫治癒那些內心\n受過傷的人，然後"},
      {"x":331,"y":254,"width":171,"size":69,"align":"middle","weight":700,"angle":-9,"en":"AGH!!!","ja":"ぎゃっ!!!","zh-Hans":"啊!!!","zh-Hant":"啊!!!"},
      {"x":692,"y":402,"width":160,"size":69,"align":"middle","weight":700,"angle":22,"en":"AGH!!!","ja":"ぎゃっ!!!","zh-Hans":"啊!!!","zh-Hant":"啊!!!"},
      {"x":165,"y":570,"width":153,"size":69,"align":"middle","weight":700,"angle":-45,"en":"AGH!!!","ja":"ぎゃっ!!!","zh-Hans":"啊!!!","zh-Hant":"啊!!!"},
      {"x":804,"y":553,"width":146,"size":69,"align":"middle","weight":700,"angle":0,"en":"AGH!!!","ja":"ぎゃっ!!!","zh-Hans":"啊!!!","zh-Hant":"啊!!!"}
  ]},
  "0568": {"height":956.667,"mask":"masks/0568.png","original":"제가 글을 쓰는 목적은 좌절된 욕망의 승화에 있죠 그럼 독자들은 그동안 작가님의 자위행위를 감상해온 것이라는 말인가요..? 우웩! 탕! 탕! 탕! 탕! 탕! 탕! 탕! 탕! 탕! 탕!탕!탕!탕!탕!탕!탕!탕!탕!탕!탕!탕!","lines":[
      {"x":28,"y":55,"width":410,"size":26,"en":"I write to sublimate my\nfrustrated desires.","ja":"私が書く目的は、満たされない\n欲望を昇華させることです","zh-Hans":"我写作的目的，就是要升华\n那些未能满足的欲望。","zh-Hant":"我寫作的目的，就是要昇華\n那些未能滿足的慾望。"},
      {"x":466,"y":55,"width":410,"size":26,"en":"So all this time, your readers\nhave been watching you\nmasturbate..?","ja":"では読者は今まで先生の\n自慰行為を鑑賞してきたと\nいうことですか…？","zh-Hans":"那您的意思是，读者一直以来\n欣赏的都是您自慰的过程\n吗……？","zh-Hant":"那您的意思是，讀者一直以來\n欣賞的都是您自慰的過程\n嗎……？"},
      {"x":435,"y":366,"width":102,"size":26,"align":"end","en":"HURK!","ja":"オエッ！","zh-Hans":"呕！","zh-Hant":"嘔！"},
      {"x":497,"y":393,"width":59,"size":29,"align":"middle","en":"BAM!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":670,"y":421,"width":59,"size":29,"align":"middle","en":"BAM!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":499,"y":473,"width":59,"size":29,"align":"middle","en":"BAM!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":695,"y":485,"width":59,"size":29,"align":"middle","en":"BAM!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":734,"y":527,"width":59,"size":29,"align":"middle","en":"BAM!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":497,"y":534,"width":59,"size":29,"align":"middle","en":"BAM!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":705,"y":565,"width":59,"size":29,"align":"middle","en":"BAM!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":744,"y":607,"width":59,"size":29,"align":"middle","en":"BAM!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":507,"y":614,"width":59,"size":29,"align":"middle","en":"BAM!","ja":"パン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":25,"y":670,"width":415,"size":23,"en":"BAM!BAM!BAM!BAM!BAM!BAM!BAM!BAM!BAM!BAM!BAM!BAM!","ja":"パン！パン！パン！パン！パン！パン！パン！パン！パン！パン！パン！パン！","zh-Hans":"砰！砰！砰！砰！砰！砰！砰！砰！砰！砰！砰！砰！","zh-Hant":"砰！砰！砰！砰！砰！砰！砰！砰！砰！砰！砰！砰！"}
  ]},
  "0574": {"height":702.5,"mask":"masks/0574.png","original":"야 갑자기 뜬금없이 이런 얘기해서 미안한데 예전에 내가 니 작업 좋다고 한 거 취소해주라 그땐 좆도 모르면서 지껄인 거야 지나보니까 알겠더라 나 안목 개빻았었음ㅋㅋㅋ 암튼 쪽팔리니까 기억에서 지워줘라 ㅋㅋㅋㅋㅋㅋ 솔직히 내가 아직도 이런 거 좋아할 거라고 생각하진 않았지? 나도 성장은 한다고ㅋㅋ 허 참! 내가 이런걸ㅋㅋㅋㅋㅋㅋㅋ 씨발 타임머신 타고 돌아가서 그때의 나를 총으로 쏴죽여버려ㅋㅋ","lines":[
      {"x":26,"y":72,"width":410,"size":24,"en":"Hey, sorry this is so out of the blue,\nbut remember when I said I liked your work?\nLet me take that back.","ja":"なあ、いきなりこんな話して悪いけど\n前にお前の作品いいって言ったの、\nあれ取り消させて","zh-Hans":"哎，不好意思啊，突然说这个。\n以前我说喜欢你的作品，\n那话你就当我没说过吧","zh-Hant":"欸，抱歉啊，突然說這個。\n以前我說喜歡你的作品，\n那句話就當我沒說過吧"},
      {"x":467,"y":74,"width":409,"size":25,"en":"I was talking out of my ass. I didn’t know\nshit back then. Looking back, man, my\ntaste was fucking awful lol","ja":"あの頃はクソほどもわかってねえのに\nほざいてたわ。今ならわかる、俺って\n見る目クッソなかったわwww","zh-Hans":"那时我屁都不懂就在那儿瞎逼逼，\n现在回头一看才知道，\n我那会儿眼光真他妈烂哈哈哈","zh-Hant":"那時我屁都不懂就在那邊瞎扯，\n現在回頭看才知道，\n我那時眼光真他媽爛哈哈哈"},
      {"x":40,"y":384,"width":395,"size":23,"en":"Anyway, it’s embarrassing. Forget I said it\nhahahaha","ja":"とにかく、恥ずいから記憶から\n消しといてくれwwwwww","zh-Hans":"总之，太丢人了，你就从记忆里\n删了吧哈哈哈哈哈哈","zh-Hant":"總之，太丟臉了，你就從記憶裡\n刪掉吧哈哈哈哈哈哈"},
      {"x":24,"y":611,"width":414,"size":23,"en":"You didn’t really think I’d still like this\nstuff, did you? I grow as a person too lol","ja":"まさか俺がまだこういうの好きだと\n思ってなかったよな？ 俺だって成長するわww","zh-Hans":"你不会真以为我现在还喜欢这种东西吧？\n我也是会成长的啊哈哈","zh-Hant":"你不會真以為我現在還喜歡這種東西吧？\n我也是會成長的啊哈哈"},
      {"x":476,"y":386,"width":399,"size":25,"en":"Man! Me, into THIS? Hahahaha","ja":"いやはや！ 俺がこんなのをwwwwwww","zh-Hans":"哎哟！我居然会喜欢这种哈哈哈哈哈哈哈","zh-Hant":"哎唷！我居然會喜歡這種哈哈哈哈哈哈哈"},
      {"x":495,"y":609,"width":382,"size":24,"en":"Fuck, get a time machine, go back\nand shoot my past self dead lol","ja":"クソッ、タイムマシンで戻って\nあの頃の俺を撃ち殺してくれよww","zh-Hans":"妈的，坐时光机回去\n一枪崩了那时候的我吧哈哈","zh-Hant":"幹，搭時光機回去\n一槍斃了那時候的我吧哈哈"}
  ]},
  "0674": {"height":685.0,"mask":"masks/0674.png","original":"울고 싶으면 맘껏 울어도 돼 너네 집에 가서 랄라랄라랄라 랄라랄라랄라 랄라랄라라 랄라랄라라 랄라랄","lines":[
      {"x":435,"y":77,"width":401,"size":30,"align":"end","en":"If you feel like crying, let it all out.","ja":"泣きたいなら思いっきり泣いていいよ","zh-Hans":"想哭就尽情哭吧","zh-Hant":"想哭就盡情哭吧"},
      {"x":875,"y":78,"width":206,"size":32,"align":"end","en":"At your place.","ja":"自分んちでね","zh-Hans":"回你自己家哭","zh-Hant":"回你自己家哭"},
      {"x":29,"y":390,"width":403,"size":33,"en":"La la la la la la  La la la la la la","ja":"ララララララ ララララララ","zh-Hans":"啦啦啦啦啦啦 啦啦啦啦啦啦","zh-Hant":"啦啦啦啦啦啦 啦啦啦啦啦啦"},
      {"x":468,"y":390,"width":432,"size":35,"en":"La la la la la  La la la la la  La la la","ja":"ラララララ ラララララ ラララ","zh-Hans":"啦啦啦啦啦 啦啦啦啦啦 啦啦啦","zh-Hant":"啦啦啦啦啦 啦啦啦啦啦 啦啦啦"}
  ]},
  "0155": {"height":900.0,"mask":"masks/0155.png","original":"작은 장점이라도 찾아내 매일 스스로에게 칭찬 한마디를 해봐. 칭찬 한마디가 하나씩 쌓여 언젠가는 네가 원하는 가치 있는 사람이 되어있을 거야 그것도 저에겐 별로 효과가 없는 거 같아요... 뭐 얼마나 대단한 사람이 되고 싶은건데 그럼 그 정도가 니 최대인 건가보지 트집 잡냐 씹새야? 무슨 밥 먹는 상상한다고 배가 불러지는 소리 하고 있어 뒤질라고ㅋㅋ 아 이새끼 웃기네","lines":[
      {"x":28,"y":180,"width":406,"size":24,"en":"Find one good thing about yourself, however\nsmall, and praise yourself for it every day.\nThose little compliments add up. One day\nyou’ll be the person of worth you want to be.","ja":"どんな小さな長所でもいいから見つけて、\n毎日ひと言、自分を褒めてみなよ。\nそのひと言が積み重なって、いつか君が\nなりたいと思う価値ある人間になれるよ","zh-Hans":"找找自己的优点，再小也行，\n每天夸自己一句。这样一句句积累下来，\n总有一天，你就能成为你想成为的那种\n有价值的人。","zh-Hant":"找找自己的優點，再小也行，\n每天誇自己一句。這樣一句句累積下來，\n總有一天，你就能成為你想成為的那種\n有價值的人。"},
      {"x":466,"y":181,"width":408,"size":25,"en":"That doesn’t seem to do much for me\neither…","ja":"それも僕にはあまり効果がない\nみたいです…","zh-Hans":"那个对我好像也不怎么管用……","zh-Hant":"那個對我好像也沒什麼用……"},
      {"x":27,"y":491,"width":407,"size":25,"en":"Well, how fucking great do you want to be?\nMaybe that’s as good as you get, then.\nYou picking a fight, asshole?","ja":"どんだけご立派な人間になりてえんだよ。\nじゃあその程度がお前の限界なんだろ。\nイチャモンつけてんのか、クソ野郎？","zh-Hans":"你是想当多了不起的人啊？\n那看来你顶多也就这样了呗。\n找碴是吧，傻逼？","zh-Hant":"你是想當多了不起的人啊？\n那看來你頂多也就這樣了嘛。\n找碴是不是，混帳東西？"},
      {"x":466,"y":491,"width":408,"size":24,"en":"That’s like saying you’ll get full just imagining\na meal. You got a fucking death wish? Haha,\nthis asshole cracks me up.","ja":"飯食うとこ想像したら腹が膨れるみてえな\nこと言ってんじゃねえよ。死にてえのかよww\nあーこいつウケるわ","zh-Hans":"说什么屁话呢，光想象自己在吃饭就能饱啊？\n找死是吧哈哈，\n妈的这货真逗。","zh-Hant":"講什麼屁話，光想像自己在吃飯就會飽喔？\n找死是不是哈哈，\n幹，這傢伙真好笑。"}
  ]},
  "0458": {"height":900.0,"mask":"masks/0458.png","original":"와 어쩜 쟤는 딱 보면 정말 사랑 받고 자란 티가 나 지네 집 화목하다고 자랑하는 것도 아니고 씨발로미 건강한 정신 뽐내냐고 좆 같은 새끼가 어릴 때부터 사랑을 너무 많이 받아서 소중한 줄도 모르고 아무데나 펑펑 쓸 수 있는 거지 우린 우리 쓸 것도 없는데 누군 사랑 받기 싫어서 안 받고 자란 줄 아나 일부러 우리 상대적 박탈감 느끼라고 그러는 거지 저 씹새끼 죽이자","lines":[
      {"x":30,"y":174,"width":405,"size":26,"en":"Wow, one look and you can tell they\ngrew up loved.","ja":"わあ、あの子って見るからに愛されて\n育ったって感じだね","zh-Hans":"哇，那人真是一看就知道\n是被爱着长大的","zh-Hant":"哇，那個人真是一看就知道\n是被愛著長大的"},
      {"x":465,"y":174,"width":398,"size":25,"en":"Showing off that happy family\nor what? Asshole.","ja":"家庭円満アピールかよ、\nあのクソ野郎","zh-Hans":"搞得跟炫耀自己家庭和睦似的，\n狗日的","zh-Hant":"是在炫耀自己家庭和樂喔，\n他媽的"},
      {"x":740,"y":243,"width":137,"size":24,"en":"Flaunting that\nmental health,\nthe fucking prick.","ja":"メンタルの健康\n自慢かよ、\nクソが","zh-Hans":"显摆自己\n心理健康呢，\n狗东西","zh-Hant":"在臭屁自己\n心理健康喔，\n死王八蛋"},
      {"x":28,"y":485,"width":402,"size":25,"en":"They got so much love growing up they don’t\nknow how precious it is. They can throw it\naround like it’s nothing. We don’t even have\nenough for ourselves.","ja":"ガキの頃から愛されすぎて、愛のありがたみも\nわからず、どこにでも惜しげもなく\nばらまけるんだよ。こっちは自分の分も\nないのに","zh-Hans":"从小得到的爱太多，不知道有多珍贵，\n才能随便到处挥霍啊。\n我们连自己用的都没有。","zh-Hant":"從小得到的愛太多，不知道有多珍貴，\n才能隨便到處揮霍啊。\n我們連自己用的都沒有。"},
      {"x":466,"y":485,"width":408,"size":25,"en":"Like we grew up unloved by choice. That\nasshole’s deliberately making us feel a\nsense of relative deprivation.","ja":"こっちは愛されたくなくて愛されずに育ったと\nでも思ってんのか。わざと俺らに相対的\n剥奪感を味わわせてんだよ、あのクソ野郎","zh-Hans":"以为我们从小没人爱是因为不想被爱吗？\n那狗东西就是故意要让我们\n产生相对剥夺感。","zh-Hant":"以為我們從小沒人愛是因為不想被愛嗎？\n那個渾蛋就是故意要讓我們\n產生相對剝奪感。"},
      {"x":838,"y":699,"width":78,"size":20,"align":"middle","en":"Let’s kill\nthem.","ja":"殺そうぜ","zh-Hans":"弄死他","zh-Hant":"宰了他"}
  ]},
  "1096": {"height":900.0,"mask":"masks/1096.png","original":"너가 요즘 슬럼프인 거 같아서 긁어온 글이야 나는 글을 잘 쓰거나 쉽게 쓰는 사람, 놀라운 재능을 가지고 있고, 항상 특별한 글을 쓰는 사람을 작가라고 생각하지 않는다. 작가란 희망이 없을 때조차 자신의 글이 어떤 약속도 보여주지 않을 때조차 어쨌든 계속해서 글을 쓰는 사람이다. 천재들에게 작가라는 칭호는 비하의 의미라는 말인가? 천재가 아닌 사람에게도 비하의 의미지","lines":[
      {"x":26,"y":177,"width":410,"size":25,"en":"You seem to be in a slump lately,\nso I copied this for you.","ja":"最近スランプみたいだから、\nこれコピペしてきたよ","zh-Hans":"看你最近好像陷入瓶颈了，\n就给你复制了这段话。","zh-Hant":"看你最近好像遇到瓶頸了，\n就幫你複製了這段話。"},
      {"x":464,"y":176,"width":413,"size":24,"en":"To me, a writer isn’t someone who writes\nwell or effortlessly, someone with an\nextraordinary gift who always writes\nsomething special. A writer is someone\nwho keeps writing anyway, even when\nthere’s no hope, even when their writing\nshows no promise at all.","ja":"私が作家と呼ぶのは、文章を巧みに、\nあるいはすらすらと書く人、驚くほどの\n才能に恵まれ、いつも特別な文章を書く人の\nことではない。希望がないときも、\n自分の文章に何の可能性も見いだせない\nときも、それでも書き続ける人のことだ。","zh-Hans":"在我看来，作家并不是指文笔好或是\n写起来毫不费力的人，也不是指才华惊人、\n总能写出与众不同的文章的人。\n所谓作家，就是哪怕看不到希望，\n哪怕自己的文字看不出一点前途，\n也依然不停写下去的人。","zh-Hant":"在我看來，作家並不是指文筆好或是\n寫起來毫不費力的人，也不是指才華驚人、\n總能寫出與眾不同的文章的人。\n所謂作家，就是哪怕看不到希望，\n哪怕自己的文字看不出一點前途，\n也依然不停寫下去的人。"},
      {"x":26,"y":488,"width":409,"size":25,"en":"So calling a genius a writer\nis an insult?","ja":"じゃあ天才にとって「作家」ってのは\n蔑称ってことか？","zh-Hans":"这么说，管天才叫“作家”\n是在贬低他们？","zh-Hant":"這麼說，叫天才「作家」\n是在貶低他們？"},
      {"x":464,"y":486,"width":413,"size":24,"en":"It’s an insult to non-geniuses too.","ja":"天才じゃない人にとっても蔑称だよ","zh-Hans":"对不是天才的人来说也是贬低啊。","zh-Hant":"對不是天才的人來說也是貶低啊。"}
  ]},
  "1225": {"height":900.0,"mask":"masks/1225.png","original":"<습관이 답이다>의 저자 토마스 C. 콜리에 따르면 가난한 사람들 중 96%가 부정적이고 해로운 사람들과 어울려 지내는 습관이 있다고 하네요 나쁜습관 사회 자본을 부자들이 독점한다는 사실에 가난한 사람들이 죄책감을 느껴야 한다는 말이죠 말을 좆같이 한다구요? 구조적 개혁을 위해서는 부자들을 설득하는 것보다는 가난한 사람들을 빡치게 만드는 것이 훨씬 쉽기 때문입니다","lines":[
      {"x":28,"y":185,"width":410,"size":25,"en":"Thomas C. Corley, author of Change Your\nHabits, Change Your Life, says 96% of poor\npeople make a habit of hanging out with\nnegative, toxic people.","ja":"『習慣が答えだ』の著者トーマス・C・\nコーリーによると、貧しい人の96％は\n後ろ向きで有害な人たちと付き合う\n習慣があるそうです","zh-Hans":"据《习惯就是答案》的作者托马斯·C·科利说，\n96%的穷人都有个习惯，\n就是跟消极又有害的人混在一起。","zh-Hant":"據《習慣就是答案》的作者湯瑪斯・C・柯利說，\n96%的窮人都有個習慣，\n就是跟消極又有害的人混在一起。"},
      {"x":236,"y":336,"width":86,"size":19,"align":"middle","angle":-16,"en":"Bad Habits","ja":"悪い習慣","zh-Hans":"坏习惯","zh-Hant":"壞習慣"},
      {"x":464,"y":186,"width":411,"size":25,"en":"In other words, the poor should feel guilty\nabout the fact that the rich have a monopoly\non social capital.","ja":"つまり、金持ちが社会関係資本を独占して\nいることに、貧しい人たちが罪悪感を\n抱くべきだということです","zh-Hans":"也就是说，富人垄断了社会资本，\n穷人应该为此感到内疚。","zh-Hant":"也就是說，富人壟斷了社會資本，\n窮人應該為此感到內疚。"},
      {"x":26,"y":496,"width":410,"size":27,"en":"Why put it like such an asshole, you ask?","ja":"なんでそんなクソみたいな言い方をするかって？","zh-Hans":"您问我说话怎么这么他妈的难听？","zh-Hant":"您問我講話怎麼這麼他媽的難聽？"},
      {"x":463,"y":494,"width":413,"size":25,"en":"Because if you want structural reform,\nit’s a hell of a lot easier to piss off the poor\nthan to talk the rich into it.","ja":"構造改革をするには、金持ちを説得するより\n貧しい人たちをブチ切れさせるほうが\nずっと簡単だからです","zh-Hans":"因为要搞结构性改革，\n把穷人惹毛可比说服富人\n容易多了。","zh-Hant":"因為要推動結構性改革，\n惹毛窮人可比說服富人\n容易多了。"}
  ]},
  "1088": {"height":900.0,"mask":"masks/1088.png","original":"예술을 종교로 생각하면 이해되는 지점들이 많다. 아무 공통점도 없이 단지 예술을 한다는 이유만으로 서로 동질감을 느낀다는 거나 작가님~ 비참한 처지를 긍정적으로 받아들인다는 거 예술가에게 쓸모없는 경험이란 없다 우열이 없다는 생각 다름이 있을 뿐.. 내세관. 자기가 하는 것에 숭고한 목적이 있다고 생각하는 것 작품을 남김으로써 사람들 사이에 영원히 살아가..","lines":[
      {"x":26,"y":178,"width":411,"size":25,"en":"A lot makes sense if you think of art as\na religion. Like how people with nothing\nin common feel a bond just because\nthey both make art.","ja":"芸術を宗教だと考えると、いろいろ\n腑に落ちる。何の共通点もないのに、\n芸術をやっているというだけで\n仲間意識が芽生えたり。","zh-Hans":"把艺术当成宗教，很多事就说得通了。\n比如明明毫无共同点，\n却只因都是搞艺术的，\n就觉得彼此是同类。","zh-Hant":"把藝術當成宗教，很多事就說得通了。\n比如明明毫無共通點，\n卻只因為都是搞藝術的，\n就覺得彼此是同類。"},
      {"x":437,"y":438,"width":117,"size":25,"align":"end","en":"Maestro~","ja":"先生〜","zh-Hans":"老师～","zh-Hant":"老師～"},
      {"x":465,"y":180,"width":409,"size":25,"en":"Or how they see the bright side\nof their own misery.","ja":"悲惨な境遇を前向きに\n受け止めたり。","zh-Hans":"再比如，能积极看待\n自己的悲惨处境。","zh-Hant":"又比如，能正面看待\n自己的悲慘處境。"},
      {"x":756,"y":342,"width":119,"size":25,"en":"No experience\nis ever wasted\non an artist.","ja":"芸術家に\nとって\n無駄な経験は\nない","zh-Hans":"对艺术家\n来说，没有\n白费的\n经历","zh-Hant":"對藝術家\n來說，沒有\n白費的\n經歷"},
      {"x":27,"y":492,"width":405,"size":25,"en":"The belief that no one is better or worse.","ja":"優劣はないという考え方。","zh-Hans":"认为没有高下之分。","zh-Hant":"認為沒有高下之分。"},
      {"x":195,"y":747,"width":241,"size":25,"en":"Just different..","ja":"違いがあるだけ..","zh-Hans":"只是不同而已..","zh-Hant":"只是不同而已.."},
      {"x":466,"y":492,"width":408,"size":25,"en":"The afterlife. The belief that what they\ndo serves a higher purpose.","ja":"来世観。自分のしていることには\n崇高な目的があると考えること。","zh-Hans":"来世观。相信自己做的事\n有着崇高的目的。","zh-Hant":"來世觀。相信自己做的事\n有著崇高的目的。"},
      {"x":676,"y":679,"width":199,"size":25,"en":"The work I leave\nbehind will let me live\non among you forever..","ja":"作品を残すことで\n人々の中で永遠に\n生き続ける..","zh-Hans":"留下作品，\n就能永远活在\n人们中间..","zh-Hant":"留下作品，\n就能永遠活在\n人們之間.."}
  ]},
  "1363": {"transcript":{"en":"※ Living Cost Aid for Displaced Artists Who Voluntarily Return Their Artist Pass art art • To curb former artists’ encroachment on art and prevent chaos in the arts, artists slated for replacement by AI are encouraged to voluntarily return their Artist Pass. • Artists on the verge of being replaced by AI who voluntarily return their Artist Pass will receive one Former Artist Welfare Card preloaded with ₩100,000 (once only). Former Artist Welfare Card ₩100,000 ^^/ The Culture Ministry helps you voluntarily return your Artist Pass. ^^/","ja":"※代替される芸術家の芸術家パス自主返納者への生活費支援 art art • 元芸術家による芸術への侵害を減らすため、AIに代替される予定の芸術家に芸術家パスの自主返納を促し、芸術界の混乱を防止 • AIによる代替が目前の芸術家が芸術家パスを自主返納した場合、10万ウォン分をチャージした元芸術家福祉カードを1枚支給（1回限り） 元芸術家福祉カード 10万ウォン ^^/ 文化体育観光部が芸術家パスの自主返納をお手伝いします ^^/","zh-Hans":"※被替代艺术家自愿交回艺术家通行证生活费补助 art art • 为减少前艺术家对艺术的侵害，鼓励即将被AI替代的艺术工作者自愿交回艺术家通行证，防止艺术界陷入混乱 • 即将被AI替代的艺术家若自愿交回艺术家通行证，可获发一张已充值10万韩元的前艺术家福利卡（仅限一次） 前艺术家福利卡 10万韩元 ^^/ 文化体育观光部助您自愿交回艺术家通行证 ^^/","zh-Hant":"※遭取代藝術家自願繳回藝術家通行證生活費補助 art art • 為減少前藝術家對藝術的侵害，鼓勵即將被AI取代的藝文工作者自願繳回藝術家通行證，避免藝術界陷入混亂 • 即將被AI取代的藝術家若自願繳回藝術家通行證，可獲發一張已儲值10萬韓元的前藝術家福利卡（限領一次） 前藝術家福利卡 10萬韓元 ^^/ 文化體育觀光部助您自願繳回藝術家通行證 ^^/"},"height":900.0,"mask":"masks/1363.png","original":"※피대체 예술가 예술인패스 자진반납자 생활비 지원 art art • 전(前)예술가의 예술 침해를 줄이기 위해, AI로 대체 예정인 예술인들의 예술인패스 자진반납을 유도하여 예술계의 혼란 예방 • AI로 대체 임박인 예술가가 예술인패스를 자진반납 할 경우, 10만원이 충전된 전(前)예술인복지카드 1매를 지급(1회한정) 전(前)예술인복지카드 10만원 ^^/ 문체부가 예술인패스 자진반납을 돕습니다 ^^/","lines":[
      {"x":235,"y":190,"width":403,"size":31,"align":"middle","weight":600,"en":"※ Living Cost Aid for Displaced Artists\nWho Voluntarily Return Their Artist Pass","ja":"※代替される芸術家の芸術家パス\n自主返納者への生活費支援","zh-Hans":"※被替代艺术家自愿交回\n艺术家通行证生活费补助","zh-Hant":"※遭取代藝術家自願繳回\n藝術家通行證生活費補助"},
      {"x":465,"y":182,"width":401,"size":26,"en":"• To curb former artists’ encroachment on\nart and prevent chaos in the arts, artists\nslated for replacement by AI are encouraged\nto voluntarily return their Artist Pass.","ja":"• 元芸術家による芸術への侵害を減らす\nため、AIに代替される予定の芸術家に\n芸術家パスの自主返納を促し、\n芸術界の混乱を防止","zh-Hans":"• 为减少前艺术家对艺术的侵害，\n鼓励即将被AI替代的艺术工作者\n自愿交回艺术家通行证，\n防止艺术界陷入混乱","zh-Hant":"• 為減少前藝術家對藝術的侵害，\n鼓勵即將被AI取代的藝文工作者\n自願繳回藝術家通行證，\n避免藝術界陷入混亂"},
      {"x":37,"y":484,"width":400,"size":24,"en":"• Artists on the verge of being replaced by AI\nwho voluntarily return their Artist Pass will\nreceive one Former Artist Welfare Card\npreloaded with ₩100,000 (once only).","ja":"• AIによる代替が目前の芸術家が\n芸術家パスを自主返納した場合、\n10万ウォン分をチャージした元芸術家\n福祉カードを1枚支給（1回限り）","zh-Hans":"• 即将被AI替代的艺术家若自愿\n交回艺术家通行证，可获发一张\n已充值10万韩元的前艺术家福利卡\n（仅限一次）","zh-Hant":"• 即將被AI取代的藝術家若自願\n繳回藝術家通行證，可獲發一張\n已儲值10萬韓元的前藝術家福利卡\n（限領一次）"},
      {"x":190,"y":630,"width":182,"size":19,"align":"middle","angle":-17,"en":"Former Artist Welfare Card","ja":"元芸術家福祉カード","zh-Hans":"前艺术家福利卡","zh-Hant":"前藝術家福利卡"},
      {"x":248,"y":677,"width":151,"size":38,"align":"middle","angle":-25,"weight":700,"en":"₩100,000","ja":"10万ウォン","zh-Hans":"10万韩元","zh-Hant":"10萬韓元"},
      {"x":733,"y":693,"width":272,"size":29,"align":"middle","weight":700,"en":"The Culture Ministry helps you\nvoluntarily return your Artist Pass.","ja":"文化体育観光部が芸術家パスの\n自主返納をお手伝いします","zh-Hans":"文化体育观光部助您\n自愿交回艺术家通行证","zh-Hant":"文化體育觀光部助您\n自願繳回藝術家通行證"}
  ]},
  "1423": {"transcript":{"en":"For an individual to be reduced to a mere statistic is only natural in East Asia, where people have long judged a person by eight characters on a slip of paper. Wood, Fire, Earth, Metal, Water. Now that East and West alike are destroying nature, the Eastern view that all is one leads me to conclude that, like the nature I trample underfoot, I too am a means to an end. Heaven? A utopia? We who hate each other are heaven itself. So Korea’s high suicide rate is 100% homegrown.","ja":"人間一人が統計上のデータの一片に成り下がるのは 昔から紙に書いた八文字で人を判断してきた東アジア文化圏では自然なことですよね。 木 火 土 金 水 東西ともに自然を破壊している今、東洋の一元論的世界観からは、私が踏みにじる自然と同じく、私もまた手段だという結論が導かれます。 天国？ 理想郷？ 憎み合う我々こそが天国だ 韓国の高い自殺率はまさに身土不二です。","zh-Hans":"一个活生生的人沦为统计数据中的一个点， 在自古就凭纸上八个字来评判一个人的东亚文化圈里，是再自然不过的事。 木 火 土 金 水 如今东西方都一样在破坏自然，按照东方的一元论世界观，可以得出这样的结论：和被我践踏的大自然一样，我也只是手段。 天堂？ 理想世界？ 互相憎恨的我们就是天堂 所以韩国的高自杀率正是“身土不二”。","zh-Hant":"一個活生生的人淪為統計資料中的一個點， 在自古就憑紙上八個字來評斷一個人的東亞文化圈裡，是再自然不過的事。 木 火 土 金 水 如今東西方都一樣在破壞自然，依照東方的一元論世界觀，可以得出這樣的結論：和被我踐踏的大自然一樣，我也只是手段。 天堂？ 理想世界？ 互相憎恨的我們就是天堂 所以韓國的高自殺率正是「身土不二」。"},"height":900.0,"mask":"masks/1423.png","original":"인간 개인이 통계 속의 데이터 조각으로 전락하는 것은 일찍이 종이 위 여덟 글자로 한 사람을 판단하던 동아시아 문화권에서는 자연스러운 일이죠 木 火 土 金 水 동서양이 똑같이 자연파괴를 하는 이 순간 동양의 일원론적 세계관은, 나에게 짓밟히는 자연과 마찬가지로 나 또한 수단임을 도출해내고요 천국? 이상세계? 서로 증오하는 우리가 바로 천국이다 한국의 높은 자살률은 신토불이인 것입니다","lines":[
      {"x":34,"y":185,"width":404,"size":25,"en":"For an individual to be reduced\nto a mere statistic","ja":"人間一人が統計上のデータの一片に\n成り下がるのは","zh-Hans":"一个活生生的人沦为统计数据中\n的一个点，","zh-Hant":"一個活生生的人淪為統計資料中\n的一個點，"},
      {"x":462,"y":186,"width":403,"size":25,"en":"is only natural in East Asia, where people\nhave long judged a person by eight characters\non a slip of paper.","ja":"昔から紙に書いた八文字で人を\n判断してきた東アジア文化圏では\n自然なことですよね。","zh-Hans":"在自古就凭纸上八个字来评判一个人\n的东亚文化圈里，\n是再自然不过的事。","zh-Hant":"在自古就憑紙上八個字來評斷一個人\n的東亞文化圈裡，\n是再自然不過的事。"},
      {"x":34,"y":489,"width":401,"size":23,"en":"Now that East and West alike are destroying\nnature, the Eastern view that all is one\nleads me to conclude that, like the nature\nI trample underfoot, I too am a means\nto an end.","ja":"東西ともに自然を破壊している今、\n東洋の一元論的世界観からは、\n私が踏みにじる自然と同じく、\n私もまた手段だという結論が\n導かれます。","zh-Hans":"如今东西方都一样在破坏自然，\n按照东方的一元论世界观，\n可以得出这样的结论：\n和被我践踏的大自然一样，\n我也只是手段。","zh-Hant":"如今東西方都一樣在破壞自然，\n依照東方的一元論世界觀，\n可以得出這樣的結論：\n和被我踐踏的大自然一樣，\n我也只是手段。"},
      {"x":170,"y":638,"width":58,"size":21,"en":"Heaven?","ja":"天国？","zh-Hans":"天堂？","zh-Hant":"天堂？"},
      {"x":278,"y":638,"width":98,"size":21,"en":"A utopia?","ja":"理想郷？","zh-Hans":"理想世界？","zh-Hant":"理想世界？"},
      {"x":326,"y":682,"width":112,"size":18,"en":"We who hate\neach other\nare heaven\nitself.","ja":"憎み合う\n我々こそが\n天国だ","zh-Hans":"互相憎恨的\n我们就是\n天堂","zh-Hant":"互相憎恨的\n我們就是\n天堂"},
      {"x":462,"y":491,"width":404,"size":25,"en":"So Korea’s high suicide rate is 100% homegrown.","ja":"韓国の高い自殺率はまさに身土不二です。","zh-Hans":"所以韩国的高自杀率正是“身土不二”。","zh-Hant":"所以韓國的高自殺率正是「身土不二」。"}
  ]},
  "0391": {"height":900.0,"mask":"masks/0391.png","original":"인어공주에서 나오는 대사 중에 이런 멋진 것들을 만드는 세상이 어떻게 나쁠 수 있냐는 말이 있다 슬픈 말이라고 생각했는데 나중에 보니 그 멋진 것들이란 게 사실 인간들이 바다에 버린 공산품 쓰레기들이 아닌가? 디즈니는 순수함을 가장해 어린이들에게 인간이 저지르는 환경파괴까지도 미화하고 있던 것... 이 더러운 체제의 부역자 디즈니놈들 사회 미화를 멈추고 인간의 자살을 그만 막아주세요","lines":[
      {"x":28,"y":186,"width":411,"size":25,"en":"There’s a line in The Little Mermaid asking\nhow a world that makes such wonderful\nthings could be bad.","ja":"『リトル・マーメイド』に、こんなに\n素敵なものを作る世界がどうして\n悪い世界なの、というセリフがある","zh-Hans":"《小美人鱼》里有句台词，说能造出\n这么多美妙东西的世界，\n怎么可能是坏的呢？","zh-Hant":"《小美人魚》裡有句台詞，說能做出\n這麼多美好東西的世界，\n怎麼可能是壞的呢？"},
      {"x":469,"y":186,"width":406,"size":26,"en":"I thought that was such a sad line.\nBut looking back, weren’t all those\nwonderful things just mass-produced junk\nhumans had dumped in the sea?","ja":"悲しいセリフだと思ったけど、\nよく考えたら、その素敵なものって\n人間が海に捨てた工業製品の\nゴミじゃないか？","zh-Hans":"我当时觉得这话很悲哀，后来一想，\n那些美妙的东西，\n不就是人类扔进海里的\n工业制品垃圾吗？","zh-Hant":"當時我覺得這話很悲哀，後來一想，\n那些美好的東西，\n不就是人類丟進海裡的\n工業製品垃圾嗎？"},
      {"x":28,"y":496,"width":410,"size":26,"en":"Under the guise of innocence, Disney was\neven making humanity’s destruction of the\nenvironment look good to kids…","ja":"ディズニーは純真を装って、子供たちに\n人間による環境破壊までも\n美化して見せていたのだ…","zh-Hans":"原来迪士尼装出一副天真的样子，\n在孩子们面前，连人类破坏环境\n这种事都给美化了……","zh-Hant":"原來迪士尼裝出一副天真的樣子，\n在孩子們面前，連人類破壞環境\n這種事都美化了……"},
      {"x":469,"y":496,"width":405,"size":26,"en":"You Disney bastards propping up this filthy\nsystem, please stop sugarcoating society\nand stop keeping people from killing themselves.","ja":"この腐った体制に加担するディズニーの\nクソども、社会を美化するのも、人間の\n自殺を阻むのも、もうやめてください","zh-Hans":"迪士尼这帮混蛋，这个肮脏体制的帮凶，\n请别再美化社会，\n也别再阻止人类自杀了。","zh-Hant":"迪士尼這群混蛋，這個骯髒體制的幫兇，\n請別再美化社會，\n也別再阻止人類自殺了。"}
  ]},
  "1080": {"height":900.0,"mask":"masks/1080.png","original":"구독자 여러분~ 만화 재밌게 보고 계신가요? 신한 110 295 660030 ㅅㅎㄱ 일일공 이구오 육육공공삼공 신한 110 295 660030 ㅅㅎㄱ 신한 110 295 660030 ㅅㅎㄱ 신한 110 295 660030 ㅅㅎㄱ 신한 110 295 660030 ㅅㅎㄱ 신한 110 295 660030 ㅅㅎㄱ 신한 110 295 660030 ㅅㅎㄱ 감사합니다","lines":[
      {"x":26,"y":181,"width":413,"size":25,"en":"Hey, subscribers~ Enjoying the comics?","ja":"読者の皆さ〜ん、漫画、楽しんでますか？","zh-Hans":"各位订阅的朋友～漫画看得开心吗？","zh-Hant":"各位訂閱的朋友～漫畫看得開心嗎？"},
      {"x":670,"y":310,"width":411,"size":32,"align":"middle","en":"Shinhan 110 295 660030 ㅅㅎㄱ","ja":"新韓銀行 110 295 660030 ㅅㅎㄱ","zh-Hans":"新韩银行 110 295 660030 ㅅㅎㄱ","zh-Hant":"新韓銀行 110 295 660030 ㅅㅎㄱ"},
      {"x":670,"y":339,"width":395,"size":19,"align":"middle","en":"one one zero, two nine five, six six zero zero three zero","ja":"いちいちゼロ　にきゅうご　ろくろくゼロゼロさんゼロ","zh-Hans":"一一零 二九五 六六零零三零","zh-Hant":"一一零 二九五 六六零零三零"},
      {"x":231,"y":498.0,"width":410,"size":32,"align":"middle","en":"Shinhan 110 295 660030 ㅅㅎㄱ","ja":"新韓銀行 110 295 660030 ㅅㅎㄱ","zh-Hans":"新韩银行 110 295 660030 ㅅㅎㄱ","zh-Hant":"新韓銀行 110 295 660030 ㅅㅎㄱ"},
      {"x":231,"y":537.5,"width":410,"size":32,"align":"middle","en":"Shinhan 110 295 660030 ㅅㅎㄱ","ja":"新韓銀行 110 295 660030 ㅅㅎㄱ","zh-Hans":"新韩银行 110 295 660030 ㅅㅎㄱ","zh-Hant":"新韓銀行 110 295 660030 ㅅㅎㄱ"},
      {"x":231,"y":577.0,"width":410,"size":32,"align":"middle","en":"Shinhan 110 295 660030 ㅅㅎㄱ","ja":"新韓銀行 110 295 660030 ㅅㅎㄱ","zh-Hans":"新韩银行 110 295 660030 ㅅㅎㄱ","zh-Hant":"新韓銀行 110 295 660030 ㅅㅎㄱ"},
      {"x":231,"y":616.5,"width":410,"size":32,"align":"middle","en":"Shinhan 110 295 660030 ㅅㅎㄱ","ja":"新韓銀行 110 295 660030 ㅅㅎㄱ","zh-Hans":"新韩银行 110 295 660030 ㅅㅎㄱ","zh-Hant":"新韓銀行 110 295 660030 ㅅㅎㄱ"},
      {"x":231,"y":656.0,"width":410,"size":32,"align":"middle","en":"Shinhan 110 295 660030 ㅅㅎㄱ","ja":"新韓銀行 110 295 660030 ㅅㅎㄱ","zh-Hans":"新韩银行 110 295 660030 ㅅㅎㄱ","zh-Hant":"新韓銀行 110 295 660030 ㅅㅎㄱ"},
      {"x":231,"y":695.5,"width":410,"size":32,"align":"middle","en":"Shinhan 110 295 660030 ㅅㅎㄱ","ja":"新韓銀行 110 295 660030 ㅅㅎㄱ","zh-Hans":"新韩银行 110 295 660030 ㅅㅎㄱ","zh-Hant":"新韓銀行 110 295 660030 ㅅㅎㄱ"},
      {"x":670,"y":736,"width":377,"size":81,"align":"middle","weight":600,"en":"Thank you","ja":"ありがとうございます","zh-Hans":"谢谢大家","zh-Hant":"謝謝大家"}
  ]},
  "0610": {"transcript":{"en":"Say depression stays trendy, money pours into antidepressant research and they start selling the stuff in corner stores like cold meds. All-in-One Mood Relief Sero-whatever I’ve got chills ㅠ *Cough cough* And a cough ㅠ Then take some damn meds. You can’t milk a cold for sympathy like that. Guess that’ll be it for milking depression, too. “Quit being a pain! Shut up and take your meds first.” Slack off and you’ll end up like that man, drawing comics about depression~ Better study hard, right? Yep!","ja":"このまま鬱が流行って、抗うつ薬の開発に投資が殺到し、風邪薬みたいにコンビニで売り出したら 総合うつ薬 セロなんとか 寒気がするよぉ ㅠゴホゴホ、咳が出るよぉ ㅠ じゃあ薬でも飲んどけよ みたいに風邪で同情は買えないわけで、鬱をネタにお涙頂戴もおしまいだろうな 「迷惑はそこまで！黙ってまずはお薬をどうぞ」 勉強しないとあのおじさんみたいに鬱漫画ばっかり描くことになるよ〜しっかり勉強しなきゃね？ うん！","zh-Hans":"要是抑郁就这么火下去，资金都涌去研发抗抑郁药，便利店也开始像卖感冒药一样卖这玩意儿， 复方抑郁药 赛洛啥的 我浑身发冷呜呜咳咳，还咳嗽呜呜 那你他妈倒是吃药啊 就像这样，感冒卖不了惨，到时候靠抑郁卖惨也就没戏了吧。 “别再添麻烦了！请闭上嘴，先把药吃了” 你要是不好好学习，也会像那个叔叔一样，只能画些抑郁漫画了哦～得用功读书，对吧？ 嗯！","zh-Hant":"要是憂鬱就這麼紅下去，資金都湧去研發抗憂鬱藥，連超商也開始像賣感冒藥一樣賣這玩意兒， 綜合憂鬱藥 賽洛什麼的 我全身發冷嗚嗚咳咳，還會咳嗽嗚嗚 那你他媽就吃藥啊 就像這樣，感冒沒法討拍，到時候靠憂鬱討拍這招也就沒戲了吧。 「別再添麻煩了！請閉上嘴，先把藥吃了」 你要是不好好念書，也會像那個叔叔一樣，只能畫些憂鬱漫畫囉～要認真念書，對吧？ 嗯！"},"height":900.0,"mask":"masks/0610.png","original":"이렇게 우울이 유행하다가 우울증약 개발에 투자가 몰리고 감기약처럼 편의점에서 팔기 시작하면 종합우울약 쎄로어쩌구 몸이 으슬으슬해ㅠ 콜록콜록 기침이 나ㅠ 그럼 쳐 약을 먹어 같은 감기팔이가 안 되는 것처럼 우울감성팔이는 끝장이 나겠지 \"민폐는 그만-! 닥치고 약부터 드세요\" 너도 공부 안 하면 저 아저씨처럼 우울 만화나 그리는 거야~ 공부 열심히 해야겠지? 웅!","lines":[
      {"x":27,"y":182,"width":410,"size":24,"en":"Say depression stays trendy, money pours\ninto antidepressant research and they start\nselling the stuff in corner stores like cold meds.","ja":"このまま鬱が流行って、抗うつ薬の\n開発に投資が殺到し、風邪薬みたいに\nコンビニで売り出したら","zh-Hans":"要是抑郁就这么火下去，资金都涌去\n研发抗抑郁药，便利店也开始像卖\n感冒药一样卖这玩意儿，","zh-Hant":"要是憂鬱就這麼紅下去，資金都湧去\n研發抗憂鬱藥，連超商也開始像賣\n感冒藥一樣賣這玩意兒，"},
      {"x":134,"y":334,"width":143,"size":19,"angle":-11,"en":"All-in-One Mood Relief","ja":"総合うつ薬","zh-Hans":"复方抑郁药","zh-Hant":"綜合憂鬱藥"},
      {"x":149,"y":366,"width":132,"size":21,"angle":-10,"en":"Sero-whatever","ja":"セロなんとか","zh-Hans":"赛洛啥的","zh-Hant":"賽洛什麼的"},
      {"x":466,"y":182,"width":287,"size":25,"en":"I’ve got chills ㅠ\n*Cough cough* And a cough ㅠ","ja":"寒気がするよぉ ㅠ\nゴホゴホ、咳が出るよぉ ㅠ","zh-Hans":"我浑身发冷呜呜\n咳咳，还咳嗽呜呜","zh-Hant":"我全身發冷嗚嗚\n咳咳，還會咳嗽嗚嗚"},
      {"x":876,"y":246,"width":244,"size":23,"align":"end","en":"Then take some damn meds.","ja":"じゃあ薬でも飲んどけよ","zh-Hans":"那你他妈倒是吃药啊","zh-Hant":"那你他媽就吃藥啊"},
      {"x":24,"y":490,"width":414,"size":23,"en":"You can’t milk a cold for sympathy like that.\nGuess that’ll be it for milking depression, too.","ja":"みたいに風邪で同情は買えないわけで、\n鬱をネタにお涙頂戴もおしまいだろうな","zh-Hans":"就像这样，感冒卖不了惨，\n到时候靠抑郁卖惨也就没戏了吧。","zh-Hant":"就像這樣，感冒沒法討拍，\n到時候靠憂鬱討拍這招也就沒戲了吧。"},
      {"x":290,"y":685,"width":149,"size":22,"weight":700,"en":"“Quit being a pain!\nShut up and take\nyour meds first.”","ja":"「迷惑はそこまで！\n黙ってまずは\nお薬をどうぞ」","zh-Hans":"“别再添麻烦了！\n请闭上嘴，\n先把药吃了”","zh-Hant":"「別再添麻煩了！\n請閉上嘴，\n先把藥吃了」"},
      {"x":463,"y":492,"width":286,"size":24,"en":"Slack off and you’ll end up\nlike that man, drawing\ncomics about depression~\nBetter study hard, right?","ja":"勉強しないとあのおじさん\nみたいに鬱漫画ばっかり\n描くことになるよ〜\nしっかり勉強しなきゃね？","zh-Hans":"你要是不好好学习，\n也会像那个叔叔一样，\n只能画些抑郁漫画了哦～\n得用功读书，对吧？","zh-Hant":"你要是不好好念書，\n也會像那個叔叔一樣，\n只能畫些憂鬱漫畫囉～\n要認真念書，對吧？"},
      {"x":680,"y":666,"width":80,"size":26,"align":"middle","en":"Yep!","ja":"うん！","zh-Hans":"嗯！","zh-Hant":"嗯！"}
  ]},
  "1210": {"transcript":{"en":"Did you know that 40% of the things you worry about never happen? Will you keep clouding your vision with pointless fantasies that’ll never come true Hmm, what’s that? Got so much to worry about I can barely see it~ lol Reality or focus on the very real danger coming straight at you? Fuck, just kill me ㅠ After all, isn’t your happiness up to you? Soon… La la la, la la la Other worries So many other worries","ja":"心配事の40％は絶対に起こらないってご存じですか？ 起こりもしない無駄な妄想を続けて、目の前を曇らせるのか ん？ あれ何？心配事が多すぎてよく見えないな〜へへっ 現実 それとも、実際に迫ってくる本物の危険に集中するのか くそ、もう殺してくれ ㅠ 結局、幸せって自分次第じゃないですか？ もうすぐ… あらららあららら別の心配事ほかにもい〜っぱい","zh-Hans":"你知道吗？你担心的事里，有40%绝对不会发生。 是要继续胡思乱想，让那些根本不可能发生的事蒙住双眼， 嗯，那是什么？要担心的事太多看不太清啊～哈哈 现实 还是专心应对眼前正逼近你的真正危险？ 操，干脆杀了我吧呜 说到底，幸不幸福不还是取决于你自己吗？ 快了… 啊啦啦啊啦啦别的烦心事好多别的烦心事","zh-Hant":"你知道嗎？你擔心的事裡，有40%絕對不會發生。 是要繼續胡思亂想，讓那些根本不可能發生的事蒙住雙眼， 嗯，那是什麼？要擔心的事太多看不太清耶～哈哈 現實 還是專心應付眼前正逼近你的真正危險？ 幹，乾脆殺了我吧嗚 說到底，幸不幸福不還是取決於你自己嗎？ 快了… 啊啦啦啊啦啦別的煩心事好多別的煩心事"},"height":900.0,"mask":"masks/1210.png","original":"걱정하는 일의 40%는 절대 일어나지 않는다는 사실을 아시나요? 일어나지도 않을, 아무 소용없는 망상을 계속하며 눈앞을 흐릴 것인가 음 저건 뭐지 걱정할게 너무 많아서 잘 안 보이네~ㅋㅋ 현실 아니면, 실제로 닥쳐오는 진짜 위험에 집중할 것인가 시발 그냥 죽여줘ㅠ 사실, 행복은 본인에게 달린 것이 아닐까요? 머지않아... 알랄라알랄라 다른 걱정 다른 많은 걱정","lines":[
      {"x":27,"y":191,"width":408,"size":27,"en":"Did you know that 40% of the things\nyou worry about never happen?","ja":"心配事の40％は絶対に起こらないって\nご存じですか？","zh-Hans":"你知道吗？你担心的事里，\n有40%绝对不会发生。","zh-Hant":"你知道嗎？你擔心的事裡，\n有40%絕對不會發生。"},
      {"x":462,"y":189,"width":414,"size":25,"en":"Will you keep clouding your vision with\npointless fantasies that’ll never come true","ja":"起こりもしない無駄な妄想を続けて、\n目の前を曇らせるのか","zh-Hans":"是要继续胡思乱想，让那些根本不可能\n发生的事蒙住双眼，","zh-Hant":"是要繼續胡思亂想，讓那些根本不可能\n發生的事蒙住雙眼，"},
      {"x":466,"y":343,"width":145,"size":22,"en":"Hmm, what’s that?\nGot so much to\nworry about I can\nbarely see it~ lol","ja":"ん？ あれ何？\n心配事が多すぎて\nよく見えないな〜\nへへっ","zh-Hans":"嗯，那是什么？\n要担心的事太多\n看不太清啊～\n哈哈","zh-Hant":"嗯，那是什麼？\n要擔心的事太多\n看不太清耶～\n哈哈"},
      {"x":830,"y":365,"width":88,"size":22,"fill":"#fff","stroke":"#3e3e3e","align":"middle","en":"Reality","ja":"現実","zh-Hans":"现实","zh-Hant":"現實"},
      {"x":26,"y":500,"width":409,"size":26,"en":"or focus on the very real danger\ncoming straight at you?","ja":"それとも、実際に迫ってくる本物の\n危険に集中するのか","zh-Hans":"还是专心应对眼前正逼近你的\n真正危险？","zh-Hant":"還是專心應付眼前正逼近你的\n真正危險？"},
      {"x":203,"y":595,"width":107,"size":22,"align":"middle","en":"Fuck, just\nkill me ㅠ","ja":"くそ、もう\n殺してくれ ㅠ","zh-Hans":"操，干脆\n杀了我吧呜","zh-Hant":"幹，乾脆\n殺了我吧嗚"},
      {"x":464,"y":499,"width":409,"size":25,"en":"After all, isn’t your happiness\nup to you?","ja":"結局、幸せって自分次第じゃ\nないですか？","zh-Hans":"说到底，幸不幸福不还是取决于\n你自己吗？","zh-Hant":"說到底，幸不幸福不還是取決於\n你自己嗎？"},
      {"x":595,"y":574,"width":120,"size":23,"align":"middle","en":"Soon…","ja":"もうすぐ…","zh-Hans":"快了…","zh-Hant":"快了…"},
      {"x":717,"y":690,"width":160,"size":24,"en":"La la la, la la la\nOther worries\nSo many other worries","ja":"あらららあららら\n別の心配事\nほかにもい〜っぱい","zh-Hans":"啊啦啦啊啦啦\n别的烦心事\n好多别的烦心事","zh-Hant":"啊啦啦啊啦啦\n別的煩心事\n好多別的煩心事"}
  ]},
  "1151": {"transcript":{"en":"One night the devil came to me in a dream. “If you don’t make a living off your art, you’ll go to hell!” That’s what he said. So now, even if I’m broke, I simply can’t work in a factory. ㅠ Oh dear… Let’s all work hard at the factory so we can buy this poor artist’s work! Hooray!! Leave drugs to pharmacists, art to artists.. ^^/ Korean Artists Replication Foundation Korean Artists Replication","ja":"ある晩、夢に悪魔が現れました。 「自分の作品で食っていかなければ地獄に落ちるぞ！」 ですって。そんなわけで、お金がなくても工場勤めができない体になりました ㅠ おやまあ…この気の毒な芸術家のためにみんなでせっせと工場で働いて作品を買ってあげよう！ わーい!! 薬は薬剤師に、 芸術は芸術家に・・ ^^/ 韓国芸術家複製財団 Korean Artists Replication","zh-Hans":"有一天，恶魔来梦里找我。 “你要是不靠自己的作品吃饭，就得下地狱！” 他是这么说的。所以我现在就算一分钱也没有，也没法进厂打工了呜呜。 哎呀……为了这位可怜的艺术家，咱们都去工厂努力干活，买他的作品吧！ 好耶！！ 药交给药剂师， 艺术交给艺术家.. ^^/ 韩国艺术家复制基金会 Korean Artists Replication","zh-Hant":"有一天，惡魔來夢裡找我。 「你要是不靠自己的作品吃飯，就得下地獄！」 他是這麼說的。所以我現在就算一毛錢也沒有，也沒法去工廠上班了嗚嗚。 哎呀……為了這位可憐的藝術家，大家一起去工廠努力工作，買他的作品吧！ 好耶！！ 藥交給藥師， 藝術交給藝術家.. ^^/ 韓國藝術家複製基金會 Korean Artists Replication"},"height":900.0,"mask":"masks/1151.png","original":"어느날 꿈에 악마가 찾아왔어요 너는 너의 작업으로 벌어먹지 않으면 지옥에 떨어질 것이다! 래요. 그래서 저는 돈이 없어도 공장을 다닐 수 없는 몸이 되었답니다ㅠ 저런... 우리 모두 이 불쌍한 예술가를 위해 열심히 공장을 다녀서 작업물을 사줍시다! 와와!! 약은 약사에게, 예술은 예술인에게.. ^^/ 한국예술인복제재단 Korean Artists Replication","lines":[
      {"x":27,"y":181,"width":403,"size":25,"en":"One night the devil came to me in a dream.","ja":"ある晩、夢に悪魔が現れました。","zh-Hans":"有一天，恶魔来梦里找我。","zh-Hant":"有一天，惡魔來夢裡找我。"},
      {"x":439,"y":367,"width":228,"size":25,"align":"end","en":"“If you don’t make a\nliving off your art,\nyou’ll go to hell!”","ja":"「自分の作品で\n食っていかなければ\n地獄に落ちるぞ！」","zh-Hans":"“你要是不靠自己的\n作品吃饭，\n就得下地狱！”","zh-Hant":"「你要是不靠自己的\n作品吃飯，\n就得下地獄！」"},
      {"x":465,"y":182,"width":411,"size":25,"en":"That’s what he said. So now, even if I’m broke,\nI simply can’t work in a factory. ㅠ","ja":"ですって。そんなわけで、お金がなくても\n工場勤めができない体になりました ㅠ","zh-Hans":"他是这么说的。所以我现在就算一分钱\n也没有，也没法进厂打工了呜呜。","zh-Hant":"他是這麼說的。所以我現在就算一毛錢\n也沒有，也沒法去工廠上班了嗚嗚。"},
      {"x":27,"y":493,"width":407,"size":25,"en":"Oh dear… Let’s all work hard at the factory\nso we can buy this poor\nartist’s work!","ja":"おやまあ…この気の毒な芸術家のために\nみんなでせっせと工場で働いて作品を\n買ってあげよう！","zh-Hans":"哎呀……为了这位可怜的艺术家，\n咱们都去工厂努力干活，\n买他的作品吧！","zh-Hant":"哎呀……為了這位可憐的藝術家，\n大家一起去工廠努力工作，\n買他的作品吧！"},
      {"x":354,"y":596,"width":80,"size":24,"en":"Hooray!!","ja":"わーい!!","zh-Hans":"好耶！！","zh-Hant":"好耶！！"},
      {"x":462,"y":498,"width":390,"size":34,"weight":700,"en":"Leave drugs to pharmacists,","ja":"薬は薬剤師に、","zh-Hans":"药交给药剂师，","zh-Hant":"藥交給藥師，"},
      {"x":877,"y":546,"width":326,"size":34,"weight":700,"align":"end","en":"art to artists..","ja":"芸術は芸術家に・・","zh-Hans":"艺术交给艺术家..","zh-Hant":"藝術交給藝術家.."},
      {"x":875,"y":710,"width":194,"size":16,"align":"end","en":"Korean Artists Replication Foundation","ja":"韓国芸術家複製財団","zh-Hans":"韩国艺术家复制基金会","zh-Hant":"韓國藝術家複製基金會"}
  ]},
  "0535": {"transcript":{"en":"Thanks to advances in technology, anyone can easily create content now. The forecast is that as companies start producing their own media one by one, they’ll use content like a paper bag for their products, driving the price of content toward zero. That, they say, will make content creators like the proletariat, the working class that doesn’t own the means of production. A society where everyone makes art. Just what the Situationists always wanted.","ja":"技術の進歩で、誰でも簡単にコンテンツを作れるようになりました。 今後、企業が次々と自前のメディアを作り、コンテンツを商品を入れる紙袋のように使うことで、コンテンツの価格はゼロに近づくと予想されています。 その結果、作り手は生産手段を持たない労働者階級、つまりプロレタリアートのようになるんだそうです。 状況主義者たちが切に望んだ、誰もが芸術を創る社会です。","zh-Hans":"技术进步了，现在谁都能轻松创作内容了。 据预测，企业会陆续开始自办媒体，把内容当成装商品的纸袋来用，这样一来，内容的价格就会趋近于零。 听说这样一来，内容创作者就会像无产阶级一样，也就是不占有生产资料的劳动者阶级。 这就是情境主义者梦寐以求的人人都搞艺术创作的社会。","zh-Hant":"科技進步了，現在誰都能輕鬆創作內容了。 據預測，企業會陸續開始自辦媒體，把內容當成裝商品的紙袋來用，這麼一來，內容的價格就會趨近於零。 聽說這麼一來，內容創作者就會像無產階級一樣，也就是不擁有生產工具的勞工階級。 這就是情境主義者夢寐以求的人人都從事藝術創作的社會。"},"height":900.0,"mask":"masks/0535.png","original":"기술의 발전으로 인해 누구나 쉽게 콘텐츠를 제작할 수 있게 되었죠 이제 기업들이 하나둘 자체 미디어를 생산함으로써 콘텐츠를 상품의 종이 가방 같은 역할로 활용할 것이고 이에 콘텐츠의 가격은 0에 수렴하게 될 것이라는 전망인데요 그럼으로써 콘텐츠 제작자들은 생산 수단을 소유하지 못한 프롤레타리아 노동자 계급처럼 된다고 하네요 상황주의자들이 바라 마지않던 모두가 예술을 창작하는 사회입니다","lines":[
      {"x":27,"y":182,"width":402,"size":26,"en":"Thanks to advances in technology,\nanyone can easily create content now.","ja":"技術の進歩で、誰でも簡単に\nコンテンツを作れるようになりました。","zh-Hans":"技术进步了，现在谁都能轻松\n创作内容了。","zh-Hant":"科技進步了，現在誰都能輕鬆\n創作內容了。"},
      {"x":465,"y":181,"width":410,"size":24,"en":"The forecast is that as companies start\nproducing their own media one by one,\nthey’ll use content like a paper bag\nfor their products, driving the price of\ncontent toward zero.","ja":"今後、企業が次々と自前のメディアを\n作り、コンテンツを商品を入れる\n紙袋のように使うことで、\nコンテンツの価格はゼロに近づくと\n予想されています。","zh-Hans":"据预测，企业会陆续开始自办媒体，\n把内容当成装商品的纸袋来用，\n这样一来，内容的价格就会\n趋近于零。","zh-Hant":"據預測，企業會陸續開始自辦媒體，\n把內容當成裝商品的紙袋來用，\n這麼一來，內容的價格就會\n趨近於零。"},
      {"x":27,"y":491,"width":408,"size":25,"en":"That, they say, will make content creators\nlike the proletariat, the working class\nthat doesn’t own the means of production.","ja":"その結果、作り手は生産手段を持たない\n労働者階級、つまりプロレタリアートの\nようになるんだそうです。","zh-Hans":"听说这样一来，内容创作者就会像\n无产阶级一样，也就是不占有生产资料的\n劳动者阶级。","zh-Hant":"聽說這麼一來，內容創作者就會像\n無產階級一樣，也就是不擁有生產工具的\n勞工階級。"},
      {"x":465,"y":491,"width":410,"size":25,"en":"A society where everyone makes art.\nJust what the Situationists always wanted.","ja":"状況主義者たちが切に望んだ、\n誰もが芸術を創る社会です。","zh-Hans":"这就是情境主义者梦寐以求的\n人人都搞艺术创作的社会。","zh-Hant":"這就是情境主義者夢寐以求的\n人人都從事藝術創作的社會。"}
  ]},
  "0498": {"transcript":{"en":"They say equal temperament traded perfect harmony in one key for equal harmony in all keys. That’s what moved music forward. I guess society progressed the same way. Strip it all away and define “normal.” Even boxes have to be the same size if you want to stack them. Thank you for being normal… You’re the real heroes. THANK YOU FOR YOUR NORMALITY YOU ARE THE TRUE HERO","ja":"特定の調での完全な協和を捨てて、どの調でも均等に響くようにしたのが平均律で、それが音楽を発展させたとか 社会が発展したのも、あれこれ切り捨てて「普通の人」を定めたからか 箱だって積み重ねるには規格が揃ってなきゃいけないし ありがとうございます、その正常さに…皆さんこそ真の英雄です THANK YOU FOR YOUR NORMALITY YOU ARE THE TRUE HERO","zh-Hans":"听说十二平均律放弃了某个调上的完全协和，换来各个调上均等的协和，而这恰恰推动了音乐的发展。 社会能进步，大概也是因为把别的都撇开，规定了什么叫“正常人”吧。 就连摞个箱子，规格也得一致嘛。 感谢你们如此正常……各位才是真正的英雄。 THANK YOU FOR YOUR NORMALITY YOU ARE THE TRUE HERO","zh-Hant":"聽說十二平均律放棄了某個調上的完全協和，換來各個調上均等的協和，而這恰恰推動了音樂的發展。 社會能進步，大概也是因為把其他的都撇開，訂出了什麼叫「正常人」吧。 就連疊個箱子，規格也得一致嘛。 感謝你們如此正常……各位才是真正的英雄。 THANK YOU FOR YOUR NORMALITY YOU ARE THE TRUE HERO"},"height":900.0,"mask":"masks/0498.png","original":"특정 조에서의 완전한 협화를 포기하고 모든 조에서의 균등한 협화를 취한 것이 평균율이고 바로 그게 음악을 발전시켰다는데 사회의 발전도, 다 떼고 정상인이라는 개념을 정해서 그런 거겠지 박스를 쌓을래도 서로 규격이 맞아야 하니까 감사합니다 당신의 정상성에... 여러분이 진정한 영웅입니다 THANK YOU FOR YOUR NORMALITY YOU ARE THE TRUE HERO","lines":[
      {"x":27,"y":173,"width":411,"size":24,"en":"They say equal temperament traded perfect\nharmony in one key for equal harmony in\nall keys. That’s what moved music forward.","ja":"特定の調での完全な協和を捨てて、\nどの調でも均等に響くようにしたのが\n平均律で、それが音楽を発展させたとか","zh-Hans":"听说十二平均律放弃了某个调上的\n完全协和，换来各个调上均等的协和，\n而这恰恰推动了音乐的发展。","zh-Hant":"聽說十二平均律放棄了某個調上的\n完全協和，換來各個調上均等的協和，\n而這恰恰推動了音樂的發展。"},
      {"x":464,"y":174,"width":413,"size":24,"en":"I guess society progressed the same way.\nStrip it all away and define “normal.”","ja":"社会が発展したのも、あれこれ\n切り捨てて「普通の人」を定めたからか","zh-Hans":"社会能进步，大概也是因为把别的都\n撇开，规定了什么叫“正常人”吧。","zh-Hant":"社會能進步，大概也是因為把其他的都\n撇開，訂出了什麼叫「正常人」吧。"},
      {"x":27,"y":485,"width":412,"size":25,"en":"Even boxes have to be the same size\nif you want to stack them.","ja":"箱だって積み重ねるには\n規格が揃ってなきゃいけないし","zh-Hans":"就连摞个箱子，规格也得一致嘛。","zh-Hant":"就連疊個箱子，規格也得一致嘛。"},
      {"x":465,"y":486,"width":410,"size":26,"en":"Thank you for being normal…\nYou’re the real heroes.","ja":"ありがとうございます、その正常さに…\n皆さんこそ真の英雄です","zh-Hans":"感谢你们如此正常……\n各位才是真正的英雄。","zh-Hant":"感謝你們如此正常……\n各位才是真正的英雄。"}
  ]},
  "0388": {"transcript":{"en":"What makes us happy and healthy isn’t wealth or fame. It’s good relationships. Even if you never formed a secure attachment growing up, just hit the jackpot with someone or become the kind of person who can keep someone’s affection. What kind of person? Inductive reasoning based on a lifetime of evidence has probably ruled me out for a start, but don’t lose heart just yet. Rags to riches, you know. Even if you grew up poor, you can still get rich.","ja":"人を幸せで健康にするのは富でも名声でもなく、良好な人間関係だ 育つ過程で安定した愛着を築けなくても、人間ガチャで大当たりを引くか、相手からずっと愛情を引き出せるような人間になればいいんだけど どんな人間かって？　人生を通じての帰納的推論で、まず自分は候補から消えただろうけど まだ落ち込むのは早い。貧乏育ちでも立身出世して金持ちになることはあるんだから","zh-Hans":"让人幸福健康的不是财富和名望，而是良好的人际关系。 就算从小没能建立安全型依恋，只要在人际彩票里中个头奖，或者成为能让对方一直爱着你的人，就行了。 什么样的人？根据我这一辈子的经历做个归纳推理，首先排除的恐怕就是我自己， 但现在灰心还太早。寒门也能出贵子，就算从小家里穷，也照样有可能变成有钱人。","zh-Hant":"讓人幸福健康的不是財富和名望，而是良好的人際關係。 就算成長過程中沒能建立安全依附，只要在人際樂透中個頭獎，或是成為能讓對方一直愛著你的人，就行了。 什麼樣的人？拿我這輩子的經歷做個歸納推理，首先排除的恐怕就是我自己， 但現在灰心還太早。寒門也能出貴子，就算從小家裡窮，也有可能變成有錢人。"},"height":900.0,"mask":"masks/0388.png","original":"사람을 행복하고 건강하게 만드는 건 부와 명예가 아니라 좋은 인간관계다 비록 성장과정에서 안정애착을 형성하지 못했더라도 인간로또를 맞거나 자신이 상대에게서 지속적인 애정을 이끌어낼 만한 사람이 되면 되는데 그런 사람이란? 삶을 관통하는 귀납적 추론을 통해 일단 나 자신은 선택지에서 지워졌겠지만 아직 낙담하기엔 이르다. 개천에서 용 난다고 가난하게 자랐어도 부자가 될 수 있기 때문","lines":[
      {"x":26,"y":190,"width":412,"size":25,"en":"What makes us happy and healthy isn’t\nwealth or fame. It’s good relationships.","ja":"人を幸せで健康にするのは富でも\n名声でもなく、良好な人間関係だ","zh-Hans":"让人幸福健康的不是财富和名望，\n而是良好的人际关系。","zh-Hant":"讓人幸福健康的不是財富和名望，\n而是良好的人際關係。"},
      {"x":469,"y":190,"width":404,"size":24,"en":"Even if you never formed a secure attachment\ngrowing up, just hit the jackpot with someone\nor become the kind of person who can keep\nsomeone’s affection.","ja":"育つ過程で安定した愛着を築けなくても、\n人間ガチャで大当たりを引くか、\n相手からずっと愛情を引き出せるような\n人間になればいいんだけど","zh-Hans":"就算从小没能建立安全型依恋，\n只要在人际彩票里中个头奖，\n或者成为能让对方一直爱着你的人，\n就行了。","zh-Hant":"就算成長過程中沒能建立安全依附，\n只要在人際樂透中個頭獎，\n或是成為能讓對方一直愛著你的人，\n就行了。"},
      {"x":26,"y":499,"width":390,"size":24,"en":"What kind of person? Inductive reasoning\nbased on a lifetime of evidence has probably\nruled me out for a start,","ja":"どんな人間かって？　人生を通じての\n帰納的推論で、まず自分は候補から\n消えただろうけど","zh-Hans":"什么样的人？根据我这一辈子的经历\n做个归纳推理，首先排除的\n恐怕就是我自己，","zh-Hant":"什麼樣的人？拿我這輩子的經歷\n做個歸納推理，首先排除的\n恐怕就是我自己，"},
      {"x":465,"y":499,"width":409,"size":24,"en":"but don’t lose heart just yet. Rags to riches,\nyou know. Even if you grew up poor, you can\nstill get rich.","ja":"まだ落ち込むのは早い。貧乏育ちでも\n立身出世して金持ちになることは\nあるんだから","zh-Hans":"但现在灰心还太早。寒门也能出贵子，\n就算从小家里穷，也照样有可能\n变成有钱人。","zh-Hant":"但現在灰心還太早。寒門也能出貴子，\n就算從小家裡窮，也有可能\n變成有錢人。"}
  ]},
  "1374": {"transcript":{"en":"It’s all kinda like this. B-believe in me or you’ll d-die! Oh, Lord! Turns out those people were all kidnapped too. Cooperate like us and we’ll all go to heaven. Stockholm syndrome (Stockholm syndrome) He’ll kill you. He’ll torment you even after you’re dead. How do you stand up to a brute like that? Don’t kill yourself. (God will hit you.) How the hell are you supposed to stay sane? No! JOLT","ja":"だいたいみんなこれ し、信じろ！でないとし、死ぬぞ！ ああ、神様！ あの人たちも実はみんな誘拐されたわけで 皆さんも協力して天国へ行きましょう ストックホルム症候群 (Stockholm syndrome) 殺すってんだよ。死んでからも苦しめるって。そんなむちゃくちゃな奴にどうやって逆らえと？ 自殺はやめて （神様に殴られる） そんなの正気で生きていけるわけないだろ ダメ！ ガバッ","zh-Hans":"差不多都这样 信、信我！不然你会死、死的！ 哎哟，上帝啊！ 说到底，那些人其实也都是被绑架的人质。 大家也请配合一下，一起上天堂吧 斯德哥尔摩综合征 (Stockholm syndrome) 他说要杀了你，死了还要折磨你。碰上这么个蛮不讲理的家伙，你怎么敢反抗啊？ 请不要自杀 （上帝会打你） 这还怎么让人神志正常地活下去啊？ 不要！ 猛起身","zh-Hant":"差不多都這樣 信、信我！不然你會死、死的！ 哎喲，上帝啊！ 說到底，那些人其實也都是被綁架的人質。 大家也請配合一下，一起上天堂吧 斯德哥爾摩症候群 (Stockholm syndrome) 他說要殺了你，死了還要折磨你。碰上這麼個蠻不講理的傢伙，你怎麼敢反抗啊？ 請不要自殺 （上帝會打你） 這還要人怎麼保持理智活下去啊？ 不要！ 猛然坐起"},"height":900.0,"mask":"masks/1374.png","original":"약간 다 이거임 나, 믿어! 안 그럼 주,죽어! 아이고 하나님! 그 사람들도 알고 보면 다 납치된 사람들인 거 여러분도 협조하고 천국 갑시다 스톡홀름 증후군(Stockholm syndrome) 죽인다잖아 죽어서도 괴롭힌다잖아 그런 무지막지한 놈한테 어떻게 반항을 해 자살하지 마세요 (하나님이 때려요) 어떻게 제정신으로 살아갈 수 있겠냐고 안돼! 벌떡","lines":[
      {"x":33,"y":183,"width":254,"size":23,"en":"It’s all kinda like this.","ja":"だいたいみんなこれ","zh-Hans":"差不多都这样","zh-Hant":"差不多都這樣"},
      {"x":186,"y":233,"width":104,"size":24,"en":"B-believe\nin me or\nyou’ll d-die!","ja":"し、信じろ！\nでないと\nし、死ぬぞ！","zh-Hans":"信、信我！\n不然你会\n死、死的！","zh-Hant":"信、信我！\n不然你會\n死、死的！"},
      {"x":222,"y":376,"width":79,"size":24,"en":"Oh,\nLord!","ja":"ああ、\n神様！","zh-Hans":"哎哟，\n上帝啊！","zh-Hant":"哎喲，\n上帝啊！"},
      {"x":463,"y":186,"width":395,"size":23,"en":"Turns out those people were all kidnapped\ntoo.","ja":"あの人たちも実はみんな誘拐された\nわけで","zh-Hans":"说到底，那些人其实也都是被绑架的\n人质。","zh-Hant":"說到底，那些人其實也都是被綁架的\n人質。"},
      {"x":799,"y":235,"width":118,"size":22,"align":"middle","en":"Cooperate\nlike us and we’ll\nall go to heaven.","ja":"皆さんも\n協力して天国へ\n行きましょう","zh-Hans":"大家也请\n配合一下，\n一起上天堂吧","zh-Hant":"大家也請\n配合一下，\n一起上天堂吧"},
      {"x":867,"y":411,"width":153,"size":20,"align":"end","en":"Stockholm syndrome","ja":"ストックホルム症候群","zh-Hans":"斯德哥尔摩综合征","zh-Hant":"斯德哥爾摩症候群"},
      {"x":32,"y":488,"width":405,"size":23,"en":"He’ll kill you. He’ll torment you even after\nyou’re dead. How do you stand up to a brute\nlike that?","ja":"殺すってんだよ。死んでからも苦しめるって。\nそんなむちゃくちゃな奴にどうやって\n逆らえと？","zh-Hans":"他说要杀了你，死了还要折磨你。\n碰上这么个蛮不讲理的家伙，你怎么敢\n反抗啊？","zh-Hant":"他說要殺了你，死了還要折磨你。\n碰上這麼個蠻不講理的傢伙，你怎麼敢\n反抗啊？"},
      {"x":105,"y":592,"width":100,"size":29,"en":"Don’t kill\nyourself.","ja":"自殺は\nやめて","zh-Hans":"请不要\n自杀","zh-Hant":"請不要\n自殺"},
      {"x":116,"y":660,"width":96,"size":22,"en":"(God will\nhit you.)","ja":"（神様に\n殴られる）","zh-Hans":"（上帝会\n打你）","zh-Hant":"（上帝會\n打你）"},
      {"x":463,"y":488,"width":404,"size":24,"en":"How the hell are you supposed to stay sane?","ja":"そんなの正気で生きていけるわけないだろ","zh-Hans":"这还怎么让人神志正常地活下去啊？","zh-Hant":"這還要人怎麼保持理智活下去啊？"},
      {"x":724,"y":545,"width":88,"size":27,"angle":35,"weight":700,"en":"No!","ja":"ダメ！","zh-Hans":"不要！","zh-Hant":"不要！"},
      {"x":543,"y":587,"width":48,"size":17,"weight":700,"en":"JOLT","ja":"ガバッ","zh-Hans":"猛起身","zh-Hant":"猛然坐起"}
  ]},
  "1206": {"transcript":{"en":"How do you get through it when you’re so down you don’t feel like doing anything? Easy. Say you wake up one morning to the sound of the alarm you set for work. But you really, REALLY don’t want to go. You just want to drop dead right there. You can’t even sit up. What do you do? You’re paid by the hour. You’re behind on your bills and you’ve just had notice they’re about to cut off your power. That’s how!!","ja":"気分が沈んで何もしたくないとき、どうやって乗り越えるんですか？ 簡単ですよ。たとえば朝、出勤のためにセットした目覚ましが鳴って目が覚めました。 でもどうしても、どうしても仕事に行きたくない。このままぽっくり死にたいとしか思えず、体を起こすことすらできません。さて、どうします？ちなみに時給制で、公共料金を滞納してもうすぐ電気を止めると通知が来てます。 そういうことです！！","zh-Hans":"心情低落，什么都不想做的时候，你是怎么熬过去的？ 很简单。假设一天早上，你被自己为了上班设的闹钟叫醒了。 可你实在、实在不想去上班，满脑子只想就这么死了算了，连爬都爬不起来。那你怎么办？你的工资按小时算，水电费也欠着，已经收到通知，马上就要停电了。 就是这样！！","zh-Hant":"心情低落，什麼都不想做的時候，你是怎麼撐過去的？ 很簡單。假設有天早上，你被自己為了上班設的鬧鐘叫醒了。 可是你真的、真的不想去上班，滿腦子只想就這樣死了算了，連爬都爬不起來。那你怎麼辦？你領的是時薪，水電費又欠繳，已經收到通知，電就快被停了。 就是這樣！！"},"height":949.167,"mask":"masks/1206.png","original":"기분이 우울해져서 아무것도 하고 싶지 않을 때 어떻게 이겨내나요? 아주 쉽네요. 만약 당신이 출근을 위해 설정해둔 알람 소리를 듣고 아침에 눈을 떴습니다 근데 너무너무 출근하기 싫고 그냥 이대로 콱 죽고 싶은 맘만 들어서 도저히 몸을 일으킬 수가 없어요. 그럼 어떻게 하죠? 당신의 일은 시급으로 계산되고 공과금이 밀려서 전기가 곧 끊긴다는 고지서를 받은 상태입니다. 바로 그것입니다!!","lines":[
      {"x":26,"y":50,"width":411,"size":26,"en":"How do you get through it when you’re\nso down you don’t feel like doing anything?","ja":"気分が沈んで何もしたくないとき、\nどうやって乗り越えるんですか？","zh-Hans":"心情低落，什么都不想做的时候，\n你是怎么熬过去的？","zh-Hant":"心情低落，什麼都不想做的時候，\n你是怎麼撐過去的？"},
      {"x":466,"y":48,"width":409,"size":25,"en":"Easy. Say you wake up one morning to\nthe sound of the alarm you set for work.","ja":"簡単ですよ。たとえば朝、出勤のために\nセットした目覚ましが鳴って\n目が覚めました。","zh-Hans":"很简单。假设一天早上，你被自己\n为了上班设的闹钟叫醒了。","zh-Hant":"很簡單。假設有天早上，你被自己\n為了上班設的鬧鐘叫醒了。"},
      {"x":24,"y":358,"width":415,"size":27,"en":"But you really, REALLY don’t want to go.\nYou just want to drop dead right there.\nYou can’t even sit up. What do you do?\nYou’re paid by the hour. You’re behind\non your bills and you’ve just had notice\nthey’re about to cut off your power.","ja":"でもどうしても、どうしても仕事に\n行きたくない。このままぽっくり死にたい\nとしか思えず、体を起こすことすら\nできません。さて、どうします？\nちなみに時給制で、公共料金を滞納して\nもうすぐ電気を止めると通知が来てます。","zh-Hans":"可你实在、实在不想去上班，\n满脑子只想就这么死了算了，\n连爬都爬不起来。那你怎么办？\n你的工资按小时算，水电费也欠着，\n已经收到通知，马上就要停电了。","zh-Hant":"可是你真的、真的不想去上班，\n滿腦子只想就這樣死了算了，\n連爬都爬不起來。那你怎麼辦？\n你領的是時薪，水電費又欠繳，\n已經收到通知，電就快被停了。"},
      {"x":465,"y":671,"width":399,"size":31,"en":"That’s how!!","ja":"そういうことです！！","zh-Hans":"就是这样！！","zh-Hant":"就是這樣！！"}
  ]},
  "0204": {"transcript":{"en":"Apparently the brain can’t tell the difference, so even when you praise yourself, it counts that as genuine praise~ They say if the brain were just a teensy bit smarter, we couldn’t fool ourselves like this. Nature really does have an incredible knack for balancing things. They say we don’t smile because we’re happy. We’re happy because we smile. So maybe we don’t get praised for doing well. We think we did well because we got praised? The human brain’s a little… you know~","ja":"人間の脳は区別がつかないので、自分で自分を褒めても本当に褒められたと受け取るそうですよ〜 人間の脳があとほーんの少し賢かったら、こんな自己欺瞞は通用しなかったとか。自然のバランス調整能力って本当に見事ですね。 幸せだから笑うんじゃなくて、笑うから幸せなんだって言いますよね。 同じく、よくできたから褒められるんじゃなく、褒められるからよくできたと思うのでは？人間の脳ってちょっとアレですからね〜","zh-Hans":"听说人脑分不清，就连自己夸自己，它也当成真有人在夸你呢～ 据说人脑要是再聪明那么一丁点儿，这种自欺的把戏就行不通了。大自然调节平衡的本事真叫人佩服。 都说人不是因为开心才笑，而是因为笑才开心。 同理，会不会不是做得好才被夸，而是被夸了就以为自己做得好？毕竟人脑有那么点儿……你懂的～","zh-Hant":"聽說人腦分不清，就連自己誇自己，它也當成真的有人在誇你呢～ 據說人腦要是再聰明那麼一丁點，這種自欺的把戲就行不通了。大自然調節平衡的本事真叫人佩服。 都說人不是因為開心才笑，而是因為笑才開心。 同理，會不會不是做得好才被誇，而是被誇了就以為自己做得好？畢竟人腦有那麼點……你懂的～"},"height":900.0,"mask":"masks/0204.png","original":"인간의 뇌는 구별 능력이 없어서 자신이 스스로에게 하는 칭찬도 진짜 칭찬으로 인지한다고 하네요~ 만약 인간의 뇌가 아주 쪼금만 더 똑똑했어도 이런 자기기만은 통하지 않았을 거라는데 자연의 밸런스 조절 능력이란 정말 기가 막힙니다 행복해서 웃는 게 아니라 웃어서 행복하다고들 하죠 마찬가지로 잘해서 칭찬하는 게 아니라 칭찬 받으면 잘한 줄 아는 게 아닐까요?인간의 뇌는 쪼끔 그러니까요~","lines":[
      {"x":27,"y":188,"width":409,"size":26,"en":"Apparently the brain can’t tell the difference,\nso even when you praise yourself,\nit counts that as genuine praise~","ja":"人間の脳は区別がつかないので、\n自分で自分を褒めても本当に\n褒められたと受け取るそうですよ〜","zh-Hans":"听说人脑分不清，就连自己夸自己，\n它也当成真有人在夸你呢～","zh-Hant":"聽說人腦分不清，就連自己誇自己，\n它也當成真的有人在誇你呢～"},
      {"x":465,"y":188,"width":412,"size":25,"en":"They say if the brain were just a teensy bit\nsmarter, we couldn’t fool ourselves like this.\nNature really does have an incredible knack\nfor balancing things.","ja":"人間の脳があとほーんの少し賢かったら、\nこんな自己欺瞞は通用しなかったとか。\n自然のバランス調整能力って\n本当に見事ですね。","zh-Hans":"据说人脑要是再聪明那么一丁点儿，\n这种自欺的把戏就行不通了。\n大自然调节平衡的本事真叫人佩服。","zh-Hant":"據說人腦要是再聰明那麼一丁點，\n這種自欺的把戲就行不通了。\n大自然調節平衡的本事真叫人佩服。"},
      {"x":27,"y":502,"width":408,"size":26,"en":"They say we don’t smile because we’re happy.\nWe’re happy because we smile.","ja":"幸せだから笑うんじゃなくて、\n笑うから幸せなんだって言いますよね。","zh-Hans":"都说人不是因为开心才笑，\n而是因为笑才开心。","zh-Hant":"都說人不是因為開心才笑，\n而是因為笑才開心。"},
      {"x":467,"y":499,"width":405,"size":25,"en":"So maybe we don’t get praised for doing well.\nWe think we did well because we got praised?\nThe human brain’s a little… you know~","ja":"同じく、よくできたから褒められるんじゃなく、\n褒められるからよくできたと思うのでは？\n人間の脳ってちょっとアレですからね〜","zh-Hans":"同理，会不会不是做得好才被夸，\n而是被夸了就以为自己做得好？\n毕竟人脑有那么点儿……你懂的～","zh-Hant":"同理，會不會不是做得好才被誇，\n而是被誇了就以為自己做得好？\n畢竟人腦有那麼點……你懂的～"}
  ]},
  "0439": {"transcript":{"en":"Some fish, exhausted after spawning, eat their own eggs or young. Of course kids should provide for their parents! Instant filial piety. No fuss. Then maybe filial piety isn’t a product of society at all. Could it be a primitive instinct dating back to when our ancestors still lived in water, surviving to this day as an archetype? Even now, from a distance, we probably look like exhausted fish eating the eggs we just laid.","ja":"魚の中には産卵後に体力が足りないと自分の卵や稚魚を食べるものもいるそうです。 子が親を養うのは当たり前でしょ！ 秒速親孝行　手間いらず だとしたら、孝って実は社会が生んだものではなく、 祖先がまだ水中で暮らしていた頃からの原始的な習性が、原型（アーキタイプ）として今も残っているんじゃないでしょうか？ 今でも遠くから見れば、私たちも力尽きて産んだばかりの卵を食べているように見えるんでしょうね。","zh-Hans":"听说有些鱼产卵后要是体力不支，就会吃掉自己的卵或幼鱼。 子女赡养父母，天经地义！ 极速尽孝  省心省事 这么说来，孝也许根本就不是社会的产物， 而是祖先还生活在水里时就有的原始习性，以原型（Archetype）的形式一直保留到了今天呢？ 现在远远看去，我们大概还是那副样子，体力不支，吃着自己刚产下的卵。","zh-Hant":"聽說有些魚產卵後要是體力不支，就會吃掉自己的卵或幼魚。 子女扶養父母，天經地義！ 極速盡孝  免操心 這麼說來，孝也許根本就不是社會的產物， 而是祖先還生活在水裡時就有的原始習性，以原型（Archetype）的形式一直保留到了今天呢？ 現在遠遠看去，我們大概還是那副樣子，體力不支，吃著自己剛產下的卵。"},"height":900.0,"mask":"masks/0439.png","original":"어떤 어류는 산란 후 기력이 부족하면 자기가 낳은 알이나 새끼를 잡아먹는답니다 자식이라면 부모를 부양하는 것은 당연지사! 퀵효도 속썩임없음 그렇다면 효(孝)란 사실 사회적 산물이 아니라 우리 조상이 아직 물 속에 있을 때부터 가지고 있던 원시적 습성이 원형(Archetype)으로 여지껏 남아 있는 것 아닐까요? 아직도 우리는 멀리서 보면 기력이 모자라 방금 낳은 알을 먹는 모습이겠죠","lines":[
      {"x":27,"y":182,"width":409,"size":25,"en":"Some fish, exhausted after spawning, eat\ntheir own eggs or young.","ja":"魚の中には産卵後に体力が足りないと\n自分の卵や稚魚を食べるものも\nいるそうです。","zh-Hans":"听说有些鱼产卵后要是体力不支，\n就会吃掉自己的卵或幼鱼。","zh-Hant":"聽說有些魚產卵後要是體力不支，\n就會吃掉自己的卵或幼魚。"},
      {"x":26,"y":344,"width":104,"size":24,"en":"Of course\nkids should\nprovide for\ntheir parents!","ja":"子が親を\n養うのは\n当たり前\nでしょ！","zh-Hans":"子女赡养\n父母，\n天经地义！","zh-Hant":"子女扶養\n父母，\n天經地義！"},
      {"x":439,"y":440,"width":212,"size":21,"align":"end","en":"Instant filial piety. No fuss.","ja":"秒速親孝行　手間いらず","zh-Hans":"极速尽孝  省心省事","zh-Hant":"極速盡孝  免操心"},
      {"x":465,"y":181,"width":412,"size":25,"en":"Then maybe filial piety isn’t a product\nof society at all.","ja":"だとしたら、孝って実は社会が\n生んだものではなく、","zh-Hans":"这么说来，孝也许根本就不是\n社会的产物，","zh-Hant":"這麼說來，孝也許根本就不是\n社會的產物，"},
      {"x":28,"y":494,"width":409,"size":25,"en":"Could it be a primitive instinct dating back\nto when our ancestors still lived in water,\nsurviving to this day as an archetype?","ja":"祖先がまだ水中で暮らしていた頃からの\n原始的な習性が、原型（アーキタイプ）\nとして今も残っているんじゃ\nないでしょうか？","zh-Hans":"而是祖先还生活在水里时就有的\n原始习性，以原型（Archetype）的形式\n一直保留到了今天呢？","zh-Hant":"而是祖先還生活在水裡時就有的\n原始習性，以原型（Archetype）的形式\n一直保留到了今天呢？"},
      {"x":466,"y":493,"width":403,"size":25,"en":"Even now, from a distance, we probably\nlook like exhausted fish eating the eggs\nwe just laid.","ja":"今でも遠くから見れば、私たちも\n力尽きて産んだばかりの卵を食べている\nように見えるんでしょうね。","zh-Hans":"现在远远看去，我们大概还是那副样子，\n体力不支，吃着自己刚产下的卵。","zh-Hant":"現在遠遠看去，我們大概還是那副樣子，\n體力不支，吃著自己剛產下的卵。"}
  ]},
  "0382": {"transcript":{"en":"Wake up! Break free of the images you see on social media! Face your miserable reality! «Young people waking up in anger at the gap between their lives and the bliss flaunted on social media» Oh, right. This is my place. I almost went and overthrew society. That’s why I’m off social media. Reality accepted. Adjustment complete. «Social media influencers, the Dark Knights who took it upon themselves to spark a class revolution» Our mission has failed. «Ruling class» Clap clap clap clap","ja":"目を覚ませ！ SNSで見せつけられるイメージから抜け出せ！ 惨めな現実を見ろ！ 《SNSで見せつけられる幸せと自分の生活との落差に怒り、目覚めつつあった若者たち》 そうだ、ここが俺の居場所だ。危うく社会をひっくり返すとこだった。 だから俺はSNSやらない。現実に適応、納得完了だ。 《階級革命の火付け役を買って出たダークナイト、SNSインフルエンサーたち》 我々の任務は失敗した。 《支配階級》 パチパチパチパチ","zh-Hans":"醒醒吧！摆脱社交媒体上展示的形象！直面悲惨的现实吧！ 《因社交媒体上晒出的幸福与自己生活的落差而愤怒、正逐渐觉醒的年轻人》 对啊，这才是我的位置。差点就把社会给推翻了。 所以我不用社交媒体。适应现实，认命完毕。 《自愿充当阶级革命催化剂的黑暗骑士们——社交媒体网红》 我们的任务失败了。 《统治阶级》 啪啪啪啪","zh-Hant":"醒醒吧！擺脫社群媒體上展示的形象！直視悲慘的現實吧！ 《因社群上曬出的幸福與自己生活的落差而憤怒、正逐漸覺醒的年輕人》 對啊，這才是我的位置。差點就把社會給推翻了。 所以我不用社群媒體。適應現實，認命完畢。 《自願充當階級革命催化劑的黑暗騎士們——社群網紅》 我們的任務失敗了。 《統治階級》 啪啪啪啪"},"height":900.0,"mask":"masks/0382.png","original":"깨어라! SNS에서 전시되는 이미지에서 벗어나라! 비참한 현실을 직시하라! 《SNS행복전시이미지와 자신의 삶의 괴리에 분노하며 각성되어 가던 청년층》 맞아 내 자리는 바로 여기였지 하마터면 사회를 전복시킬 뻔했군. 그래서 나는 sns를 안 하지 현실적응 수긍 완료다 《계급혁명을 위한 촉매제 역할을 자처했던 다크나이트 SNS인플루언서들》 우리의 임무는 실패했다 《지배계급》 짝짝짝짝","lines":[
      {"x":25,"y":181,"width":414,"size":25,"en":"Wake up! Break free of the images you see\non social media! Face your miserable reality!","ja":"目を覚ませ！ SNSで見せつけられる\nイメージから抜け出せ！ 惨めな現実を見ろ！","zh-Hans":"醒醒吧！摆脱社交媒体上展示的形象！\n直面悲惨的现实吧！","zh-Hant":"醒醒吧！擺脫社群媒體上展示的形象！\n直視悲慘的現實吧！"},
      {"x":465,"y":178,"width":352,"size":23,"en":"«Young people waking up in anger\nat the gap between their lives and\nthe bliss flaunted on social media»","ja":"《SNSで見せつけられる幸せと\n自分の生活との落差に怒り、\n目覚めつつあった若者たち》","zh-Hans":"《因社交媒体上晒出的幸福与\n自己生活的落差而愤怒、\n正逐渐觉醒的年轻人》","zh-Hant":"《因社群上曬出的幸福與\n自己生活的落差而憤怒、\n正逐漸覺醒的年輕人》"},
      {"x":464,"y":302,"width":147,"size":20,"en":"Oh, right. This\nis my place.\nI almost went\nand overthrew\nsociety.","ja":"そうだ、ここが\n俺の居場所だ。\n危うく社会を\nひっくり返す\nとこだった。","zh-Hans":"对啊，这才是\n我的位置。\n差点就把社会\n给推翻了。","zh-Hant":"對啊，這才是\n我的位置。\n差點就把社會\n給推翻了。"},
      {"x":756,"y":302,"width":122,"size":18,"en":"That’s why I’m\noff social media.\nReality accepted.\nAdjustment\ncomplete.","ja":"だから俺は\nSNSやらない。\n現実に適応、\n納得完了だ。","zh-Hans":"所以我不用\n社交媒体。\n适应现实，\n认命完毕。","zh-Hant":"所以我不用\n社群媒體。\n適應現實，\n認命完畢。"},
      {"x":27,"y":488,"width":284,"size":21,"en":"«Social media influencers,\nthe Dark Knights who took it\nupon themselves to spark\na class revolution»","ja":"《階級革命の火付け役を\n買って出たダークナイト、\nSNSインフルエンサーたち》","zh-Hans":"《自愿充当阶级革命\n催化剂的黑暗骑士们\n——社交媒体网红》","zh-Hant":"《自願充當階級革命\n催化劑的黑暗騎士們\n——社群網紅》"},
      {"x":27,"y":602,"width":269,"size":25,"en":"Our mission has failed.","ja":"我々の任務は失敗した。","zh-Hans":"我们的任务失败了。","zh-Hant":"我們的任務失敗了。"},
      {"x":463,"y":493,"width":156,"size":24,"en":"«Ruling class»","ja":"《支配階級》","zh-Hans":"《统治阶级》","zh-Hant":"《統治階級》"},
      {"x":464,"y":570,"width":134,"size":21,"en":"Clap clap clap clap","ja":"パチパチパチパチ","zh-Hans":"啪啪啪啪","zh-Hant":"啪啪啪啪"}
  ]},
  "0393": {"transcript":{"en":"Because a negative view of reality actually hints at a longing for hope, whereas… a positive view betrays a helpless acceptance of reality, a loss of the will to improve it. Every day brings joy. So quit whining, you fucking losers. Or drop dead. In this bleak world, ordinary folks who use stuff like that to escape reality for a moment and find a little happiness… are our enemies. Heh heh… We’ll keep reality… just as it is.","ja":"なぜなら、現実を否定的に見るのは実は希望を渇望している表れだが、 現実を肯定的に見るのは、改善の意志を失い、現実に甘んじる無力さの象徴だからさ。 毎日、幸せなことがある。だからもうグチグチ言うなクソ雑魚ども。嫌ならくたばれ。 この暗い世の中、そんなコンテンツでほんのひとときでも現実から逃れ、ささやかな幸せを感じる小市民は 我々の敵だ。 ケケッ…現実をこのまま…維持してやる。","zh-Hans":"因为，消极地看待现实，其实暗示着人对希望的渴求， 而积极地看待现实，却象征着一种失去改善现状的意愿、甘于顺从现实的无力感。 每天都有开心的事。所以别他妈再哼哼唧唧了，一群废物。不然就去死。 在这灰暗的世界里，靠这类内容哪怕只逃避片刻现实、享受一点小幸福的小市民， 就是我们的敌人。 嘿嘿…我们会让现实…照旧下去。","zh-Hant":"因為，負面地看待現實，其實暗示著人對希望的渴求， 而正面地看待現實，卻象徵著一種失去改善現狀的意願、甘於順從現實的無力感。 每天都有開心的事。所以別他媽再哭哭啼啼了，一群廢物。不然就去死。 在這灰暗的世界裡，靠這類內容哪怕只逃避片刻現實、享受一點小確幸的小市民， 就是我們的敵人。 嘿嘿…我們會讓現實…照舊下去。"},"height":900.0,"mask":"masks/0393.png","original":"왜냐면 현실에 대한 부정적인 시각은 실제로는 희망을 갈망하는 태도를 암시하지만 현실을 긍정적으로 보는 시각은 개선의 의지를 상실한 현실 순응적 무력함을 상징하기 때문이지 행복한 일은 매일 있어. 그러니까 그만 징징대 좁밥새끼들아 뒤지든가 이 암울한 세상 속 그런 컨텐츠들로 잠깐만이라도 현실에서 도피해 소소한 행복을 느끼는 소시민들은 우리의 적이다 케케... 현실을 그대로..유지시켜주지","lines":[
      {"x":26,"y":173,"width":413,"size":24,"en":"Because a negative view of reality actually\nhints at a longing for hope, whereas…","ja":"なぜなら、現実を否定的に見るのは\n実は希望を渇望している表れだが、","zh-Hans":"因为，消极地看待现实，\n其实暗示着人对希望的渴求，","zh-Hant":"因為，負面地看待現實，\n其實暗示著人對希望的渴求，"},
      {"x":465,"y":174,"width":409,"size":24,"en":"a positive view betrays a helpless acceptance\nof reality, a loss of the will to improve it.","ja":"現実を肯定的に見るのは、改善の意志を\n失い、現実に甘んじる無力さの\n象徴だからさ。","zh-Hans":"而积极地看待现实，却象征着一种\n失去改善现状的意愿、甘于顺从\n现实的无力感。","zh-Hant":"而正面地看待現實，卻象徵著一種\n失去改善現狀的意願、甘於順從\n現實的無力感。"},
      {"x":464,"y":360,"width":222,"size":21,"en":"Every day brings joy.\nSo quit whining, you\nfucking losers.\nOr drop dead.","ja":"毎日、幸せなことがある。\nだからもうグチグチ言うな\nクソ雑魚ども。\n嫌ならくたばれ。","zh-Hans":"每天都有开心的事。\n所以别他妈再哼哼唧唧了，\n一群废物。\n不然就去死。","zh-Hant":"每天都有開心的事。\n所以別他媽再哭哭啼啼了，\n一群廢物。\n不然就去死。"},
      {"x":26,"y":484,"width":411,"size":23,"en":"In this bleak world, ordinary folks who use\nstuff like that to escape reality for a moment\nand find a little happiness…","ja":"この暗い世の中、そんなコンテンツで\nほんのひとときでも現実から逃れ、\nささやかな幸せを感じる小市民は","zh-Hans":"在这灰暗的世界里，靠这类内容\n哪怕只逃避片刻现实、\n享受一点小幸福的小市民，","zh-Hant":"在這灰暗的世界裡，靠這類內容\n哪怕只逃避片刻現實、\n享受一點小確幸的小市民，"},
      {"x":465,"y":485,"width":211,"size":25,"en":"are our enemies.","ja":"我々の敵だ。","zh-Hans":"就是我们的敌人。","zh-Hant":"就是我們的敵人。"},
      {"x":465,"y":743,"width":412,"size":22,"en":"Heh heh… We’ll keep reality… just as it is.","ja":"ケケッ…現実をこのまま…維持してやる。","zh-Hans":"嘿嘿…我们会让现实…照旧下去。","zh-Hant":"嘿嘿…我們會讓現實…照舊下去。"}
  ]},
  "0487": {"transcript":{"en":"Just as personal wealth limits every aspect of life today, nearly every age has had a class system. But… Silla went so far as to write every single class restriction into law, turning its people into a sort of standardized brick. By building a society so brazenly honest it didn’t even try to fool the ruled, On welfare? No pricey pork cutlets for you lol OK lol Silla lasted a thousand years, becoming one of the longest-lived dynasties in the world.","ja":"現代では個人の富が生活のあらゆる面を制約するように、ほぼどの時代にも階級制度がありましたが、 新羅ではなんと国が階級ごとの制限を一つ一つ明文化し、民をいわば規格統一されたレンガにするなどして、 支配される側を欺かない、そんな大胆で正直な社会を築くことで、 生活保護で高いとんかつ食うなよw はいw 新羅は千年の歴史を誇る、世界でも屈指の長寿王朝となることができたのです。","zh-Hans":"就像如今个人财富制约着生活的方方面面，几乎每个时代都有阶级制度，不过， 新罗干脆由国家出面，把各阶级所受的限制逐条写进法令，把百姓变成了一种规格统一的砖块。 就这样，建立了一个不欺骗被统治阶级、坦诚得理直气壮的社会， 吃低保的别吃那么贵的炸猪排哈哈 好嘞哈 新罗得以延续千年，成为世界上存续时间最长的王朝之一。","zh-Hant":"就像現今個人財富限制了生活的各個層面，幾乎每個時代都有階級制度，不過， 新羅乾脆由國家出面，把各階級所受的限制逐條明文規定，把百姓變成了一種規格統一的磚塊。 就這樣，建立了一個不欺騙被統治階級、坦白得理直氣壯的社會， 領低收補助的別吃那麼貴的炸豬排啦哈 好喔哈 新羅得以延續千年，成為世界上延續最久的王朝之一。"},"height":900.0,"mask":"masks/0487.png","original":"현대엔 개인의 부(富)에 따라 생활의 모든 측면이 제약을 받은 것처럼 거의 모든 시대에 계급제가 존재했지만 신라는 아예 국가 차원에서 계급에 따른 제약을 일일이 명문화해 백성을 일종의 규격화된 벽돌로 만드는 등 피지배계급을 기만하지 않는 그런 당돌하고 솔직한 사회를 형성하여 기초생활수급자는 비싼 돈까스 먹지마ㅋ 넵ㅋ 천 년 역사를 가진 세계적으로 오래 존속한 왕조들 중 하나가 될 수 있었습니다","lines":[
      {"x":24,"y":188,"width":416,"size":25,"en":"Just as personal wealth limits every aspect\nof life today, nearly every age has had\na class system. But…","ja":"現代では個人の富が生活のあらゆる面を\n制約するように、ほぼどの時代にも\n階級制度がありましたが、","zh-Hans":"就像如今个人财富制约着生活的方方面面，\n几乎每个时代都有阶级制度，\n不过，","zh-Hant":"就像現今個人財富限制了生活的各個層面，\n幾乎每個時代都有階級制度，\n不過，"},
      {"x":465,"y":188,"width":411,"size":25,"en":"Silla went so far as to write every single\nclass restriction into law, turning its people\ninto a sort of standardized brick.","ja":"新羅ではなんと国が階級ごとの制限を\n一つ一つ明文化し、民をいわば\n規格統一されたレンガにするなどして、","zh-Hans":"新罗干脆由国家出面，把各阶级所受的\n限制逐条写进法令，把百姓变成了\n一种规格统一的砖块。","zh-Hant":"新羅乾脆由國家出面，把各階級所受的\n限制逐條明文規定，把百姓變成了\n一種規格統一的磚塊。"},
      {"x":26,"y":500,"width":411,"size":24,"en":"By building a society so brazenly honest\nit didn’t even try to fool the ruled,","ja":"支配される側を欺かない、そんな\n大胆で正直な社会を築くことで、","zh-Hans":"就这样，建立了一个不欺骗被统治阶级、\n坦诚得理直气壮的社会，","zh-Hant":"就這樣，建立了一個不欺騙被統治階級、\n坦白得理直氣壯的社會，"},
      {"x":27,"y":686,"width":161,"size":20,"en":"On welfare?\nNo pricey pork\ncutlets for you lol","ja":"生活保護で\n高いとんかつ\n食うなよw","zh-Hans":"吃低保的别吃\n那么贵的炸猪排\n哈哈","zh-Hant":"領低收補助的\n別吃那麼貴的\n炸豬排啦哈"},
      {"x":378,"y":663,"width":49,"size":20,"en":"OK lol","ja":"はいw","zh-Hans":"好嘞哈","zh-Hant":"好喔哈"},
      {"x":465,"y":500,"width":411,"size":24,"en":"Silla lasted a thousand years, becoming one\nof the longest-lived dynasties in the world.","ja":"新羅は千年の歴史を誇る、世界でも屈指の\n長寿王朝となることができたのです。","zh-Hans":"新罗得以延续千年，成为世界上\n存续时间最长的王朝之一。","zh-Hant":"新羅得以延續千年，成為世界上\n延續最久的王朝之一。"}
  ]},
  "1180": {"transcript":{"en":"When you suddenly start to hate yourself, try thinking like this. I hate you so much I could kill you. I’m not weak. I’m not so weak that a little self-hatred can get in the way of my life. Try all you want. You can’t stop me from going to work today, doing my job, coming home, binge eating and going straight to bed. I’m strong. Hate away. Go on. “You hate yourself? What should you do? What do you think? Binge eat.” OPTIMISM WINS","ja":"ふと自分が嫌になったら、こう考えてみてください。 お前が殺したいほど大嫌いだ。 私は弱くない。ちょっと自分を嫌いになったくらいで生活に支障が出るほど弱くない。 いくらそう言ったって、今日私が出勤して働いて退勤して、ドカ食いしてすぐ寝るのをお前には止められない。なぜなら私は強いから。 好きなだけ憎んでみろ。 「自分が嫌いでどうすればいいかって？決まってるだろ、ドカ食いだよ」 前向きな心が勝つ","zh-Hans":"突然讨厌自己的时候，不妨这样想。 我恨你恨得想杀了你。 我没那么脆弱。我还不至于脆弱到稍微讨厌自己一下，就影响正常生活。 随你怎么说，你都阻止不了我今天去上班、干活、下班、暴饮暴食，然后倒头就睡。因为我很坚强。 尽管恨吧。来啊。 “你问我厌恶自己怎么办？还能怎么办，暴饮暴食呗。” 积极心态终将获胜","zh-Hant":"突然討厭自己的時候，不妨這樣想。 我恨你恨得想殺了你。 我沒那麼脆弱。我還不至於脆弱到稍微討厭自己一下，就影響正常生活。 隨你怎麼說，你都阻止不了我今天去上班、工作、下班、暴飲暴食，然後倒頭就睡。因為我很堅強。 儘管恨吧。來啊。 「你問我厭惡自己怎麼辦？還能怎麼辦，暴飲暴食啊。」 正向心態終將獲勝"},"height":900.0,"mask":"masks/1180.png","original":"문득 나 자신이 싫어질 때면 이렇게 생각해보세요 니가 너무 싫어서 죽이고 싶어 나는 나약하지 않아. 내가 나 좀 싫어한다고 삶에 지장이 생길 만큼 나약하지 않아 니가 아무리 그래봤자 오늘 내가 출근하고 일하고 퇴근하고 폭식하고 바로 자는 것을 막을 수 없어 왜냐면 난 강하니까 마음껏 혐오해보시지 \"자신이 혐오스러운데 어떡하냐고? 어떡하긴 뭘 어떡해 폭식하는 거지\" 긍정이 이긴다","lines":[
      {"x":26,"y":184,"width":409,"size":26,"en":"When you suddenly start to hate yourself,\ntry thinking like this.","ja":"ふと自分が嫌になったら、\nこう考えてみてください。","zh-Hans":"突然讨厌自己的时候，\n不妨这样想。","zh-Hant":"突然討厭自己的時候，\n不妨這樣想。"},
      {"x":278,"y":407,"width":161,"size":23,"en":"I hate you so much\nI could kill you.","ja":"お前が殺したいほど\n大嫌いだ。","zh-Hans":"我恨你恨得\n想杀了你。","zh-Hant":"我恨你恨得\n想殺了你。"},
      {"x":465,"y":184,"width":409,"size":25,"en":"I’m not weak. I’m not so weak that a little\nself-hatred can get in the way of my life.","ja":"私は弱くない。ちょっと自分を嫌いに\nなったくらいで生活に支障が出るほど\n弱くない。","zh-Hans":"我没那么脆弱。我还不至于脆弱到\n稍微讨厌自己一下，就影响正常生活。","zh-Hant":"我沒那麼脆弱。我還不至於脆弱到\n稍微討厭自己一下，就影響正常生活。"},
      {"x":28,"y":495,"width":406,"size":25,"en":"Try all you want. You can’t stop me from\ngoing to work today, doing my job, coming\nhome, binge eating and going straight to bed.\nI’m strong.","ja":"いくらそう言ったって、今日私が出勤して\n働いて退勤して、ドカ食いしてすぐ寝るのを\nお前には止められない。なぜなら私は\n強いから。","zh-Hans":"随你怎么说，你都阻止不了我今天去上班、\n干活、下班、暴饮暴食，然后倒头就睡。\n因为我很坚强。","zh-Hant":"隨你怎麼說，你都阻止不了我今天去上班、\n工作、下班、暴飲暴食，然後倒頭就睡。\n因為我很堅強。"},
      {"x":25,"y":720,"width":115,"size":23,"en":"Hate away.\nGo on.","ja":"好きなだけ\n憎んでみろ。","zh-Hans":"尽管恨吧。\n来啊。","zh-Hant":"儘管恨吧。\n來啊。"},
      {"x":465,"y":492,"width":412,"size":25,"en":"“You hate yourself? What should you do?\nWhat do you think? Binge eat.”","ja":"「自分が嫌いでどうすればいいかって？\n決まってるだろ、ドカ食いだよ」","zh-Hans":"“你问我厌恶自己怎么办？\n还能怎么办，暴饮暴食呗。”","zh-Hant":"「你問我厭惡自己怎麼辦？\n還能怎麼辦，暴飲暴食啊。」"},
      {"x":864,"y":554,"width":27,"size":14,"align":"middle","weight":700,"en":"O\nP\nT\nI\nM\nI\nS\nM\n \nW\nI\nN\nS","ja":"前\n向\nき\nな\n心\nが\n勝\nつ","zh-Hans":"积\n极\n心\n态\n终\n将\n获\n胜","zh-Hant":"正\n向\n心\n態\n終\n將\n獲\n勝"}
  ]},
  "0090": {"transcript":{"en":"Don’t casually compliment people with low self-esteem. When they get a compliment… I like your work. You like THIS? What fucking shit taste. Listen to this worthless piece of shit mouthing off like they know a damn thing. I’ve always hated that fucker. Fuck. Drop dead. …that’s what they think. Low self-esteem AND a garbage personality. No wonder I hated them for no reason. I knew it the minute I heard they had low self-esteem. Exactly. Let’s not compliment people with low self-esteem.","ja":"自己肯定感の低い人をむやみに褒めてはいけません。彼らは褒められると、 お前の作品、いいね。 これがいいって？ センス腐ってんな。クソ雑魚のカス野郎が、何も知らねえくせによくもまあほざくよ。前から気に食わなかったんだよあいつは。クソが。 くたばれ。 こう思うのです。 自己肯定感が低い上に性格までクズですね。どうりでなんとなく嫌いだったわけだ。自己肯定感が低い時点でお察しでした。 そうです。自己肯定感の低い人を褒めるのはやめましょう。","zh-Hans":"别随便夸自卑的人。他们一听到夸奖， 你这作品真不错。 这也叫好？眼光真他妈烂。傻逼废物，屁都不懂还他妈在那儿瞎逼逼。老子早就看那混蛋不顺眼了。操。 去死吧。 心里就是这么想的。 不光自卑，人品也够垃圾的。难怪我莫名其妙就讨厌他们。一看他们自卑我就知道了。 没错。大家别夸自卑的人了。","zh-Hant":"別隨便稱讚自卑的人。他們一聽到稱讚， 你這作品真不錯。 這樣也叫好？眼光他媽的有夠爛。垃圾廢物，屁都不懂還在那邊靠北。老子早就看那傢伙不爽了。幹。 去死吧。 心裡就是這麼想的。 不只自卑，連人品都爛透了。難怪我莫名其妙就討厭他們。一看他們自卑我就知道了。 沒錯。大家別稱讚自卑的人了。"},"height":953.125,"mask":"masks/0090.png","original":"자존감 낮은 사람들에겐 함부로 칭찬을 하면 안 됩니다 그들은 칭찬을 들으면 니 작업 좋다 이게 좋다고? 안목 좆구리네 좆밥쓰레기새끼 좆도 모르면서 씨부리는 거 봐 예전부터 맘에 안 들었어 저 새끼는 씨발 뒤져라 이렇게 생각을 합니다 자존감만 낮은 게 아니라 인성도 쓰레기네요 어쩐지 괜히 밉더라니 자존감 낮을 때부터 알아봤습니다 그렇습니다 자존감 낮은 사람에겐 칭찬을 하지 맙시다","lines":[
      {"x":25,"y":45,"width":412,"size":22,"en":"Don’t casually compliment people with low\nself-esteem. When they get a compliment…","ja":"自己肯定感の低い人をむやみに褒めては\nいけません。彼らは褒められると、","zh-Hans":"别随便夸自卑的人。\n他们一听到夸奖，","zh-Hant":"別隨便稱讚自卑的人。\n他們一聽到稱讚，"},
      {"x":467,"y":49,"width":286,"size":24,"en":"I like your work.","ja":"お前の作品、いいね。","zh-Hans":"你这作品真不错。","zh-Hant":"你這作品真不錯。"},
      {"x":26,"y":354,"width":411,"size":21,"en":"You like THIS? What fucking shit taste.\nListen to this worthless piece of shit mouthing\noff like they know a damn thing. I’ve always\nhated that fucker. Fuck.","ja":"これがいいって？ センス腐ってんな。\nクソ雑魚のカス野郎が、何も知らねえくせに\nよくもまあほざくよ。前から気に食わなかった\nんだよあいつは。クソが。","zh-Hans":"这也叫好？眼光真他妈烂。傻逼废物，\n屁都不懂还他妈在那儿瞎逼逼。\n老子早就看那混蛋不顺眼了。操。","zh-Hant":"這樣也叫好？眼光他媽的有夠爛。\n垃圾廢物，屁都不懂還在那邊靠北。\n老子早就看那傢伙不爽了。幹。"},
      {"x":465,"y":356,"width":164,"size":25,"en":"Drop dead.","ja":"くたばれ。","zh-Hans":"去死吧。","zh-Hant":"去死吧。"},
      {"x":875,"y":614,"width":273,"size":24,"align":"end","en":"…that’s what they think.","ja":"こう思うのです。","zh-Hans":"心里就是这么想的。","zh-Hant":"心裡就是這麼想的。"},
      {"x":27,"y":663,"width":411,"size":22,"en":"Low self-esteem AND a garbage personality.\nNo wonder I hated them for no reason. I knew\nit the minute I heard they had low self-esteem.","ja":"自己肯定感が低い上に性格までクズですね。\nどうりでなんとなく嫌いだったわけだ。\n自己肯定感が低い時点でお察しでした。","zh-Hans":"不光自卑，人品也够垃圾的。\n难怪我莫名其妙就讨厌他们。\n一看他们自卑我就知道了。","zh-Hant":"不只自卑，連人品都爛透了。\n難怪我莫名其妙就討厭他們。\n一看他們自卑我就知道了。"},
      {"x":465,"y":665,"width":410,"size":23,"en":"Exactly. Let’s not compliment people\nwith low self-esteem.","ja":"そうです。自己肯定感の低い人を\n褒めるのはやめましょう。","zh-Hans":"没错。大家别夸自卑的人了。","zh-Hant":"沒錯。大家別稱讚自卑的人了。"}
  ]},
  "0127": {"transcript":{"en":"I’ve got a confession. For a while I felt so inferior to you that, honestly, I fucking hated you. That’s why I kept snapping at you and being such a jerk. But I’m over it now. It makes no sense to feel that way about a friend. I know I’ve got some nerve saying this now, but I’m sorry. Why would you feel inferior to me? Heh, I know. We’re friends, so that kind of— Isn’t that kind of thing for people in the same league? Ha! That’s funny. Or have I got it wrong? Hahaha!","ja":"告白することがある。実は一時期、お前にすごい劣等感を抱いてて、正直クソほど嫌いだったんだよね。ずっと突っかかったり冷たくしたりしたのも全部そのせい。でももう克服した。友達同士でそんな負の感情を抱くのも変だし。今さら虫のいい話だけど、ごめん。 なんでお前が俺に劣等感を抱くの？ はは、だよね。友達同士でそんな… そういうのって普通、同じレベルの相手に感じるもんじゃん？wちょっとウケる。 俺の勘違いかな？www","zh-Hans":"有件事想跟你坦白。其实有段时间，在你面前我特别自卑。说真的，那会儿我他妈恨死你了。之前老是冲你发火，对你没好气，全是因为这个。不过现在我已经克服了。朋友之间有那种负面情绪也说不过去嘛。我知道现在才说挺厚脸皮的，对不起。 你干吗在我面前自卑啊？ 哈哈，是啊。朋友之间那种…… 那种感觉不是得跟差不多一个档次的人比才有吗？哈哈，有点好笑。 难道我搞错了？哈哈哈","zh-Hant":"有件事想跟你坦白。其實有段時間，在你面前我超自卑的。老實說，那時我他媽的討厭死你了。之前老是嗆你、對你口氣差，全都是因為這個。不過我現在已經克服了。朋友之間有那種負面情緒也說不過去嘛。我知道現在才說很厚臉皮，對不起。 你幹嘛在我面前自卑啊？ 哈哈，對啊。朋友之間那種…… 那種感覺不是要跟差不多同個等級的人比才會有嗎？哈哈，有點好笑。 還是我搞錯了？哈哈哈"},"height":900.0,"mask":"masks/0127.png","original":"고백할 게 있어 나 사실 한동안 너한테 열등감 심하게 느꼈었어 그래서 솔직히 존나 미웠다? 너한테 그 동안 틱틱대고 까칠했던 거 다 그것 때문이야 근데 이젠 극복했어 친구 사이에 그런 부정적인 감정들이 말이 안 되기도 하고 이제 와서 염치없지만 미안해 니가 왜 나한테 열등감을 느껴? ㅎㅎ 그러게 친구 사이에 그런 그런 건 원래 비슷한 급에서 느끼는 거 아냐?ㅋㅋ 좀 웃기네 내가 잘못 알았나?ㅋㅋㅋ","lines":[
      {"x":25,"y":178,"width":414,"size":23,"en":"I’ve got a confession. For a while I felt so inferior\nto you that, honestly, I fucking hated you. That’s\nwhy I kept snapping at you and being such a jerk.\nBut I’m over it now. It makes no sense to feel that\nway about a friend. I know I’ve got some nerve\nsaying this now, but I’m sorry.","ja":"告白することがある。実は一時期、お前に\nすごい劣等感を抱いてて、正直クソほど嫌い\nだったんだよね。ずっと突っかかったり冷たく\nしたりしたのも全部そのせい。でももう克服した。\n友達同士でそんな負の感情を抱くのも変だし。\n今さら虫のいい話だけど、ごめん。","zh-Hans":"有件事想跟你坦白。其实有段时间，在你面前\n我特别自卑。说真的，那会儿我他妈恨死你了。\n之前老是冲你发火，对你没好气，全是因为这个。\n不过现在我已经克服了。朋友之间有那种负面情绪\n也说不过去嘛。我知道现在才说挺厚脸皮的，\n对不起。","zh-Hant":"有件事想跟你坦白。其實有段時間，在你面前\n我超自卑的。老實說，那時我他媽的討厭死你了。\n之前老是嗆你、對你口氣差，全都是因為這個。\n不過我現在已經克服了。朋友之間有那種負面情緒\n也說不過去嘛。我知道現在才說很厚臉皮，\n對不起。"},
      {"x":876,"y":181,"width":408,"size":24,"align":"end","en":"Why would you feel inferior to me?","ja":"なんでお前が俺に劣等感を抱くの？","zh-Hans":"你干吗在我面前自卑啊？","zh-Hant":"你幹嘛在我面前自卑啊？"},
      {"x":25,"y":490,"width":174,"size":22,"en":"Heh, I know.\nWe’re friends,\nso that kind of—","ja":"はは、だよね。\n友達同士で\nそんな…","zh-Hans":"哈哈，是啊。\n朋友之间\n那种……","zh-Hant":"哈哈，對啊。\n朋友之間\n那種……"},
      {"x":229,"y":486,"width":211,"size":19,"en":"Isn’t that kind of thing\nfor people in the same\nleague? Ha! That’s funny.","ja":"そういうのって普通、\n同じレベルの相手に\n感じるもんじゃん？w\nちょっとウケる。","zh-Hans":"那种感觉不是得跟\n差不多一个档次的人\n比才有吗？哈哈，\n有点好笑。","zh-Hant":"那種感覺不是要跟\n差不多同個等級的人\n比才會有嗎？哈哈，\n有點好笑。"},
      {"x":874,"y":491,"width":269,"size":23,"align":"end","en":"Or have I got it wrong? Hahaha!","ja":"俺の勘違いかな？www","zh-Hans":"难道我搞错了？哈哈哈","zh-Hant":"還是我搞錯了？哈哈哈"}
  ]},
  "0476": {"transcript":{"en":"They say narcissists distort and inflate their own importance, while people with high self-esteem don’t exaggerate it and feel a more fitting sense of inner satisfaction. So a narcissist has 500 won and goes wild with excitement, but someone with high self-esteem has 50,000 won and just feels kind of pleased? Yep. YOU FUCKING ASSHOLES!! So high self-esteem is the logic of the ruling class, denying the poor even the little joys they reach for.","ja":"ナルシストは自分の重要性を歪めて大げさに見積もるけど、自尊心の高い人は誇張しない分、もっと身の丈に合った満足感を内心で味わうんだって。 つまりナルシストは５００ウォン持ってるだけで大はしゃぎするのに、自尊心の高い人は５万ウォン持ってても、ちょっとにんまりするだけってこと？ うん。 このクソ野郎ども！！ 自尊心の高さとは、持たざる者が味わおうとするささやかな幸せさえも奪い去る支配階級の論理だったのだ。","zh-Hans":"听说自恋的人会扭曲、夸大自己的重要性，而自尊水平高的人不会夸大，内心的满足感也就更恰如其分。 也就是说，自恋的人手里有五百韩元就高兴得又蹦又跳，自尊水平高的人手里有五万韩元，却只是暗自高兴一下？ 嗯。 你们这帮狗杂种！！ 所谓高自尊，原来就是统治阶级的逻辑，连穷人想享受的那一点点幸福都要夺走。","zh-Hant":"聽說自戀的人會扭曲、誇大自己的重要性，而自尊程度高的人不會誇大，內心的滿足感也就更恰如其分。 也就是說，自戀的人手上有五百韓元就開心得又蹦又跳，自尊程度高的人手上有五萬韓元，卻只是暗自高興一下？ 嗯。 你們這群狗雜種！！ 所謂的高自尊，原來就是統治階級的邏輯，連窮人想享受的那一點點幸福都要奪走。"},"height":900.0,"mask":"masks/0476.png","original":"나르시시스트들은 자신에 대한 중요성을 왜곡하고 과장하는 반면, 자존감이 높은 사람들은 과장하지 않지만 그만큼 더 적당한 내적인 만족감을 느낀대 나르시시스트는 자신이 오백 원을 가졌으면 신나서 난리를 치는데 자존감이 높은 사람은 오만 원을 가지고 단지 흐뭇해만 한다는 거야? 어. 이 좆창놈들아!! 높은 자존감이란, 없는 자가 누리려는 자그만 행복마저도 앗아가는 지배 계급의 논리인 것을","lines":[
      {"x":27,"y":171,"width":407,"size":23,"en":"They say narcissists distort and inflate\ntheir own importance, while people with\nhigh self-esteem don’t exaggerate it and\nfeel a more fitting sense of inner satisfaction.","ja":"ナルシストは自分の重要性を歪めて\n大げさに見積もるけど、自尊心の高い人は\n誇張しない分、もっと身の丈に合った\n満足感を内心で味わうんだって。","zh-Hans":"听说自恋的人会扭曲、夸大自己的重要性，\n而自尊水平高的人不会夸大，\n内心的满足感也就更恰如其分。","zh-Hant":"聽說自戀的人會扭曲、誇大自己的重要性，\n而自尊程度高的人不會誇大，\n內心的滿足感也就更恰如其分。"},
      {"x":465,"y":173,"width":411,"size":24,"en":"So a narcissist has 500 won and goes wild\nwith excitement, but someone with high\nself-esteem has 50,000 won and just feels\nkind of pleased?","ja":"つまりナルシストは５００ウォン持ってるだけで\n大はしゃぎするのに、自尊心の高い人は\n５万ウォン持ってても、ちょっとにんまり\nするだけってこと？","zh-Hans":"也就是说，自恋的人手里有五百韩元\n就高兴得又蹦又跳，自尊水平高的人\n手里有五万韩元，却只是暗自高兴一下？","zh-Hant":"也就是說，自戀的人手上有五百韓元\n就開心得又蹦又跳，自尊程度高的人\n手上有五萬韓元，卻只是暗自高興一下？"},
      {"x":43,"y":482,"width":35,"size":20,"align":"middle","en":"Yep.","ja":"うん。","zh-Hans":"嗯。","zh-Hant":"嗯。"},
      {"x":71,"y":502,"width":369,"size":49,"weight":800,"en":"YOU FUCKING ASSHOLES!!","ja":"このクソ野郎ども！！","zh-Hans":"你们这帮狗杂种！！","zh-Hant":"你們這群狗雜種！！"},
      {"x":465,"y":482,"width":411,"size":23,"en":"So high self-esteem is the logic of the ruling\nclass, denying the poor even the little joys\nthey reach for.","ja":"自尊心の高さとは、持たざる者が味わおうと\nするささやかな幸せさえも奪い去る\n支配階級の論理だったのだ。","zh-Hans":"所谓高自尊，原来就是统治阶级的逻辑，\n连穷人想享受的那一点点幸福\n都要夺走。","zh-Hant":"所謂的高自尊，原來就是統治階級的邏輯，\n連窮人想享受的那一點點幸福\n都要奪走。"}
  ]},
  "0036": {"transcript":{"en":"A reader on Asked wanted to know how I understand people with low self-esteem so well when I have a partner who loves me. Asked ? Maybe it’s because a lifetime of low self-esteem and a persecution complex taught me how ugly and harmful they can be, so I keep trying to change my thinking and learn to love myself. Hahaha, just kidding. It’s because people with low self-esteem have such shallow inner lives that anyone can read them like a book and see what’s coming.","ja":"読者の方からAskedで、恋人がいて愛されているのに、どうして自尊心の低い人の気持ちがそんなによくわかるんですか、とご質問をいただきました。 Asked ? 私もずっと、自尊心の低さと被害意識に苦しんできて、その弊害も醜さもよくわかっているので、いつも考え方を正し、自分を愛そうと努力しているからではないかと思います。 www 冗談です。 自尊心の低い人というのは、このように誰にでもすぐに見抜けて、先が読めるほど底の浅い内面をしているからです。","zh-Hans":"有位读者在 Asked 上问我，明明有对象，也有人爱，怎么还能这么懂自尊水平低的人的心思？ Asked ? 我想，大概是因为我这辈子也一直为自尊水平低、总觉得别人针对自己而苦恼，深知其中的危害和丑陋，所以一直在努力纠正自己的想法，试着爱自己吧。 哈哈哈，开玩笑的。 因为自尊水平低的人，内心就是这么肤浅，谁都能一眼看透，接下来会怎样一猜就中。","zh-Hant":"有位讀者在 Asked 上問我，明明有另一半，也有人愛，怎麼還能這麼懂自尊程度低的人的心思？ Asked ? 我想，大概是因為我這輩子也一直為自尊程度低、總覺得別人針對自己而苦惱，深知其中的危害和醜陋，所以一直在努力修正自己的想法，試著愛自己吧。 哈哈哈，開玩笑的。 因為自尊程度低的人，內心就是這麼膚淺，任誰都能一眼看穿，接下來會怎樣一猜就中。"},"height":900.0,"mask":"masks/0036.png","original":"어느 독자분께서 에스크를 통해 어떻게 애인이 있고 사랑 받으면서도 자존감 낮은 사람들의 마음을 잘 아냐는 질문을 해주셨는데요 Asked ? 저도 평생 낮은 자존감과 피해의식에 시달려 그 폐해와 추함을 잘 알기 때문에 항상 생각을 교정하고 스스로를 사랑하려고 노력하기 때문에 아닐까 생각합니다 ㅋㅋㅋ농담이구요 자존감 낮은 사람이란 이렇게 누구에게나 쉽게 파악되고 뻔히 예상되는 얕은 내면을 가지고 있기 때문입니다","lines":[
      {"x":27,"y":177,"width":411,"size":24,"en":"A reader on Asked wanted to know how I\nunderstand people with low self-esteem so\nwell when I have a partner who loves me.","ja":"読者の方からAskedで、恋人がいて\n愛されているのに、どうして自尊心の低い\n人の気持ちがそんなによくわかるんですか、\nとご質問をいただきました。","zh-Hans":"有位读者在 Asked 上问我，\n明明有对象，也有人爱，怎么还能\n这么懂自尊水平低的人的心思？","zh-Hant":"有位讀者在 Asked 上問我，\n明明有另一半，也有人愛，怎麼還能\n這麼懂自尊程度低的人的心思？"},
      {"x":465,"y":176,"width":410,"size":23,"en":"Maybe it’s because a lifetime of low self-esteem\nand a persecution complex taught me how ugly\nand harmful they can be, so I keep trying to\nchange my thinking and learn to love myself.","ja":"私もずっと、自尊心の低さと被害意識に\n苦しんできて、その弊害も醜さもよく\nわかっているので、いつも考え方を正し、\n自分を愛そうと努力しているからでは\nないかと思います。","zh-Hans":"我想，大概是因为我这辈子也一直为\n自尊水平低、总觉得别人针对自己而苦恼，\n深知其中的危害和丑陋，所以一直在努力\n纠正自己的想法，试着爱自己吧。","zh-Hant":"我想，大概是因為我這輩子也一直為\n自尊程度低、總覺得別人針對自己而苦惱，\n深知其中的危害和醜陋，所以一直在努力\n修正自己的想法，試著愛自己吧。"},
      {"x":26,"y":486,"width":380,"size":26,"en":"Hahaha, just kidding.","ja":"www 冗談です。","zh-Hans":"哈哈哈，开玩笑的。","zh-Hant":"哈哈哈，開玩笑的。"},
      {"x":465,"y":485,"width":411,"size":23,"en":"It’s because people with low self-esteem have\nsuch shallow inner lives that anyone can read\nthem like a book and see what’s coming.","ja":"自尊心の低い人というのは、このように\n誰にでもすぐに見抜けて、先が読めるほど\n底の浅い内面をしているからです。","zh-Hans":"因为自尊水平低的人，内心就是这么肤浅，\n谁都能一眼看透，接下来会怎样\n一猜就中。","zh-Hant":"因為自尊程度低的人，內心就是這麼膚淺，\n任誰都能一眼看穿，接下來會怎樣\n一猜就中。"}
  ]},
  "0213": {"transcript":{"en":"If someone had told me as a kid, “Do what you want to do,” I’d have dug through the pitiful little cultural capital in my pocket, picked out some puny fucking dream and lived for that. But lucky me. All I had to do was go to a school with cheap tuition. And even there, I lasted just one semester on a scholarship before dropping out, so I got a lifetime exemption from paying even that much. Now I know enough that if someone told me to do what I wanted, I wouldn’t even bother digging in my pocket.","ja":"子どもの頃、やりたいことをやれと言われていたら、 ポケットの中のなけなしの文化資本をかき回して、クソちっぽけな夢をどこかで拾って生きてたんでしょうね。 でも、なんて運がよかったんでしょう。私はただ学費の安いところに行けばよくて、そこも奨学金で１学期だけ通って辞めたので、そのわずかな学費すら人生で払わずに済んだんです。 今はもうわかってますよ。やりたいことをやれと言われても、わざわざポケットを探らずに済むくらいには。","zh-Hans":"要是小时候有人跟我说，“想做什么就去做吧”， 我大概会翻翻口袋里那点可怜的文化资本，随便捡个他妈的屁大点的梦想，就这么活下去吧。 可我多幸运啊。只要找个学费便宜的学校念就行了。就连那儿，我也只拿着奖学金念了一个学期就退学了，所以这辈子连那点学费都给免了。 现在我懂了。至少现在再有人叫我去做自己想做的事，我也用不着特地去翻口袋了。","zh-Hant":"要是小時候有人跟我說，「想做什麼就去做吧」， 我大概會翻翻口袋裡那點可憐的文化資本，隨便撿個他媽的屁大點的夢想，就這麼活下去吧。 可是我多幸運啊。只要找間學費便宜的學校念就好了。就連那裡，我也只靠獎學金念了一學期就退學了，所以這輩子連那點學費都免了。 現在我懂了。至少現在再有人叫我去做自己想做的事，我也用不著特地去翻口袋了。"},"height":900.0,"mask":"masks/0213.png","original":"내가 만약 어릴 때 니가 하고 싶은 걸 하라는 말을 들었더라면 내 주머니 속 초라한 문화자본을 뒤적여 어디 개좆만한 꿈을 주워서 살고 있었겠죠 그러나 얼마나 다행인지. 내가 해야 될 것은 그저 학비 싼 곳에 가는 것뿐이었고 그것도 장학금으로 1학기만 다니고 그만둬서 그나마의 학비도 인생에서 면제를 받았어요 지금은 알죠 이제 내가 하고 싶은 거 하라는 말을 들어도 굳이 주머니 뒤지지 않을 만큼은","lines":[
      {"x":27,"y":181,"width":411,"size":25,"en":"If someone had told me as a kid,\n“Do what you want to do,”","ja":"子どもの頃、やりたいことをやれと\n言われていたら、","zh-Hans":"要是小时候有人跟我说，\n“想做什么就去做吧”，","zh-Hant":"要是小時候有人跟我說，\n「想做什麼就去做吧」，"},
      {"x":465,"y":176,"width":411,"size":24,"en":"I’d have dug through the pitiful little cultural\ncapital in my pocket, picked out some puny\nfucking dream and lived for that.","ja":"ポケットの中のなけなしの文化資本を\nかき回して、クソちっぽけな夢をどこかで\n拾って生きてたんでしょうね。","zh-Hans":"我大概会翻翻口袋里那点可怜的文化资本，\n随便捡个他妈的屁大点的梦想，\n就这么活下去吧。","zh-Hant":"我大概會翻翻口袋裡那點可憐的文化資本，\n隨便撿個他媽的屁大點的夢想，\n就這麼活下去吧。"},
      {"x":27,"y":488,"width":411,"size":24,"en":"But lucky me. All I had to do was go to a\nschool with cheap tuition. And even there,\nI lasted just one semester on a scholarship\nbefore dropping out, so I got a lifetime\nexemption from paying even that much.","ja":"でも、なんて運がよかったんでしょう。\n私はただ学費の安いところに行けばよくて、\nそこも奨学金で１学期だけ通って辞めたので、\nそのわずかな学費すら人生で払わずに\n済んだんです。","zh-Hans":"可我多幸运啊。只要找个学费便宜的学校\n念就行了。就连那儿，我也只拿着奖学金\n念了一个学期就退学了，所以这辈子\n连那点学费都给免了。","zh-Hant":"可是我多幸運啊。只要找間學費便宜的學校\n念就好了。就連那裡，我也只靠獎學金\n念了一學期就退學了，所以這輩子\n連那點學費都免了。"},
      {"x":465,"y":484,"width":411,"size":22,"en":"Now I know enough that if someone told me\nto do what I wanted, I wouldn’t even bother\ndigging in my pocket.","ja":"今はもうわかってますよ。やりたいことを\nやれと言われても、わざわざポケットを\n探らずに済むくらいには。","zh-Hans":"现在我懂了。至少现在再有人叫我去做\n自己想做的事，我也用不着特地\n去翻口袋了。","zh-Hant":"現在我懂了。至少現在再有人叫我去做\n自己想做的事，我也用不著特地\n去翻口袋了。"}
  ]},
  "1451": {"transcript":{"en":"This evening I was rolling the window up and down in a cab when I touched some gum a fucking asshole had stuck under the switch. Human malice lurks even here. I thought of how the person who found it would feel, so I quietly scraped and scraped the gum off. But does that just go to show how fucking naive my view of the world is? To a driver who’s seen it all, this much malice might be a speck of dust so small it wouldn’t even make him sneeze. That bastard just disarmed my trap.","ja":"夜、タクシーで窓を開け閉めしてたら、どっかのクソ野郎がスイッチの裏にくっつけたガムに触っちまった。 こんな所にも人の悪意が潜んでいる。自分なりに、これを見つける人の気持ちを考えて、こっそりガムをガリガリこそげ落とした。 でもそれって、私がこの世をクソみたいに甘く見てる証拠なんだろうか？ 百戦錬磨の運転手さんにとっては、この程度の悪意なんて、くしゃみも出ないほどのホコリかもしれないのに。 あの野郎、俺の罠を外しやがった。","zh-Hans":"晚上坐出租车，来回升降车窗的时候，摸到了不知道哪个狗日的粘在按钮里头的口香糖。 连这种地方都藏着人的恶意。我也算替发现它的人想了想，就偷偷使劲把口香糖刮掉了。 可这是不是恰好说明，我他妈把这世界看得太小儿科了？ 司机师傅什么事没见过，这点恶意对他来说，没准就像一粒灰尘，连让他打个喷嚏都不够。 那混蛋把我设的陷阱给拆了。","zh-Hant":"晚上搭計程車，車窗升上降下的時候，摸到不知道哪個王八蛋黏在按鈕裡面的口香糖。 連這種地方都藏著人的惡意。我也算是替發現它的人著想，就偷偷使勁把口香糖刮掉了。 可是這是不是正好說明，我他媽把這世界看得太小兒科了？ 司機大哥什麼事沒見過，這點惡意對他來說，搞不好就像一粒灰塵，連讓他打個噴嚏都不夠。 那傢伙把我設的陷阱給拆了。"},"height":900.0,"mask":"masks/1451.png","original":"저녁에 택시를 타고 창문을 내렸다올렸다 하다가 어떤 개씹새가 버튼 안쪽에 붙여놓은 껌을 만졌다 이런 곳에도 인간의 악의가 숨어있다 나는 나름 이걸 발견할 당사자의 심정을 생각해 몰래 껌을 박박 긁어냈는데 그건 사실 내가 이 세상을 개좆밥허접하게 바라보고 있다는 방증일까? 정작 별의별 일 다 겪었을 기사님한테 이 정도의 악의는 재채기도 안 나올 먼지일 수도 있는데 저 새끼가 내 트랩을 제거해버리네","lines":[
      {"x":33,"y":186,"width":406,"size":24,"en":"This evening I was rolling the window up and\ndown in a cab when I touched some gum a\nfucking asshole had stuck under the switch.","ja":"夜、タクシーで窓を開け閉めしてたら、\nどっかのクソ野郎がスイッチの裏に\nくっつけたガムに触っちまった。","zh-Hans":"晚上坐出租车，来回升降车窗的时候，\n摸到了不知道哪个狗日的\n粘在按钮里头的口香糖。","zh-Hant":"晚上搭計程車，車窗升上降下的時候，\n摸到不知道哪個王八蛋\n黏在按鈕裡面的口香糖。"},
      {"x":463,"y":186,"width":406,"size":23,"en":"Human malice lurks even here. I thought of\nhow the person who found it would feel, so\nI quietly scraped and scraped the gum off.","ja":"こんな所にも人の悪意が潜んでいる。\n自分なりに、これを見つける人の気持ちを\n考えて、こっそりガムをガリガリこそげ落とした。","zh-Hans":"连这种地方都藏着人的恶意。\n我也算替发现它的人想了想，\n就偷偷使劲把口香糖刮掉了。","zh-Hant":"連這種地方都藏著人的惡意。\n我也算是替發現它的人著想，\n就偷偷使勁把口香糖刮掉了。"},
      {"x":33,"y":487,"width":405,"size":24,"en":"But does that just go to show how fucking\nnaive my view of the world is?","ja":"でもそれって、私がこの世をクソみたいに\n甘く見てる証拠なんだろうか？","zh-Hans":"可这是不是恰好说明，我他妈把这世界\n看得太小儿科了？","zh-Hant":"可是這是不是正好說明，我他媽把這世界\n看得太小兒科了？"},
      {"x":460,"y":484,"width":408,"size":22,"en":"To a driver who’s seen it all, this much malice\nmight be a speck of dust so small it wouldn’t\neven make him sneeze.","ja":"百戦錬磨の運転手さんにとっては、この程度の\n悪意なんて、くしゃみも出ないほどの\nホコリかもしれないのに。","zh-Hans":"司机师傅什么事没见过，这点恶意对他来说，\n没准就像一粒灰尘，连让他打个喷嚏\n都不够。","zh-Hant":"司機大哥什麼事沒見過，這點惡意對他來說，\n搞不好就像一粒灰塵，連讓他打個噴嚏\n都不夠。"},
      {"x":632,"y":681,"width":117,"size":21,"align":"middle","en":"That bastard\njust disarmed\nmy trap.","ja":"あの野郎、\n俺の罠を\n外しやがった。","zh-Hans":"那混蛋把我\n设的陷阱\n给拆了。","zh-Hant":"那傢伙把我\n設的陷阱\n給拆了。"}
  ]},
  "1337": {"transcript":{"en":"Some people sit out of sight on the fire stairs, eat a convenience store lunch, catch their breath and go right back to work. Then I see others breeze in and collect an arts grant just for not working. What a fucking joke wealth redistribution is. They say Japan’s lackeys are even more hated than Japan. Someday they’ll probably put out a Directory of Capitalist Collaborators. Directory of Capitalist Collaborators 1 2 3 4 5 6 A directory of people who took money to draw their own pictures while others couldn’t afford food","ja":"人目につかない非常階段に座って、コンビニ弁当をかっ食らって、ひと息ついてまた働きに戻る人がいる一方で、 働いてないってだけで、ちゃっかり創作助成金をもらってく奴らを見ると、 富の再分配もクソったれだな。 日本より憎いのは日本の手先っていうし、そのうち『親資本主義者人名事典』でも編まれるだろう。 親資本主義者人名事典 1 2 3 4 5 6 食う金もない人がいるのに自分の絵を描きたいと金をもらった人たちの事典","zh-Hans":"有些人躲在没人看得见的消防楼梯上，扒完一盒便利店便当，歇口气，又得回去干活。 再看有些人，就因为没上班，轻轻松松领走一笔创作补助， 这财富再分配搞得可真他妈操蛋。 都说比日本更可恨的是给日本当走狗的，以后大概会有人编一部《亲资本主义者人名辞典》。 亲资本主义者人名辞典 1 2 3 4 5 6 有人穷得没饭吃，却有人拿钱去画自己想画的画。这就是那些人的辞典","zh-Hant":"有些人躲在沒人看得見的逃生梯上，扒完一個超商便當，喘口氣，又得回去幹活。 再看有些人，就因為沒上班，輕輕鬆鬆領走一筆創作補助， 這財富重分配搞得可真他媽有夠爛。 都說比日本更可恨的是給日本當走狗的，以後大概會有人編一部《親資本主義者人名辭典》。 親資本主義者人名辭典 1 2 3 4 5 6 有人窮得沒飯吃，卻有人拿錢去畫自己想畫的畫。這就是那些人的辭典"},"height":900.0,"mask":"masks/1337.png","original":"어떤 사람들은 아무도 못 보는 비상계단에 앉아서 편의점 도시락 까먹고 쉬다가 다시 일하러 갈 때 어떤 사람들은 일 안 한다고 설렁설렁 창작지원금 타가는 거 보면 부의 재분배 아주 개좆같이 되고 있구나 일본보다 친일앞잡이가 더 밉다고 아마 나중에 친자본주의인명사전 편찬될 것임 친자본주의인명사전 1 2 3 4 5 6 돈 없어서 밥 굶는 사람들이 있는데 자기 그림 그리겠다고 돈을 받아간 사람들 사전","lines":[
      {"x":34,"y":188,"width":405,"size":21,"en":"Some people sit out of sight on the fire stairs,\neat a convenience store lunch, catch their\nbreath and go right back to work.","ja":"人目につかない非常階段に座って、\nコンビニ弁当をかっ食らって、ひと息ついて\nまた働きに戻る人がいる一方で、","zh-Hans":"有些人躲在没人看得见的消防楼梯上，\n扒完一盒便利店便当，歇口气，\n又得回去干活。","zh-Hant":"有些人躲在沒人看得見的逃生梯上，\n扒完一個超商便當，喘口氣，\n又得回去幹活。"},
      {"x":464,"y":189,"width":402,"size":21,"en":"Then I see others breeze in and collect\nan arts grant just for not working.","ja":"働いてないってだけで、ちゃっかり\n創作助成金をもらってく奴らを見ると、","zh-Hans":"再看有些人，就因为没上班，\n轻轻松松领走一笔创作补助，","zh-Hant":"再看有些人，就因為沒上班，\n輕輕鬆鬆領走一筆創作補助，"},
      {"x":34,"y":494,"width":399,"size":24,"en":"What a fucking joke wealth redistribution is.","ja":"富の再分配もクソったれだな。","zh-Hans":"这财富再分配搞得可真他妈操蛋。","zh-Hant":"這財富重分配搞得可真他媽有夠爛。"},
      {"x":464,"y":487,"width":404,"size":21,"en":"They say Japan’s lackeys are even more hated\nthan Japan. Someday they’ll probably put out a\nDirectory of Capitalist Collaborators.","ja":"日本より憎いのは日本の手先っていうし、\nそのうち『親資本主義者人名事典』でも\n編まれるだろう。","zh-Hans":"都说比日本更可恨的是给日本当走狗的，\n以后大概会有人编一部\n《亲资本主义者人名辞典》。","zh-Hant":"都說比日本更可恨的是給日本當走狗的，\n以後大概會有人編一部\n《親資本主義者人名辭典》。"},
      {"x":569.43,"y":582,"width":112,"size":10.5,"angle":90,"stroke":"none","en":"Directory of Capitalist Collaborators","ja":"親資本主義者人名事典","zh-Hans":"亲资本主义者人名辞典","zh-Hant":"親資本主義者人名辭典"},
      {"x":587.76,"y":578,"width":121,"size":11,"angle":90,"stroke":"none","en":"Directory of Capitalist Collaborators","ja":"親資本主義者人名事典","zh-Hans":"亲资本主义者人名辞典","zh-Hant":"親資本主義者人名辭典"},
      {"x":605.92,"y":573,"width":129,"size":12,"angle":90,"stroke":"none","en":"Directory of Capitalist Collaborators","ja":"親資本主義者人名事典","zh-Hans":"亲资本主义者人名辞典","zh-Hant":"親資本主義者人名辭典"},
      {"x":625.58,"y":567,"width":140,"size":13,"angle":90,"stroke":"none","en":"Directory of Capitalist Collaborators","ja":"親資本主義者人名事典","zh-Hans":"亲资本主义者人名辞典","zh-Hant":"親資本主義者人名辭典"},
      {"x":645.24,"y":562,"width":148,"size":14,"angle":90,"stroke":"none","en":"Directory of Capitalist Collaborators","ja":"親資本主義者人名事典","zh-Hans":"亲资本主义者人名辞典","zh-Hant":"親資本主義者人名辭典"},
      {"x":667.9,"y":556,"width":157,"size":15,"angle":90,"stroke":"none","en":"Directory of Capitalist Collaborators","ja":"親資本主義者人名事典","zh-Hans":"亲资本主义者人名辞典","zh-Hant":"親資本主義者人名辭典"},
      {"x":718,"y":588,"width":53,"size":12,"align":"middle","stroke":"none","en":"A directory\nof people\nwho took\nmoney to\ndraw their\nown pictures\nwhile others\ncouldn’t\nafford food","ja":"食う金も\nない人が\nいるのに\n自分の絵を\n描きたいと\n金をもらった\n人たちの\n事典","zh-Hans":"有人穷得\n没饭吃，\n却有人拿钱\n去画自己\n想画的画。\n这就是那些\n人的辞典","zh-Hant":"有人窮得\n沒飯吃，\n卻有人拿錢\n去畫自己\n想畫的畫。\n這就是那些\n人的辭典"}
  ]},
  "0065": {"transcript":{"en":"There’s a Turkish saying that you have to step on the stairs to get up them. So what, am I supposed to go up or not? Should I feel bad for the steps I’m standing on? Or just go ahead and trample them? Spell it out so people can climb over each other’s heads guilt-free. Then I can go along with the crowd and never have to look back at what I might’ve been stepping on all my life without even knowing it. Or else I could just act like I’ve never climbed a single step in my life.","ja":"トルコのことわざで、階段は踏まなきゃ上れないってのがあるけど、で、上れっての？上るなっての？ 今踏んでる段に申し訳なく思えっての？それとも遠慮なく踏みにじれっての？ そこをはっきり決めてくれりゃ、みんな罪悪感もなく人の頭を踏んで上れるし、俺もその場のノリに乗っかって、今まで知らず知らずに何を踏んできたかなんて振り返らずに済むじゃん。 そうじゃなきゃ、一度も階段なんか上ったことないって顔もできるじゃん。","zh-Hans":"听说土耳其有句谚语，说得踩着台阶才能上楼梯。那到底是叫我上去，还是叫我别上去？ 是要我觉得对不起脚下踩的台阶，还是叫我别犹豫，尽管往死里踩？ 你倒是给个准话啊，这样大家才能毫无负罪感地踩着别人的脑袋往上爬，我也好跟着大伙儿混过去，省得回头想我这辈子是不是也在不知不觉中踩过什么。 要不然，我也好装作这辈子连一级台阶都没上过啊。","zh-Hant":"聽說土耳其有句諺語，說得踩著階梯才能上樓。那到底是叫我上去，還是叫我別上去？ 是要我覺得對不起腳下踩的階梯，還是叫我別猶豫，儘管往死裡踩？ 你倒是說清楚啊，這樣大家才能毫無罪惡感地踩著別人的頭往上爬，我也好跟著大夥混過去，省得回頭想我這輩子是不是也在不知不覺中踩過什麼。 不然，我也好裝作這輩子連一階樓梯都沒爬過啊。"},"height":900.0,"mask":"masks/0065.png","precompose":true,"original":"터키속담에 계단을 밟아야 계단 위로 올라설 수 있다는 말이 있던데 그래서 올라가라고 올라가지 마라고 니가 밟고 있는 계단에 미안함을 느끼라고 아니면 주저말고 짓밟으라고 그걸 딱 정해줘야 사람들이 죄책감 없이 남들 머리 위로 올라가고 나도 그 분위기에 묻어가 혹시 지금껏 살면서 나도 모르게 밟아왔던 것을 되돌아볼 필요가 없을 거 아냐 아니라면 한 번도 계단 위로 올라간 적 없는 것처럼 굴든가 할 거 아냐","lines":[
      {"x":27,"y":179,"width":408,"size":23,"en":"There’s a Turkish saying that you have to\nstep on the stairs to get up them. So what,\nam I supposed to go up or not?","ja":"トルコのことわざで、階段は踏まなきゃ\n上れないってのがあるけど、で、上れっての？\n上るなっての？","zh-Hans":"听说土耳其有句谚语，说得踩着台阶\n才能上楼梯。那到底是叫我上去，\n还是叫我别上去？","zh-Hant":"聽說土耳其有句諺語，說得踩著階梯\n才能上樓。那到底是叫我上去，\n還是叫我別上去？"},
      {"x":464,"y":178,"width":410,"size":23,"en":"Should I feel bad for the steps I’m standing on?\nOr just go ahead and trample them?","ja":"今踏んでる段に申し訳なく思えっての？\nそれとも遠慮なく踏みにじれっての？","zh-Hans":"是要我觉得对不起脚下踩的台阶，\n还是叫我别犹豫，尽管往死里踩？","zh-Hant":"是要我覺得對不起腳下踩的階梯，\n還是叫我別猶豫，儘管往死裡踩？"},
      {"x":28,"y":488,"width":407,"size":22,"en":"Spell it out so people can climb over each\nother’s heads guilt-free. Then I can go along\nwith the crowd and never have to look back\nat what I might’ve been stepping on all my\nlife without even knowing it.","ja":"そこをはっきり決めてくれりゃ、みんな\n罪悪感もなく人の頭を踏んで上れるし、\n俺もその場のノリに乗っかって、今まで\n知らず知らずに何を踏んできたかなんて\n振り返らずに済むじゃん。","zh-Hans":"你倒是给个准话啊，这样大家才能\n毫无负罪感地踩着别人的脑袋往上爬，\n我也好跟着大伙儿混过去，省得回头想\n我这辈子是不是也在不知不觉中\n踩过什么。","zh-Hant":"你倒是說清楚啊，這樣大家才能\n毫無罪惡感地踩著別人的頭往上爬，\n我也好跟著大夥混過去，省得回頭想\n我這輩子是不是也在不知不覺中\n踩過什麼。"},
      {"x":464,"y":488,"width":407,"size":23,"en":"Or else I could just act like I’ve never\nclimbed a single step in my life.","ja":"そうじゃなきゃ、一度も階段なんか\n上ったことないって顔もできるじゃん。","zh-Hans":"要不然，我也好装作这辈子\n连一级台阶都没上过啊。","zh-Hant":"不然，我也好裝作這輩子\n連一階樓梯都沒爬過啊。"}
  ]},
  "0197": {"transcript":{"en":"Apparently people with depression see their own traits far more realistically than average, so they can see perfectly clearly that they’re nothing special. So the pain of depression comes from all the other people who can’t see reality for what it is? Yeah. Depression isn’t being different. It’s being right (correct). I don’t deserve to be loved… (TRUE) No! You’re— (This fucker doesn’t know shit.) Turns out they were aliens who couldn’t explain how a computer works to an ant.","ja":"うつ病の人は、自分の特徴を平均よりずっと現実的に評価するから、自分が特別じゃないことがはっきりわかるんだって。 じゃあ、うつ病で苦しむのは、現実をちゃんと見られない残りの人たちのせいってこと？ そう。うつ病は、人と違うんじゃなくて、正しい（correct）んだ。 僕なんか愛される資格ないよ…(TRUE) 違うよ！ 君は （クソ野郎、何も知らねえくせに） 彼らはアリにコンピューターの仕組みを説明できずにいる宇宙人だったんだ。","zh-Hans":"听说抑郁症患者对自身特点的评价比一般人客观得多，所以能看得一清二楚，自己没什么特别的。 那抑郁症的痛苦就是剩下那些看不清现实的人造成的喽？ 对。抑郁症不是与众不同，是对（correct）。 我不配被爱……(TRUE) 不对！你明明 （这傻逼懂个屁） 原来他们是没法跟蚂蚁解释电脑工作原理的外星人。","zh-Hant":"聽說憂鬱症患者對自身特質的評價比一般人實際得多，所以能看得一清二楚，自己沒什麼特別的。 那憂鬱症的痛苦就是剩下那些看不清現實的人造成的囉？ 對。憂鬱症不是與眾不同，是對（correct）。 我不配被愛……(TRUE) 不對！你明明 （這王八蛋懂個屁） 原來他們是沒法跟螞蟻解釋電腦運作原理的外星人。"},"height":900.0,"mask":"masks/0197.png","original":"우울증에 걸린 사람은 자신의 특징을 평균보다 훨씬 현실적으로 평가해서 자신이 특별하지 않음을 똑똑히 볼 수 있대 그럼 우울증의 고통은 현실을 똑바로 보지 못하는 나머지 사람들 때문에 느끼는 거네? 어 맞아 우울증은 다른 것이 아니라 맞는(correct) 것이지 난 사랑 받을 자격이 없어... (TRUE) 아니야! 넌 (좆도 모르는 씨발새끼) 그들은 개미에게 컴퓨터의 작동원리를 설명하지 못하는 외계인이었던 것이야","lines":[
      {"x":28,"y":178,"width":411,"size":22,"en":"Apparently people with depression see their\nown traits far more realistically than average,\nso they can see perfectly clearly that they’re\nnothing special.","ja":"うつ病の人は、自分の特徴を平均よりずっと\n現実的に評価するから、自分が特別じゃない\nことがはっきりわかるんだって。","zh-Hans":"听说抑郁症患者对自身特点的评价\n比一般人客观得多，所以能看得一清二楚，\n自己没什么特别的。","zh-Hant":"聽說憂鬱症患者對自身特質的評價\n比一般人實際得多，所以能看得一清二楚，\n自己沒什麼特別的。"},
      {"x":465,"y":179,"width":403,"size":22,"en":"So the pain of depression comes from all\nthe other people who can’t see reality\nfor what it is?","ja":"じゃあ、うつ病で苦しむのは、現実を\nちゃんと見られない残りの人たちの\nせいってこと？","zh-Hans":"那抑郁症的痛苦就是剩下那些\n看不清现实的人造成的喽？","zh-Hant":"那憂鬱症的痛苦就是剩下那些\n看不清現實的人造成的囉？"},
      {"x":28,"y":486,"width":406,"size":22,"en":"Yeah. Depression isn’t being different.\nIt’s being right (correct).","ja":"そう。うつ病は、人と違うんじゃなくて、\n正しい（correct）んだ。","zh-Hans":"对。抑郁症不是与众不同，\n是对（correct）。","zh-Hant":"對。憂鬱症不是與眾不同，\n是對（correct）。"},
      {"x":158,"y":674,"width":142,"size":21,"en":"I don’t deserve\nto be loved…\n(TRUE)","ja":"僕なんか愛される\n資格ないよ…\n(TRUE)","zh-Hans":"我不配\n被爱……\n(TRUE)","zh-Hant":"我不配\n被愛……\n(TRUE)"},
      {"x":230,"y":606,"width":110,"size":20,"en":"No! You’re—","ja":"違うよ！ 君は","zh-Hans":"不对！你明明","zh-Hant":"不對！你明明"},
      {"x":315,"y":706,"width":124,"size":18,"en":"(This fucker\ndoesn’t know shit.)","ja":"（クソ野郎、\n何も知らねえくせに）","zh-Hans":"（这傻逼\n懂个屁）","zh-Hant":"（這王八蛋\n懂個屁）"},
      {"x":465,"y":488,"width":407,"size":22,"en":"Turns out they were aliens who couldn’t\nexplain how a computer works to an ant.","ja":"彼らはアリにコンピューターの仕組みを\n説明できずにいる宇宙人だったんだ。","zh-Hans":"原来他们是没法跟蚂蚁解释\n电脑工作原理的外星人。","zh-Hant":"原來他們是沒法跟螞蟻解釋\n電腦運作原理的外星人。"}
  ]},
  "0005": {"transcript":{"en":"“How can I be loved if I don’t know how?” Well, it’s not like we fell in love because we knew how, either ㅠ It just sort of happened hehe So it’s nobody’s fault that you weren’t loved, hehe. We just haven’t invented a way to love even someone like this yet ㅠ Modern civilization has its limits ㅠ But that’s exactly what “loving yourself” is for~^^ Even love is DIY. Even if the whole world dumps me~ @@@ (your name) won’t~","ja":"愛され方も知らないのにどうやって愛されるのかって？ 私たちだって愛し方を知ってて愛したわけじゃないですしねㅠ自然にそうなっちゃって笑 だからあなたが愛されなかったのは誰のせいでもありません笑 こういう人でも愛せる方法がまだ発明されてないんですㅠ現代文明の限界ㅠ でも、そんなときのためにあるのが「自分を愛すること」なんです～^^愛もDIY 世界が僕を見捨てても～@@@（自分の名前）は見捨てない～","zh-Hans":"你问，不知道怎么被爱，又怎么能被爱呢？我们也不是因为懂得怎么去爱才爱上的呀ㅠ自然而然就爱上了，嘿嘿 所以你没能被爱，谁都不怪，嘿嘿。只是连这种人都能爱上的方法，至今还没发明出来ㅠ现代文明的局限啊ㅠ 不过，正是为了这种时候，才有了「爱自己」这回事～^^爱也要DIY 就算全世界都抛弃我～@@@(自己的名字)不抛弃我～","zh-Hant":"你問，不知道怎麼被愛，又怎麼能被愛呢？我們也不是因為懂得怎麼去愛才愛上的呀ㅠ自然而然就愛上了，嘿嘿 所以你沒能被愛，誰都不怪，嘿嘿。只是連這種人都能愛上的方法，至今還沒發明出來ㅠ現代文明的極限啊ㅠ 不過，正是為了這種時候，才有了「愛自己」這回事～^^愛也要DIY 就算全世界都拋棄我～@@@(自己的名字)不拋棄我～"},"height":900.0,"mask":"masks/0005.png","original":"사랑 받는 법을 모르는데 어떻게 사랑을 받냐구요? 저희도 사랑하는 법을 알아서 사랑한 건 아니니까요ㅠ 그냥 저절로 되드라ㅎ 그러므로 당신이 사랑 받지 못한 것은 누구의 잘못도 아니에요ㅎ 이런 사람도 사랑할 수 있는 방법이 아직 발명되지 못했기 때문입니다ㅠ 현대문명의 한계ㅠ 하지만 그럴 때를 위해 존재하는 것이 바로 \"스스로를 사랑하는 것\"~^^ 사랑도 DIY 이 세상 날 버려도~ @@@(자기 이름) 안 버려~","lines":[
      {"x":27,"y":184,"width":411,"size":22,"en":"“How can I be loved if I don’t know how?”\nWell, it’s not like we fell in love because we\nknew how, either ㅠ It just sort of happened\nhehe","ja":"愛され方も知らないのにどうやって\n愛されるのかって？ 私たちだって愛し方を\n知ってて愛したわけじゃないですしねㅠ\n自然にそうなっちゃって笑","zh-Hans":"你问，不知道怎么被爱，又怎么能被爱呢？\n我们也不是因为懂得怎么去爱才爱上的呀ㅠ\n自然而然就爱上了，嘿嘿","zh-Hant":"你問，不知道怎麼被愛，又怎麼能被愛呢？\n我們也不是因為懂得怎麼去愛才愛上的呀ㅠ\n自然而然就愛上了，嘿嘿"},
      {"x":464,"y":184,"width":409,"size":22,"en":"So it’s nobody’s fault that you weren’t loved,\nhehe. We just haven’t invented a way to love\neven someone like this yet ㅠ Modern civilization\nhas its limits ㅠ","ja":"だからあなたが愛されなかったのは誰の\nせいでもありません笑 こういう人でも\n愛せる方法がまだ発明されてないんですㅠ\n現代文明の限界ㅠ","zh-Hans":"所以你没能被爱，谁都不怪，嘿嘿。\n只是连这种人都能爱上的方法，\n至今还没发明出来ㅠ\n现代文明的局限啊ㅠ","zh-Hant":"所以你沒能被愛，誰都不怪，嘿嘿。\n只是連這種人都能愛上的方法，\n至今還沒發明出來ㅠ\n現代文明的極限啊ㅠ"},
      {"x":28,"y":496,"width":401,"size":23,"en":"But that’s exactly what “loving yourself”\nis for~^^\nEven love is DIY.","ja":"でも、そんなときのためにあるのが\n「自分を愛すること」なんです～^^\n愛もDIY","zh-Hans":"不过，正是为了这种时候，\n才有了「爱自己」这回事～^^\n爱也要DIY","zh-Hant":"不過，正是為了這種時候，\n才有了「愛自己」這回事～^^\n愛也要DIY"},
      {"x":575,"y":711,"width":298,"size":22,"en":"Even if the whole world dumps me~\n@@@ (your name) won’t~","ja":"世界が僕を見捨てても～\n@@@（自分の名前）は見捨てない～","zh-Hans":"就算全世界都抛弃我～\n@@@(自己的名字)不抛弃我～","zh-Hant":"就算全世界都拋棄我～\n@@@(自己的名字)不拋棄我～"}
  ]},
  "1270": {"transcript":{"en":"Whether I care what people think of me or make up my mind not to care, either way I’m taking my cues from people I made up myself. Am I worrying about what others think? Am I worrying about what others think? So I can hardly call that progress. If anything, I’d say I’ve got myself stuck in a horrible paradox. Heh. Unlike others, I don’t care what others think.","ja":"人の目が気になるのも、 人の目なんか気にしないと決めるのも、 結局、自分で想定した架空の他人の顔色をうかがってるだけだ。 もしかして私、人の目を気にしてる？ もしかして私、人の目を気にしてる？ そこに進歩のかけらも見いだせません。むしろ、とんでもないパラドックスに陥ってしまったと言えるでしょう。 ククッ、僕は人と違って人の目なんか気にしないぞ。","zh-Hans":"不管是在意别人的眼光， 还是下定决心不去在意别人的眼光， 说到底，我都只是在看自己想象出来的那些人的脸色。 我是不是在意别人的眼光了？ 我是不是在意别人的眼光了？ 所以这根本谈不上有什么进步，倒不如说，我陷入了一个可怕的悖论。 嘿嘿，我可不像别人那样，在乎别人怎么看我。","zh-Hant":"不管是在意別人的眼光， 還是下定決心不去在意別人的眼光， 說到底，我都只是在看自己想像出來的那些人的臉色。 我是不是在意別人的眼光了？ 我是不是在意別人的眼光了？ 所以這根本談不上有什麼進步，倒不如說，我陷入了一個可怕的悖論。 嘿嘿，我可不像別人那樣，在乎別人怎麼看我。"},"height":900.0,"mask":"masks/1270.png","original":"남들의 시선을 신경쓰는 마음이나 남들의 시선을 신경쓰지 않겠다는 마음이나 똑같이 내가 상정한 가상의 눈치를 보는 것뿐이라서 혹시 내가 남들의 시선을 신경쓰고 있는 것은 아닌가? 혹시 내가 남들의 시선을 신경쓰고 있는 것은 아닌가? 거기에 무슨 발전적인 면모가 있다고 할 수는 전혀 없고 오히려 끔찍한 패러독스에 빠져버렸다고 볼 수 있겠습니다 쿠쿡 나는 남들처럼 남들 눈치따윈 보지 않는다고","lines":[
      {"x":34,"y":191,"width":402,"size":24,"en":"Whether I care what people think of me","ja":"人の目が気になるのも、","zh-Hans":"不管是在意别人的眼光，","zh-Hant":"不管是在意別人的眼光，"},
      {"x":462,"y":191,"width":407,"size":24,"en":"or make up my mind not to care,","ja":"人の目なんか気にしないと決めるのも、","zh-Hans":"还是下定决心不去在意别人的眼光，","zh-Hant":"還是下定決心不去在意別人的眼光，"},
      {"x":34,"y":491,"width":397,"size":21,"en":"either way I’m taking my cues from people\nI made up myself.","ja":"結局、自分で想定した架空の他人の\n顔色をうかがってるだけだ。","zh-Hans":"说到底，我都只是在看自己想象出来的\n那些人的脸色。","zh-Hant":"說到底，我都只是在看自己想像出來的\n那些人的臉色。"},
      {"x":354,"y":540,"width":131,"size":18,"align":"middle","en":"Am I worrying\nabout what\nothers think?","ja":"もしかして私、\n人の目を気に\nしてる？","zh-Hans":"我是不是\n在意别人的\n眼光了？","zh-Hant":"我是不是\n在意別人的\n眼光了？"},
      {"x":136,"y":717,"width":139,"size":18,"align":"middle","en":"Am I worrying\nabout what\nothers think?","ja":"もしかして私、\n人の目を気に\nしてる？","zh-Hans":"我是不是\n在意别人的\n眼光了？","zh-Hant":"我是不是\n在意別人的\n眼光了？"},
      {"x":462,"y":494,"width":405,"size":22,"en":"So I can hardly call that progress. If anything,\nI’d say I’ve got myself stuck in a horrible\nparadox.","ja":"そこに進歩のかけらも見いだせません。\nむしろ、とんでもないパラドックスに\n陥ってしまったと言えるでしょう。","zh-Hans":"所以这根本谈不上有什么进步，\n倒不如说，我陷入了一个可怕的悖论。","zh-Hant":"所以這根本談不上有什麼進步，\n倒不如說，我陷入了一個可怕的悖論。"},
      {"x":554,"y":677,"width":125,"size":16,"align":"middle","en":"Heh. Unlike others,\nI don’t care what\nothers think.","ja":"ククッ、僕は人と\n違って人の目なんか\n気にしないぞ。","zh-Hans":"嘿嘿，我可不像别人\n那样，在乎别人\n怎么看我。","zh-Hant":"嘿嘿，我可不像別人\n那樣，在乎別人\n怎麼看我。"}
  ]},
  "0420": {"transcript":{"en":"The Protestant Ethic and the Spirit of Neoliberalism In the parable of the talents in Matthew 25, the last servant got the least of the three, yet he’s content with what he has, accepts himself just as he is and practices self-compassion. This measly sum won’t do! I’ll trade with it and make more. Heh heh! For that sin, he’s stripped of what little he has and kicked out of the house. You wicked, lazy servant! Cast this worthless servant into the outer darkness! There he shall weep and gnash his teeth.","ja":"プロテスタンティズムの倫理と新自由主義の精神 マタイによる福音書25章のタラントンのたとえで、最後の僕が受け取ったのは三人の中で一番少なかったのですが、 持っているもので満足し、ありのままの自分を肯定して、セルフ・コンパッションを実践しています。 たったこれっぽっちで満足できるか。これで商売してもっと稼ぐぞ。ケケッ！ その罪で、持っていたものまで取り上げられ、家を追い出されるんですね。 悪い怠け者の僕め！ この役立たずの僕を外の暗闇に放り出せ。そこで泣きわめいて歯ぎしりするだろう。","zh-Hans":"新教伦理与新自由主义精神 《马太福音》第25章有个按才受托的比喻，最后那个仆人分到的钱是三人中最少的， 可他知足常乐，肯定原本的自己，践行着自我关怀。 就这么点钱，我才不满足呢！拿去做生意，赚更多钱，嘿嘿！ 就因为犯了这条罪，连他原有的也被夺走，人还被赶出了家门。 你这又恶又懒的仆人！ 把这无用的仆人赶到外面的黑暗里去！在那里，他要哀哭切齿了。","zh-Hant":"新教倫理與新自由主義精神 《馬太福音》第25章有個按才受託的比喻，最後那個僕人分到的錢是三人中最少的， 可他知足常樂，肯定原本的自己，實踐著自我慈悲。 就這麼點錢，我才不滿足呢！拿去做生意，賺更多錢，嘿嘿！ 就因為犯了這條罪，連他原有的也被奪走，人還被趕出了家門。 你這又惡又懶的僕人！ 把這無用的僕人趕到外面的黑暗裡去！在那裡，他要哀哭切齒了。"},"height":900.0,"mask":"masks/0420.png","original":"프로테스탄티즘의 윤리와 신자유주의 정신 마태복음 25장 달란트의 비유에서 마지막 종은 셋 중 가장 적게 받았지만 가진 것에 만족하고 있는 그대로의 자신을 긍정하며 자기자비를 실천하는 모습을 보입니다 난 겨우 이깟걸로 만족 못 하니까 이걸로 장사해서 더 벌어야지 케케! 그 죄로 있는 것마저 빼앗기고 집에서 내쫓기게 되죠 악하고 게으른 종아 이 무익한 종을 바깥 어두운 데로 내쫓으라 거기서 슬피 울며 이를 갈리라","lines":[
      {"x":450,"y":157,"width":857,"size":43,"align":"middle","weight":700,"en":"The Protestant Ethic and the Spirit of Neoliberalism","ja":"プロテスタンティズムの倫理と新自由主義の精神","zh-Hans":"新教伦理与新自由主义精神","zh-Hant":"新教倫理與新自由主義精神"},
      {"x":27,"y":199,"width":407,"size":23,"en":"In the parable of the talents in Matthew 25,\nthe last servant got the least of the three,","ja":"マタイによる福音書25章のタラントンの\nたとえで、最後の僕が受け取ったのは\n三人の中で一番少なかったのですが、","zh-Hans":"《马太福音》第25章有个按才受托的比喻，\n最后那个仆人分到的钱是三人中最少的，","zh-Hant":"《馬太福音》第25章有個按才受託的比喻，\n最後那個僕人分到的錢是三人中最少的，"},
      {"x":465,"y":199,"width":405,"size":22,"en":"yet he’s content with what he has, accepts\nhimself just as he is and practices\nself-compassion.","ja":"持っているもので満足し、ありのままの\n自分を肯定して、セルフ・コンパッションを\n実践しています。","zh-Hans":"可他知足常乐，肯定原本的自己，\n践行着自我关怀。","zh-Hant":"可他知足常樂，肯定原本的自己，\n實踐著自我慈悲。"},
      {"x":466,"y":360,"width":171,"size":21,"en":"This measly sum\nwon’t do! I’ll trade\nwith it and make\nmore. Heh heh!","ja":"たったこれっぽっちで\n満足できるか。これで\n商売してもっと稼ぐぞ。\nケケッ！","zh-Hans":"就这么点钱，\n我才不满足呢！\n拿去做生意，\n赚更多钱，嘿嘿！","zh-Hant":"就這麼點錢，\n我才不滿足呢！\n拿去做生意，\n賺更多錢，嘿嘿！"},
      {"x":27,"y":511,"width":401,"size":22,"en":"For that sin, he’s stripped of what little he has\nand kicked out of the house.","ja":"その罪で、持っていたものまで取り上げられ、\n家を追い出されるんですね。","zh-Hans":"就因为犯了这条罪，连他原有的也被夺走，\n人还被赶出了家门。","zh-Hant":"就因為犯了這條罪，連他原有的也被奪走，\n人還被趕出了家門。"},
      {"x":396,"y":565,"width":78,"size":22,"align":"middle","en":"You wicked,\nlazy\nservant!","ja":"悪い\n怠け者の\n僕め！","zh-Hans":"你这又恶\n又懒的\n仆人！","zh-Hant":"你這又惡\n又懶的\n僕人！"},
      {"x":744,"y":511,"width":234,"size":21,"align":"middle","en":"Cast this worthless servant\ninto the outer darkness!\nThere he shall weep and\ngnash his teeth.","ja":"この役立たずの僕を外の暗闇に\n放り出せ。そこで泣きわめいて\n歯ぎしりするだろう。","zh-Hans":"把这无用的仆人赶到\n外面的黑暗里去！在那里，\n他要哀哭切齿了。","zh-Hant":"把這無用的僕人趕到\n外面的黑暗裡去！在那裡，\n他要哀哭切齒了。"}
  ]},
  "0397": {"transcript":{"en":"“Happiness and misery give rise to each other. It takes both to achieve harmony.” The Tao Te Ching says something along those lines. In today’s terms, that’d be something like “Take comfort in other people’s misery.” Hire Outsource – Outsourcing Misery Put another way, even one person’s worthless misery can be reborn as content when it finds the right context. But there was no suitable platform to serve as a garden where happiness could grow. So people couldn’t put enough misery on display, and society grew sick.","ja":"「幸福と不幸は互いを生み、両方あってこそ調和する」って、『道徳経』にだいたいそんなことが書いてあるんですけど、 今風に言えば「他人の不幸で自分を慰めろ」ってとこですかね。 Hire Outsource －不幸の外注化 逆に言えば、何の価値もない個人の不幸も、コンテクストに出会えばコンテンツに生まれ変わるんです。 ところが、幸せを育てる畑になるような手頃なプラットフォームがなかったため、不幸の展示は十分に行われず、社会は病んでいきました。","zh-Hans":"「幸福与不幸相生，二者并存方能和谐。」《道德经》里大概有这么一句话。 用现在的话说，大概就是「拿别人的不幸来安慰自己」吧。 Hire Outsource —不幸的外包 反过来说，哪怕是毫无价值的个人不幸，一旦有了语境，就能摇身一变，成为内容。 可惜没有合适的平台充当培育幸福的菜园，不幸没能得到充分展示，社会也就渐渐病了。","zh-Hant":"「幸福與不幸相生，兩者並存方能和諧。」《道德經》裡大概有這麼一句話。 用現在的話說，大概就是「拿別人的不幸來安慰自己」吧。 Hire Outsource —不幸的外包 反過來說，哪怕是毫無價值的個人不幸，一旦有了脈絡，就能搖身一變，成為內容。 可惜沒有合適的平台充當培育幸福的菜園，不幸沒能得到充分展示，社會也就漸漸病了。"},"height":900.0,"mask":"masks/0397.png","original":"\"행복과 불행은 서로가 낳는 것이고, 서로가 있어야 조화를 이룬다.\" 도덕경에는 대충 이런 비슷한 말이 있는데요 요즘 말로 하면 타인의 불행을 나의 위안으로 삼아라 정도가 되겠네요 Hire Outsource -불행의 외주화 반대로 말하면 아무 가치 없는 개인의 불행도 컨텍스트를 만나 컨텐츠로 새롭게 태어난다는 것입니다 하지만 행복의 텃밭 역할을 할 알맞은 플랫폼이 부재해 불행전시는 충분히 이뤄지지 못했고 사회는 병들어갔습니다","lines":[
      {"x":28,"y":179,"width":408,"size":22,"en":"“Happiness and misery give rise to each other.\nIt takes both to achieve harmony.” The Tao Te\nChing says something along those lines.","ja":"「幸福と不幸は互いを生み、両方あってこそ\n調和する」って、『道徳経』にだいたい\nそんなことが書いてあるんですけど、","zh-Hans":"「幸福与不幸相生，二者并存方能和谐。」\n《道德经》里大概有这么一句话。","zh-Hant":"「幸福與不幸相生，兩者並存方能和諧。」\n《道德經》裡大概有這麼一句話。"},
      {"x":466,"y":179,"width":405,"size":22,"en":"In today’s terms, that’d be something like\n“Take comfort in other people’s misery.”","ja":"今風に言えば「他人の不幸で自分を慰めろ」\nってとこですかね。","zh-Hans":"用现在的话说，大概就是\n「拿别人的不幸来安慰自己」吧。","zh-Hant":"用現在的話說，大概就是\n「拿別人的不幸來安慰自己」吧。"},
      {"x":26,"y":505,"width":409,"size":36,"weight":700,"en":"– Outsourcing Misery","ja":"－不幸の外注化","zh-Hans":"—不幸的外包","zh-Hant":"—不幸的外包"},
      {"x":26,"y":545,"width":412,"size":22,"en":"Put another way, even one person’s worthless\nmisery can be reborn as content when it finds\nthe right context.","ja":"逆に言えば、何の価値もない個人の不幸も、\nコンテクストに出会えばコンテンツに\n生まれ変わるんです。","zh-Hans":"反过来说，哪怕是毫无价值的个人不幸，\n一旦有了语境，就能摇身一变，成为内容。","zh-Hant":"反過來說，哪怕是毫無價值的個人不幸，\n一旦有了脈絡，就能搖身一變，成為內容。"},
      {"x":466,"y":487,"width":404,"size":22,"en":"But there was no suitable platform to serve as\na garden where happiness could grow. So\npeople couldn’t put enough misery on display,\nand society grew sick.","ja":"ところが、幸せを育てる畑になるような\n手頃なプラットフォームがなかったため、\n不幸の展示は十分に行われず、\n社会は病んでいきました。","zh-Hans":"可惜没有合适的平台充当培育幸福的菜园，\n不幸没能得到充分展示，\n社会也就渐渐病了。","zh-Hant":"可惜沒有合適的平台充當培育幸福的菜園，\n不幸沒能得到充分展示，\n社會也就漸漸病了。"}
  ]},
  "0063": {"transcript":{"en":"Seeing beggars always made me uneasy. That half-wit beggar, all swollen up, smiling beside the old ladies with their street stalls. But once you start feeling pity, there’s no end to it. Ta-da! Oh no! A lost baby ant!! So many people in the world deserve pity, and I’ve only got so much pity to spare, so now I don’t even give the beggars I pass a second thought. I feel sorriest for whoever’s next to me. Huh? Not you.","ja":"物乞いを見ると、いつも胸が痛んだ。 露店のおばあさんたちの隣で、体がパンパンにむくんだまま笑ってた、あのバカな物乞いのおじさん。 でも、かわいそうだと思い始めたらきりがない。 ババーン ああっ、迷子のアリの赤ちゃんだ!! 世の中には気の毒な人があまりにも多くて、 私の同情には限りがあるから、 今じゃ、道ですれ違う物乞いなんて気にも留めない。 いちばんかわいそうなのは私の隣にいる人。 はあ？ お前じゃない","zh-Hans":"每次看见乞丐，我心里总不是滋味。 浑身浮肿，坐在摆摊的老奶奶们身旁笑的那个傻乞丐大叔。 可一旦动了恻隐之心，就没完没了了。 噔噔！ 哎呀，小蚂蚁宝宝迷路了！！ 世上可怜的人实在太多， 而我的同情心就那么一点， 所以现在路过乞丐身边，我连想都懒得想了。 最可怜的就是我身边的人。 哈？ 没说你。","zh-Hant":"每次看見乞丐，我心裡總不是滋味。 全身浮腫，坐在擺攤的阿婆們旁邊笑的那個傻乞丐大叔。 可一旦動了惻隱之心，就沒完沒了了。 噔噔！ 哎呀，小螞蟻寶寶迷路了！！ 世上可憐的人實在太多， 而我的同情心就那麼一點， 所以現在路過乞丐身邊，我連想都懶得想了。 最可憐的就是我身邊的人。 蛤？ 沒說你。"},"height":1280.548,"mask":"masks/0063.png","precompose":true,"original":"난 거지들을 보면 항상 마음이 불편했다. 몸은 팅팅 부어서 노점상 할머니들 옆에서 웃고 있던 바보 거지 아저씨 하지만 연민을 가지기 시작하면 끝이 없다 빠밤 저런 길을 잃은 아기개미야!! 세상에 불쌍한 사람들은 너무나 많고 내가 품을 수 있는 연민은 별로 없으니 지나가다 보는 거지들에게는 이제 신경쓰지도 않는다 내 옆에 있는 사람이 제일 불쌍함 하아? 너 말고","lines":[
      {"x":22,"y":52,"width":415,"size":23,"en":"Seeing beggars always made me uneasy.","ja":"物乞いを見ると、いつも胸が痛んだ。","zh-Hans":"每次看见乞丐，我心里总不是滋味。","zh-Hant":"每次看見乞丐，我心裡總不是滋味。"},
      {"x":466,"y":51,"width":410,"size":21,"en":"That half-wit beggar, all swollen up, smiling\nbeside the old ladies with their street stalls.","ja":"露店のおばあさんたちの隣で、体がパンパンに\nむくんだまま笑ってた、あのバカな物乞いのおじさん。","zh-Hans":"浑身浮肿，坐在摆摊的老奶奶们身旁\n笑的那个傻乞丐大叔。","zh-Hant":"全身浮腫，坐在擺攤的阿婆們旁邊\n笑的那個傻乞丐大叔。"},
      {"x":24,"y":363,"width":330,"size":22,"en":"But once you start feeling pity,\nthere’s no end to it.","ja":"でも、かわいそうだと思い始めたら\nきりがない。","zh-Hans":"可一旦动了恻隐之心，\n就没完没了了。","zh-Hant":"可一旦動了惻隱之心，\n就沒完沒了了。"},
      {"x":287,"y":462,"width":113,"size":35,"align":"middle","weight":700,"en":"Ta-da!","ja":"ババーン","zh-Hans":"噔噔！","zh-Hant":"噔噔！"},
      {"x":437,"y":624,"width":292,"size":23,"align":"end","en":"Oh no! A lost baby ant!!","ja":"ああっ、迷子のアリの赤ちゃんだ!!","zh-Hans":"哎呀，小蚂蚁宝宝迷路了！！","zh-Hant":"哎呀，小螞蟻寶寶迷路了！！"},
      {"x":466,"y":364,"width":405,"size":23,"en":"So many people in the world deserve pity,","ja":"世の中には気の毒な人があまりにも多くて、","zh-Hans":"世上可怜的人实在太多，","zh-Hant":"世上可憐的人實在太多，"},
      {"x":23,"y":675,"width":399,"size":23,"en":"and I’ve only got so much pity to spare,","ja":"私の同情には限りがあるから、","zh-Hans":"而我的同情心就那么一点，","zh-Hant":"而我的同情心就那麼一點，"},
      {"x":466,"y":674,"width":402,"size":23,"en":"so now I don’t even give the beggars\nI pass a second thought.","ja":"今じゃ、道ですれ違う物乞いなんて\n気にも留めない。","zh-Hans":"所以现在路过乞丐身边，\n我连想都懒得想了。","zh-Hant":"所以現在路過乞丐身邊，\n我連想都懶得想了。"},
      {"x":23,"y":988,"width":408,"size":23,"en":"I feel sorriest for whoever’s next to me.","ja":"いちばんかわいそうなのは私の隣にいる人。","zh-Hans":"最可怜的就是我身边的人。","zh-Hant":"最可憐的就是我身邊的人。"},
      {"x":594,"y":1026,"width":75,"size":25,"align":"middle","en":"Huh?","ja":"はあ？","zh-Hans":"哈？","zh-Hant":"蛤？"},
      {"x":879,"y":1245,"width":102,"size":27,"align":"end","en":"Not you.","ja":"お前じゃない","zh-Hans":"没说你。","zh-Hant":"沒說你。"}
  ]},
  "1261": {"transcript":{"en":"Old Testament Stories in Comics Why Noah Was Chosen But Noah found favor in the eyes of the LORD. (Gen. 6:8) He’s just like God. Cursed be Canaan! The lowliest slave shall he be to his brothers.  Genesis 9:25 KLB During the American Civil War, some Southern Christians used this verse to oppose freeing enslaved Black people. Black people still face discrimination to this day. Grandpa Noah~! Don’t be mad anymore. Stay healthy and live a long, long life~","ja":"マンガで読む旧約聖書 ノアが選ばれた理由 しかしノアは主の恵みを受けた。（創世記 6:8） 神様とまんま一緒。 カナンは呪われよ。兄弟たちの最も卑しい奴隷となるがいい。 創世記 9:25 KLB アメリカ南北戦争の頃、南部にはこれを根拠に黒人奴隷の解放に反対したキリスト教徒もいて、黒人は今もなお差別を受けているんですよ。 ノアおじいちゃ～ん！ もう機嫌を直して、元気でうんと長生きしてね～","zh-Hans":"漫画旧约故事 挪亚为何被选中 惟有挪亚在耶和华眼前蒙恩。（创 6:8） 跟上帝简直一模一样。 迦南当受咒诅，必给他的弟兄们做最低贱的奴仆。 创世记 9:25 KLB 美国南北战争时，南方有些基督徒就拿这句话来反对解放黑奴。直到今天，黑人仍然受到歧视呢。 挪亚爷爷～！您就消消气，祝您健健康康，长命百岁～","zh-Hant":"漫畫舊約故事 挪亞為何被選中 惟有挪亞在耶和華眼前蒙恩。（創 6:8） 跟上帝簡直一模一樣。 迦南當受咒詛，必給他的弟兄們做最低賤的奴僕。 創世記 9:25 KLB 美國南北戰爭時，南方有些基督徒就拿這句話來反對解放黑奴。直到今天，黑人仍然受到歧視呢。 挪亞爺爺～！您就消消氣，祝您健健康康，長命百歲～"},"height":900.0,"mask":"masks/1261.png","original":"만화로 보는 구약성경 이야기 노아가 택함 받은 이유 그러나 노아는 여호와께 은혜를 입었더라 (창 6:8) 하나님이랑 걍 똑같음 가나안은 저주를 받아 자기 형제들에게 가장 천한 종이 되리라. 창세기 9:25 KLB 미국 남북 전쟁 당시 남부 기독교인들은 이를 근거로 흑인노예 해방을 반대하기도 했고 지금까지도 차별을 받고 있지요 노아 할아버지~! 이제 그만 화 푸시고 건강하게 오래오래 사세요~","lines":[
      {"x":30,"y":155,"width":408,"size":16,"en":"Old Testament Stories in Comics","ja":"マンガで読む旧約聖書","zh-Hans":"漫画旧约故事","zh-Hant":"漫畫舊約故事"},
      {"x":37,"y":209,"width":229,"size":42,"weight":700,"en":"Why Noah\nWas Chosen","ja":"ノアが\n選ばれた\n理由","zh-Hans":"挪亚为何\n被选中","zh-Hant":"挪亞為何\n被選中"},
      {"x":154,"y":386,"width":228,"size":17,"align":"middle","en":"But Noah found favor\nin the eyes of the LORD.\n(Gen. 6:8)","ja":"しかしノアは\n主の恵みを受けた。\n（創世記 6:8）","zh-Hans":"惟有挪亚\n在耶和华眼前蒙恩。\n（创 6:8）","zh-Hant":"惟有挪亞\n在耶和華眼前蒙恩。\n（創 6:8）"},
      {"x":463,"y":189,"width":403,"size":25,"en":"He’s just like God.","ja":"神様とまんま一緒。","zh-Hans":"跟上帝简直一模一样。","zh-Hant":"跟上帝簡直一模一樣。"},
      {"x":462,"y":408,"width":405,"size":21,"en":"Cursed be Canaan! The lowliest slave shall he\nbe to his brothers.  Genesis 9:25 KLB","ja":"カナンは呪われよ。兄弟たちの最も卑しい\n奴隷となるがいい。 創世記 9:25 KLB","zh-Hans":"迦南当受咒诅，必给他的弟兄们\n做最低贱的奴仆。 创世记 9:25 KLB","zh-Hant":"迦南當受咒詛，必給他的弟兄們\n做最低賤的奴僕。 創世記 9:25 KLB"},
      {"x":32,"y":491,"width":408,"size":23,"en":"During the American Civil War, some Southern\nChristians used this verse to oppose freeing\nenslaved Black people. Black people still face\ndiscrimination to this day.","ja":"アメリカ南北戦争の頃、南部にはこれを根拠に\n黒人奴隷の解放に反対したキリスト教徒もいて、\n黒人は今もなお差別を受けているんですよ。","zh-Hans":"美国南北战争时，南方有些基督徒就拿这句话\n来反对解放黑奴。直到今天，\n黑人仍然受到歧视呢。","zh-Hant":"美國南北戰爭時，南方有些基督徒就拿這句話\n來反對解放黑奴。直到今天，\n黑人仍然受到歧視呢。"},
      {"x":466,"y":712,"width":401,"size":22,"en":"Grandpa Noah~! Don’t be mad anymore.\nStay healthy and live a long, long life~","ja":"ノアおじいちゃ～ん！ もう機嫌を直して、\n元気でうんと長生きしてね～","zh-Hans":"挪亚爷爷～！您就消消气，\n祝您健健康康，长命百岁～","zh-Hant":"挪亞爺爺～！您就消消氣，\n祝您健健康康，長命百歲～"}
  ]},
  "0358": {"transcript":{"en":"Misery’s a selling point now. Go pro at it and you can make money. Suicide… Ahem… So beautiful… You’re miserable? Greeeat!! Try harder! Do your thing I told people about my misery and they loved it… They even paid me! I thought this misery would weigh me down all my life… but now I think I can get over it…!! You really think you can get over your misery? Yes! Then fuck off!!!!! You’re fired!!!!!!!!!!!!!!!!!!!","ja":"今や不幸も武器になる。不幸もプロ級になれば金になる。 自殺… ゴホン… 美しすぎる… 不幸だって？ よっしゃああ!!もっと頑張れ！ 自分のことをやれ 自分の不幸を話したらウケた…しかもお金までくれる！ 一生のしかかると思ってたこの不幸を今なら乗り越えられそうだ…!! 本当に不幸を乗り越えられそうかい？ はい！ じゃあクソが失せろ!!!!!お前はクビだ!!!!!!!!!!!!!!!!!!!","zh-Hans":"如今不幸也是竞争力。不幸到专业水平，就能赚钱。 自杀…… 咳咳……太美了…… 你很不幸？太好啦——！！再加把劲！ 做你自己的事 我讲了自己的不幸，大家都喜欢听……居然还给我钱！ 我以为这份不幸会压我一辈子，现在好像能走出来了……！！ 你真能从不幸中走出来吗？ 能！ 操，那就滚吧!!!!!你被炒了!!!!!!!!!!!!!!!!!!!","zh-Hant":"如今不幸也是競爭力。不幸到職業水準，就能賺錢。 自殺…… 咳咳……太美了…… 你很不幸？太好啦——！！再加把勁！ 做你自己的事 我講了自己的不幸，大家都愛聽……居然還給我錢！ 我以為這份不幸會壓我一輩子，現在好像能走出來了……！！ 你真的能走出不幸嗎？ 能！ 幹，那就滾吧!!!!!你被炒了!!!!!!!!!!!!!!!!!!!"},"height":1286.301,"mask":"masks/0358.png","original":"이젠 불행도 경쟁력 불행도 프로급으로 하면 돈을 벌 수 있다 자살... 크흠... 너무 아름다와... 불행하다고? 좋았어—어!! 더 노력해봐! 너에것을 해 내 불행을 얘기했더니 사람들이 좋아해... 심지어 돈까지 줘! 이제 날 평생 짓누를 거 같았던 이 불행을 극복할 수 있을 거 같아...!! 정말 불행을 극복할 수 있겠니? 네! 씨발 그럼 꺼져!!!!!넌 해고야!!!!!!!!!!!!!!!!!!!","lines":[
      {"x":24,"y":56,"width":410,"size":25,"en":"Misery’s a selling point now.\nGo pro at it and you can make money.","ja":"今や不幸も武器になる。\n不幸もプロ級になれば金になる。","zh-Hans":"如今不幸也是竞争力。\n不幸到专业水平，就能赚钱。","zh-Hant":"如今不幸也是競爭力。\n不幸到職業水準，就能賺錢。"},
      {"x":575,"y":106,"width":199,"size":39,"en":"Suicide…","ja":"自殺…","zh-Hans":"自杀……","zh-Hant":"自殺……"},
      {"x":434,"y":370,"width":306,"size":25,"align":"end","en":"Ahem… So beautiful…","ja":"ゴホン… 美しすぎる…","zh-Hans":"咳咳……太美了……","zh-Hant":"咳咳……太美了……"},
      {"x":469,"y":369,"width":402,"size":25,"weight":700,"en":"You’re miserable? Greeeat!!\nTry harder!","ja":"不幸だって？ よっしゃああ!!\nもっと頑張れ！","zh-Hans":"你很不幸？太好啦——！！\n再加把劲！","zh-Hant":"你很不幸？太好啦——！！\n再加把勁！"},
      {"x":673,"y":610,"width":387,"size":56,"align":"middle","opacity":0.12,"en":"Do your thing","ja":"自分のことをやれ","zh-Hans":"做你自己的事","zh-Hant":"做你自己的事"},
      {"x":27,"y":685,"width":404,"size":25,"en":"I told people about my misery and they\nloved it… They even paid me!","ja":"自分の不幸を話したらウケた…\nしかもお金までくれる！","zh-Hans":"我讲了自己的不幸，大家都喜欢听……\n居然还给我钱！","zh-Hant":"我講了自己的不幸，大家都愛聽……\n居然還給我錢！"},
      {"x":463,"y":678,"width":411,"size":22,"en":"I thought this misery would weigh me down\nall my life… but now I think I can\nget over it…!!","ja":"一生のしかかると思ってたこの不幸を\n今なら乗り越えられそうだ…!!","zh-Hans":"我以为这份不幸会压我一辈子，\n现在好像能走出来了……！！","zh-Hant":"我以為這份不幸會壓我一輩子，\n現在好像能走出來了……！！"},
      {"x":20,"y":993,"width":417,"size":24,"en":"You really think you can get over your misery?","ja":"本当に不幸を乗り越えられそうかい？","zh-Hans":"你真能从不幸中走出来吗？","zh-Hant":"你真的能走出不幸嗎？"},
      {"x":248,"y":1236,"width":99,"size":35,"weight":700,"en":"Yes!","ja":"はい！","zh-Hans":"能！","zh-Hant":"能！"},
      {"x":877,"y":1019,"width":166,"size":46,"align":"end","weight":700,"en":"Then fuck\noff!!!!!\nYou’re fired!!!!!\n!!!!!!!!!!!!!!","ja":"じゃあクソが\n失せろ!!!!!\nお前はクビだ!!!!!\n!!!!!!!!!!!!!!","zh-Hans":"操，那就\n滚吧!!!!!\n你被炒了!!!!!\n!!!!!!!!!!!!!!","zh-Hant":"幹，那就\n滾吧!!!!!\n你被炒了!!!!!\n!!!!!!!!!!!!!!"}
  ]},
  "0297": {
    "height": 959.375,
    "masks": ["M24 28H117V56H24Z","M594 105H635V137H594Z","M22 338H441V460H291L283 440Q276 409 265 395Q254 377 241 377Q231 377 198 396Q175 412 169 460H22Z M209 460L224 435Q245 400 249 410L263 442L248 451L249 460Z M210 453H217V459H210Z M247 451H252V457H247Z","M462 338H615L592 359L566 388Q536 419 540 442L535 460H462Z M597 460L604 426L606 412Q626 367 651 360Q685 357 701 402Q686 408 689 413L715 419L718 426Q671 427 622 460Z M716 338H880V461H839Q813 443 789 439L766 429L742 425L740 421L748 419L736 391Q732 354 716 338Z M582 367L600 345L610 345L599 356L586 372Z M779 437L820 437L835 452L821 448Z","M23 648H72V674H23Z M72 661H97V664H72Z M75 648H80V656H95V659H75Z M75 664H80V669H95V674H75Z M103 648H126V667H103Z M121 648H126V674H121Z M127 648H143V667H127Z M144 648H149V674H144Z M150 648H166V666H150Z M167 648H172V674H167Z M170 655H175V661H170Z M181 648H206V674H181Z M205 648H221V669H205Z M221 648H229V674H221Z","M464 647H492V674H470L464 667Z"],
    "original": "헉... 헉.. 억! 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 짠",
    "transcript": {"ko":"헉... 헉.. 억! 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 삶에는 의미가 없다 짠","en":"Huff... Huff.. Oof! Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Life has no meaning Ta-da","ja":"ハァ… ハァ… ぐえっ！ 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない 人生に意味はない じゃん","zh-Hans":"呼…… 呼…… 呃！ 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 人生是没有意义的 锵","zh-Hant":"呼…… 呼…… 呃！ 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 人生是沒有意義的 鏘"},
    "lines": [
      {"x":26,"y":52,"width":164,"size":26,"en":"Huff... Huff..","ja":"ハァ… ハァ…","zh-Hans":"呼…… 呼……","zh-Hant":"呼…… 呼……"},
      {"x":612,"y":132,"width":86,"size":29,"align":"middle","en":"Oof!","ja":"ぐえっ！","zh-Hans":"呃！","zh-Hant":"呃！"},
      {"x":24,"y":363,"width":203,"size":25.5,"clip":"M22 338H441V462H293L285 436Q275 395 255 382Q243 371 224 382L199 396Q175 414 166 462H22Z M211 460L227 435Q245 399 249 414L259 441L247 453L250 460Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":234,"y":363,"width":203,"size":25.5,"clip":"M22 338H441V462H293L285 436Q275 395 255 382Q243 371 224 382L199 396Q175 414 166 462H22Z M211 460L227 435Q245 399 249 414L259 441L247 453L250 460Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":24,"y":394,"width":203,"size":25.5,"clip":"M22 338H441V462H293L285 436Q275 395 255 382Q243 371 224 382L199 396Q175 414 166 462H22Z M211 460L227 435Q245 399 249 414L259 441L247 453L250 460Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":234,"y":394,"width":203,"size":25.5,"clip":"M22 338H441V462H293L285 436Q275 395 255 382Q243 371 224 382L199 396Q175 414 166 462H22Z M211 460L227 435Q245 399 249 414L259 441L247 453L250 460Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":24,"y":425,"width":203,"size":25.5,"clip":"M22 338H441V462H293L285 436Q275 395 255 382Q243 371 224 382L199 396Q175 414 166 462H22Z M211 460L227 435Q245 399 249 414L259 441L247 453L250 460Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":234,"y":425,"width":203,"size":25.5,"clip":"M22 338H441V462H293L285 436Q275 395 255 382Q243 371 224 382L199 396Q175 414 166 462H22Z M211 460L227 435Q245 399 249 414L259 441L247 453L250 460Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":24,"y":456,"width":203,"size":25.5,"clip":"M22 338H441V462H293L285 436Q275 395 255 382Q243 371 224 382L199 396Q175 414 166 462H22Z M211 460L227 435Q245 399 249 414L259 441L247 453L250 460Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":234,"y":456,"width":203,"size":25.5,"clip":"M22 338H441V462H293L285 436Q275 395 255 382Q243 371 224 382L199 396Q175 414 166 462H22Z M211 460L227 435Q245 399 249 414L259 441L247 453L250 460Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":464,"y":363,"width":203,"size":25.5,"clip":"M462 338H611Q592 344 558 395Q535 417 533 460H462Z M598 460Q612 367 651 362Q684 358 699 401Q686 407 687 414L709 420L716 425Q671 425 621 460Z M718 338H880V462H845Q789 427 742 424L738 420L748 416L735 391Q732 354 718 338Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":674,"y":363,"width":203,"size":25.5,"clip":"M462 338H611Q592 344 558 395Q535 417 533 460H462Z M598 460Q612 367 651 362Q684 358 699 401Q686 407 687 414L709 420L716 425Q671 425 621 460Z M718 338H880V462H845Q789 427 742 424L738 420L748 416L735 391Q732 354 718 338Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":464,"y":394,"width":203,"size":25.5,"clip":"M462 338H611Q592 344 558 395Q535 417 533 460H462Z M598 460Q612 367 651 362Q684 358 699 401Q686 407 687 414L709 420L716 425Q671 425 621 460Z M718 338H880V462H845Q789 427 742 424L738 420L748 416L735 391Q732 354 718 338Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":674,"y":394,"width":203,"size":25.5,"clip":"M462 338H611Q592 344 558 395Q535 417 533 460H462Z M598 460Q612 367 651 362Q684 358 699 401Q686 407 687 414L709 420L716 425Q671 425 621 460Z M718 338H880V462H845Q789 427 742 424L738 420L748 416L735 391Q732 354 718 338Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":464,"y":425,"width":203,"size":25.5,"clip":"M462 338H611Q592 344 558 395Q535 417 533 460H462Z M598 460Q612 367 651 362Q684 358 699 401Q686 407 687 414L709 420L716 425Q671 425 621 460Z M718 338H880V462H845Q789 427 742 424L738 420L748 416L735 391Q732 354 718 338Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":674,"y":425,"width":203,"size":25.5,"clip":"M462 338H611Q592 344 558 395Q535 417 533 460H462Z M598 460Q612 367 651 362Q684 358 699 401Q686 407 687 414L709 420L716 425Q671 425 621 460Z M718 338H880V462H845Q789 427 742 424L738 420L748 416L735 391Q732 354 718 338Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":464,"y":456,"width":203,"size":25.5,"clip":"M462 338H611Q592 344 558 395Q535 417 533 460H462Z M598 460Q612 367 651 362Q684 358 699 401Q686 407 687 414L709 420L716 425Q671 425 621 460Z M718 338H880V462H845Q789 427 742 424L738 420L748 416L735 391Q732 354 718 338Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":674,"y":456,"width":203,"size":25.5,"clip":"M462 338H611Q592 344 558 395Q535 417 533 460H462Z M598 460Q612 367 651 362Q684 358 699 401Q686 407 687 414L709 420L716 425Q671 425 621 460Z M718 338H880V462H845Q789 427 742 424L738 420L748 416L735 391Q732 354 718 338Z","en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":24,"y":671,"width":203,"size":25.5,"en":"Life has no meaning","ja":"人生に意味はない","zh-Hans":"人生是没有意义的","zh-Hant":"人生是沒有意義的"},
      {"x":465,"y":671,"width":92,"size":26,"en":"Ta-da","ja":"じゃん","zh-Hans":"锵","zh-Hant":"鏘"}
    ]
  },
  "1357": {
    "height": 900,
    "masks": ["M32 159H424V189H32Z","M32 192H86V222H32Z","M462 159H846V223H462Z","M32 462H441V493H32Z","M32 496H145V524H32Z","M463 461H814V492H463Z","M476 616H585V679H476Z"],
    "original": "꿩은 머리만 풀에 감춘다는 말이 있듯이 어린 시절의 기억이 없다거나 나쁜 기억을 잊는다거나 하는 것들도 그런 아기자기한 믿음에서 오는 현상이 아닐까 영문도 모르고 죽기야 하겠지만 어 왜 죽고 샆지",
    "transcript": {"ko":"꿩은 머리만 풀에 감춘다는 말이 있듯이 어린 시절의 기억이 없다거나 나쁜 기억을 잊는다거나 하는 것들도 그런 아기자기한 믿음에서 오는 현상이 아닐까 영문도 모르고 죽기야 하겠지만 어 왜 죽고 샆지","en":"They say a pheasant hides just its head in the grass. Maybe having no childhood memories, or forgetting the bad ones, comes from a cute little belief like that. You’ll die without a clue why, though. Huh? Why do I wamt to die?","ja":"キジは草むらに頭だけ隠すというけど、 子どもの頃の記憶がなかったり、嫌なことを忘れたりするのも、 そんなかわいらしい思い込みのせいなんじゃないかな。 まあ、わけもわからず死ぬんだろうけど。 あれ なんで死にたいんたろ","zh-Hans":"都说野鸡只把头藏进草丛里， 想不起小时候的事，或是忘掉不好的回忆， 会不会也是因为有了那样天真可爱的小小信念？ 不过，到死也不知道是怎么回事。 咦 我怎么会想死昵","zh-Hant":"都說野雞只把頭藏進草叢裡， 想不起小時候的事，或是忘掉不好的回憶， 會不會也是因為有了那樣天真可愛的小小信念？ 不過，到死也不知道是怎麼回事。 咦 我怎麼會想死昵"},
    "lines": [
      {"x":34,"y":182,"width":401,"size":22,"en":"They say a pheasant hides just its head\nin the grass.","ja":"キジは草むらに頭だけ隠すというけど、","zh-Hans":"都说野鸡只把头藏进草丛里，","zh-Hant":"都說野雞只把頭藏進草叢裡，"},
      {"x":465,"y":184,"width":400,"size":23,"en":"Maybe having no childhood memories,\nor forgetting the bad ones,","ja":"子どもの頃の記憶がなかったり、\n嫌なことを忘れたりするのも、","zh-Hans":"想不起小时候的事，\n或是忘掉不好的回忆，","zh-Hant":"想不起小時候的事，\n或是忘掉不好的回憶，"},
      {"x":34,"y":486,"width":403,"size":22,"en":"comes from a cute little belief like that.","ja":"そんなかわいらしい思い込みの\nせいなんじゃないかな。","zh-Hans":"会不会也是因为有了\n那样天真可爱的小小信念？","zh-Hant":"會不會也是因為有了\n那樣天真可愛的小小信念？"},
      {"x":465,"y":487,"width":399,"size":22,"en":"You’ll die without a clue why, though.","ja":"まあ、わけもわからず死ぬんだろうけど。","zh-Hans":"不过，到死也不知道是怎么回事。","zh-Hant":"不過，到死也不知道是怎麼回事。"},
      {"x":535,"y":643,"width":122,"size":22,"align":"middle","en":"Huh? Why do I\nwamt to die?","ja":"あれ なんで\n死にたいんたろ","zh-Hans":"咦 我怎么\n会想死昵","zh-Hant":"咦 我怎麼\n會想死昵"}
    ]
  },
  "0422": {
    "height": 900,
    "masks": ["M25 154H441V254H25Z","M25 253H139V286H25Z","M464 154H878V254H464Z","M464 254H585V286H464Z","M24 464H441V567H24Z","M464 464H878V532H464Z","M464 531H640V563H464Z"],
    "original": "힙합을 들어보니까 왜 인기가 많은지 알겠더라 잠 안 자고 존나 일하는 나, 아파서 약 먹지만 존나 성공할 나를 노래하는. 성과위주사회, 무한경쟁사회를 찬양하고 그 구조에 잘 적응하는 나를 멋있는 인간으로 그리는 이 체제 순응적인 음악. 지배계급의 미디어를 통한 일반대중 세뇌에 딱 알맞은 이런 음악이 인기를 끌지 않을 수가 없는 것이다 쇼미더머니는 정부주도 프로젝트고 내 책이 안 팔리는 것은 정부의 방해공작 때문이다!",
    "transcript": {"ko":"힙합을 들어보니까 왜 인기가 많은지 알겠더라 잠 안 자고 존나 일하는 나, 아파서 약 먹지만 존나 성공할 나를 노래하는. 성과위주사회, 무한경쟁사회를 찬양하고 그 구조에 잘 적응하는 나를 멋있는 인간으로 그리는 이 체제 순응적인 음악. 지배계급의 미디어를 통한 일반대중 세뇌에 딱 알맞은 이런 음악이 인기를 끌지 않을 수가 없는 것이다 쇼미더머니는 정부주도 프로젝트고 내 책이 안 팔리는 것은 정부의 방해공작 때문이다!","en":"I listened to hip-hop. Now I get why it’s so big. It’s all about me working my fucking ass off on no sleep, me popping pills ’cause I’m sick but still gonna make it big as fuck. Music that toes the line. It glorifies a society of cutthroat competition where only results count, and makes me look cool for fitting right in. It’s perfect for the ruling class to brainwash the masses through the media. How could it possibly NOT be popular? Show Me the Money is a government project! And my book isn’t selling because the government’s sabotaging me!","ja":"ヒップホップを聴いて、なぜ人気か分かった。寝ずにクソほど働く俺、体を壊して薬を飲みながらもクソほど成功する俺を歌う。 成果至上主義と無限競争の社会を賛美し、その仕組みにうまく適応する俺をカッコよく描く、この体制順応的な音楽。 支配階級がメディアを通じて大衆を洗脳するのにうってつけの音楽だ。人気が出ないわけがない。 「SHOW ME THE MONEY」は政府主導のプロジェクトで、俺の本が売れないのは政府の妨害工作のせいだ！","zh-Hans":"听了嘻哈才知道它为啥这么火。唱的是老子不睡觉，拼他妈的命干活，病了得吃药，可老子照样他妈的能出人头地。 这种顺从体制的音乐，歌颂业绩至上、竞争无休无止的社会，还把适应这套社会结构的我描绘得特别酷。 这种音乐正适合统治阶级利用媒体给大众洗脑，怎么可能不火呢？ 《Show Me the Money》是政府主导的项目，我的书卖不出去，就是因为政府从中作梗！","zh-Hant":"聽了嘻哈才知道它為啥這麼紅。唱的是老子不睡覺，拚他媽的命工作，病了得吃藥，可老子照樣他媽的能出人頭地。 這種順從體制的音樂，歌頌績效至上、競爭永無止境的社會，還把適應這套社會結構的我描繪得特別酷。 這種音樂正適合統治階級利用媒體給大眾洗腦，怎麼可能不紅呢？ 《Show Me the Money》是政府主導的計畫，我的書賣不出去，就是因為政府從中作梗！"},
    "lines": [
      {"x":27,"y":176,"width":410,"size":21,"en":"I listened to hip-hop. Now I get why it’s so big.\nIt’s all about me working my fucking ass off\non no sleep, me popping pills ’cause I’m sick\nbut still gonna make it big as fuck.","ja":"ヒップホップを聴いて、なぜ人気か分かった。\n寝ずにクソほど働く俺、体を壊して\n薬を飲みながらもクソほど成功する俺を歌う。","zh-Hans":"听了嘻哈才知道它为啥这么火。唱的是\n老子不睡觉，拼他妈的命干活，病了得吃药，\n可老子照样他妈的能出人头地。","zh-Hant":"聽了嘻哈才知道它為啥這麼紅。唱的是\n老子不睡覺，拚他媽的命工作，病了得吃藥，\n可老子照樣他媽的能出人頭地。"},
      {"x":467,"y":176,"width":410,"size":21,"en":"Music that toes the line. It glorifies a society\nof cutthroat competition where only results\ncount, and makes me look cool for fitting\nright in.","ja":"成果至上主義と無限競争の社会を賛美し、\nその仕組みにうまく適応する俺を\nカッコよく描く、この体制順応的な音楽。","zh-Hans":"这种顺从体制的音乐，歌颂业绩至上、\n竞争无休无止的社会，还把适应这套\n社会结构的我描绘得特别酷。","zh-Hant":"這種順從體制的音樂，歌頌績效至上、\n競爭永無止境的社會，還把適應這套\n社會結構的我描繪得特別酷。"},
      {"x":27,"y":489,"width":411,"size":23,"en":"It’s perfect for the ruling class to brainwash\nthe masses through the media.\nHow could it possibly NOT be popular?","ja":"支配階級がメディアを通じて大衆を\n洗脳するのにうってつけの音楽だ。\n人気が出ないわけがない。","zh-Hans":"这种音乐正适合统治阶级利用媒体\n给大众洗脑，怎么可能不火呢？","zh-Hant":"這種音樂正適合統治階級利用媒體\n給大眾洗腦，怎麼可能不紅呢？"},
      {"x":467,"y":486,"width":409,"size":22,"en":"Show Me the Money is a government project!\nAnd my book isn’t selling because the\ngovernment’s sabotaging me!","ja":"「SHOW ME THE MONEY」は政府主導の\nプロジェクトで、俺の本が売れないのは\n政府の妨害工作のせいだ！","zh-Hans":"《Show Me the Money》是政府主导的项目，\n我的书卖不出去，就是因为政府从中作梗！","zh-Hant":"《Show Me the Money》是政府主導的計畫，\n我的書賣不出去，就是因為政府從中作梗！"}
    ]
  },
  "1269": {
    "height": 900,
    "masks": ["M31 166H441V263H31Z","M460 166H872V296H460Z","M31 471H442V601H31Z","M460 472H872V537H460Z"],
    "original": "그냥 해탈하지 말고 계속 윤회하고 계속 태어나고 계속 고통 받고 계속 죽으면 안 되나요? 왜 윤회의 고리를 끊고 고통을 피하려고 하죠? 인간의 욕심이 얼마나 끔찍한 집착을 만들어내는지를 볼 때면 경이로움이 느껴집니다 해탈해서 고통에서 벗어나면 그걸로 만족할 거 같나요? 앉으면 눕고 싶고 누우면 자고 싶다고 그 후에는 점점 더 큰 걸 원하게 될 거라고요 그래서 이 세상이 이렇게 탐욕으로, 죽음의 공포로 미쳐버린 것입니다!",
    "transcript": {"ko":"그냥 해탈하지 말고 계속 윤회하고 계속 태어나고 계속 고통 받고 계속 죽으면 안 되나요? 왜 윤회의 고리를 끊고 고통을 피하려고 하죠? 인간의 욕심이 얼마나 끔찍한 집착을 만들어내는지를 볼 때면 경이로움이 느껴집니다 해탈해서 고통에서 벗어나면 그걸로 만족할 거 같나요? 앉으면 눕고 싶고 누우면 자고 싶다고 그 후에는 점점 더 큰 걸 원하게 될 거라고요 그래서 이 세상이 이렇게 탐욕으로, 죽음의 공포로 미쳐버린 것입니다!","en":"Can’t we just skip enlightenment and keep going round and round, keep being born, keep suffering, keep dying? Why try to break the cycle of rebirth and escape suffering? I’m in awe of the awful obsessions human greed can give rise to. Think you’ll be satisfied once you’re free of suffering? Sit down and you want to lie down. Lie down and you want to sleep. You’ll just keep wanting more and more. And THAT’S why the world’s gone mad with greed and the fear of death!","ja":"解脱なんかせずに、ずっと輪廻して、何度も生まれて、何度も苦しんで、何度も死んじゃダメなんですか？ なぜ輪廻の輪を断ち、苦しみを避けようとするんですか？ 人間の欲がどれほど恐ろしい執着を生むかを見ると、驚嘆します。 解脱して苦しみから逃れたら、それで満足すると思いますか？ 座れば横になりたい、横になれば眠りたいというように、その先はどんどん大きなものを求めるんですよ。 だからこの世はこんなにも貪欲さと死の恐怖で狂ってしまったのです！","zh-Hans":"就不能不求解脱，一直轮回，一直出生，一直受苦，一直死吗？ 为什么要打破轮回，逃避痛苦呢？每当看到人的贪欲竟能生出如此可怕的执念，我都不禁惊叹。 以为解脱了，不再受苦就会满足吗？坐下就想躺下，躺下就想睡觉，往后想要的只会越来越多啊。 所以这个世界才会被贪欲、被对死亡的恐惧逼疯了啊！","zh-Hant":"就不能不求解脫，一直輪迴，一直出生，一直受苦，一直死嗎？ 為什麼要打破輪迴，逃避痛苦呢？每當看到人的貪欲竟能生出如此可怕的執念，我都不禁驚嘆。 以為解脫了，不再受苦就會滿足嗎？坐下就想躺下，躺下就想睡覺，往後想要的只會越來越多啊。 所以這個世界才會被貪欲、被對死亡的恐懼逼瘋了啊！"},
    "lines": [
      {"x":34,"y":191,"width":405,"size":24,"en":"Can’t we just skip enlightenment and keep\ngoing round and round, keep being born,\nkeep suffering, keep dying?","ja":"解脱なんかせずに、ずっと輪廻して、\n何度も生まれて、何度も苦しんで、\n何度も死んじゃダメなんですか？","zh-Hans":"就不能不求解脱，一直轮回，\n一直出生，一直受苦，一直死吗？","zh-Hant":"就不能不求解脫，一直輪迴，\n一直出生，一直受苦，一直死嗎？"},
      {"x":463,"y":190,"width":405,"size":22,"en":"Why try to break the cycle of rebirth and\nescape suffering? I’m in awe of the awful\nobsessions human greed can give rise to.","ja":"なぜ輪廻の輪を断ち、苦しみを避けようと\nするんですか？ 人間の欲がどれほど恐ろしい\n執着を生むかを見ると、驚嘆します。","zh-Hans":"为什么要打破轮回，逃避痛苦呢？\n每当看到人的贪欲竟能生出如此可怕的\n执念，我都不禁惊叹。","zh-Hant":"為什麼要打破輪迴，逃避痛苦呢？\n每當看到人的貪欲竟能生出如此可怕的\n執念，我都不禁驚嘆。"},
      {"x":34,"y":497,"width":405,"size":24,"en":"Think you’ll be satisfied once you’re free of\nsuffering? Sit down and you want to lie down.\nLie down and you want to sleep.\nYou’ll just keep wanting more and more.","ja":"解脱して苦しみから逃れたら、それで満足\nすると思いますか？ 座れば横になりたい、\n横になれば眠りたいというように、その先は\nどんどん大きなものを求めるんですよ。","zh-Hans":"以为解脱了，不再受苦就会满足吗？\n坐下就想躺下，躺下就想睡觉，\n往后想要的只会越来越多啊。","zh-Hant":"以為解脫了，不再受苦就會滿足嗎？\n坐下就想躺下，躺下就想睡覺，\n往後想要的只會越來越多啊。"},
      {"x":463,"y":497,"width":405,"size":24,"en":"And THAT’S why the world’s gone mad\nwith greed and the fear of death!","ja":"だからこの世はこんなにも貪欲さと\n死の恐怖で狂ってしまったのです！","zh-Hans":"所以这个世界才会被贪欲、\n被对死亡的恐惧逼疯了啊！","zh-Hant":"所以這個世界才會被貪欲、\n被對死亡的恐懼逼瘋了啊！"}
    ]
  },
  "0619": {
    "height": 900,
    "original": "명문 미대 출신이 필로폰을 만들어 팔다가 경찰에 붙잡혔다는 기사에서 나는 현대미술의 미래를 봤다 무력한 다른 작가들이 겨우 현실을 모방하는 것에 그칠 때 현실을 통째로 떼어내 삶을 재해석한 그 작가의 작업 위 험 Danger UN 1830 작가는 결국 현실의 모방일 뿐이라는 미술의 한계를 절대주의와는 정반대의 방향으로 극복해냄으로써 새로운 길을 열고 하나의 사조를 일으킨 것이다 <명문 미대 출신, 서울 한복판에 마약 공장 차려> 2017. drug on life",
    "transcript": {"ko":"명문 미대 출신이 필로폰을 만들어 팔다가 경찰에 붙잡혔다는 기사에서 나는 현대미술의 미래를 봤다 무력한 다른 작가들이 겨우 현실을 모방하는 것에 그칠 때 현실을 통째로 떼어내 삶을 재해석한 그 작가의 작업 위 험 Danger UN 1830 작가는 결국 현실의 모방일 뿐이라는 미술의 한계를 절대주의와는 정반대의 방향으로 극복해냄으로써 새로운 길을 열고 하나의 사조를 일으킨 것이다 <명문 미대 출신, 서울 한복판에 마약 공장 차려> 2017. drug on life","en":"I saw the future of contemporary art in a story about a top art school grad busted by the police for making and selling meth. While other, impotent artists can barely imitate reality, this artist’s work tears reality out wholesale and reinterprets life. DANGER Danger UN 1830 Art can only ever imitate reality. By overcoming this limit in the exact opposite direction from Suprematism, the artist has blazed a new trail and launched an entire movement. 〈Top Art School Grad Opens Drug Factory in Central Seoul〉 2017. drug on life","ja":"名門美大の卒業生が覚醒剤を製造・販売して警察に捕まったという記事に、私は現代美術の未来を見た。 無力な他の作家たちがかろうじて現実の模倣にとどまる中、現実を丸ごと切り取って人生を再解釈したこの作家の作品。 危　険 Danger UN 1830 美術は結局、現実の模倣にすぎない。その限界を絶対主義とは正反対の方向から乗り越えることで、この作家は新たな道を切り開き、一つの潮流を生み出したのだ。 〈名門美大卒、ソウルのど真ん中に麻薬工場を開設〉 2017. drug on life","zh-Hans":"读到一则名牌美院毕业生因制售冰毒被警方逮捕的新闻，我从中看到了当代艺术的未来。 其他无能的艺术家顶多只能模仿现实，这位艺术家却把现实整个剥离下来，用这件作品重新诠释了人生。 危　险 Danger UN 1830 艺术终究只是对现实的模仿。这位艺术家朝着与至上主义截然相反的方向，突破了艺术的这一局限，开辟了一条新路，掀起了一股艺术思潮。 〈名牌美院毕业生在首尔市中心开设毒品工厂〉 2017. drug on life","zh-Hant":"讀到一則名校美術系畢業生因製販冰毒被警方逮捕的新聞，我從中看到了當代藝術的未來。 其他無能的藝術家頂多只能模仿現實，這位藝術家卻把現實整個剝離下來，用這件作品重新詮釋了人生。 危　險 Danger UN 1830 藝術終究只是對現實的模仿。這位藝術家朝著與至上主義截然相反的方向，突破了藝術的這項侷限，開闢了一條新路，掀起了一股藝術思潮。 〈名校美術系畢業生在首爾市中心開設毒品工廠〉 2017. drug on life"},
    "mask": "masks/0619.png",
    "lines": [
      {"x":25,"y":186,"width":415,"size":22,"en":"I saw the future of contemporary art in a story\nabout a top art school grad busted by the police\nfor making and selling meth.","ja":"名門美大の卒業生が覚醒剤を製造・販売して\n警察に捕まったという記事に、私は\n現代美術の未来を見た。","zh-Hans":"读到一则名牌美院毕业生因制售冰毒\n被警方逮捕的新闻，我从中看到了\n当代艺术的未来。","zh-Hant":"讀到一則名校美術系畢業生因製販冰毒\n被警方逮捕的新聞，我從中看到了\n當代藝術的未來。"},
      {"x":463,"y":185,"width":415,"size":21,"en":"While other, impotent artists can barely imitate\nreality, this artist’s work tears reality out\nwholesale and reinterprets life.","ja":"無力な他の作家たちがかろうじて現実の模倣に\nとどまる中、現実を丸ごと切り取って\n人生を再解釈したこの作家の作品。","zh-Hans":"其他无能的艺术家顶多只能模仿现实，\n这位艺术家却把现实整个剥离下来，\n用这件作品重新诠释了人生。","zh-Hant":"其他無能的藝術家頂多只能模仿現實，\n這位藝術家卻把現實整個剝離下來，\n用這件作品重新詮釋了人生。"},
      {"x":803,"y":328,"width":83,"size":22,"align":"middle","angle":-7,"en":"DANGER","ja":"危　険","zh-Hans":"危　险","zh-Hant":"危　險"},
      {"x":25,"y":496,"width":413,"size":22,"en":"Art can only ever imitate reality. By overcoming\nthis limit in the exact opposite direction from\nSuprematism, the artist has blazed a new trail\nand launched an entire movement.","ja":"美術は結局、現実の模倣にすぎない。\nその限界を絶対主義とは正反対の方向から\n乗り越えることで、この作家は新たな道を\n切り開き、一つの潮流を生み出したのだ。","zh-Hans":"艺术终究只是对现实的模仿。这位艺术家\n朝着与至上主义截然相反的方向，\n突破了艺术的这一局限，开辟了一条新路，\n掀起了一股艺术思潮。","zh-Hant":"藝術終究只是對現實的模仿。這位藝術家\n朝著與至上主義截然相反的方向，\n突破了藝術的這項侷限，開闢了一條新路，\n掀起了一股藝術思潮。"},
      {"x":454,"y":795,"width":432,"size":20,"en":"〈Top Art School Grad Opens Drug Factory in Central Seoul〉","ja":"〈名門美大卒、ソウルのど真ん中に麻薬工場を開設〉","zh-Hans":"〈名牌美院毕业生在首尔市中心开设毒品工厂〉","zh-Hant":"〈名校美術系畢業生在首爾市中心開設毒品工廠〉"}
    ]
  },
  "0365": {
    "height": 900,
    "masks": ["M24 147H441V239H24Z","M463 147H879V210H463Z","M463 209H756V240H463Z","M24 458H441V552H24Z","M275 693H396V719H275Z","M462 458H879V519H462Z","M463 518H590V550H463Z"],
    "original": "옛날에 '멋지다'랑 비슷한 의미의 '맛지다'라는 표현이 있었다고 상상해봐 그게 최상의 칭찬이었어 근데 사람들은 누군 맛지고 누군 안 맛진 것은 불공평하다고 생각한 거야 누구나 맛질 권리가 있다고 말야 그래서 누구나 똑같이 맛지다는 평등운동이 일어났고 마침내 모두가 차별없이 맛져졌어 맛진 건 당연한 것이 된 거지 넌 정말 맛져! 그리고 이제 쓸모가 없어진 그 표현은 사라졌어 지금 누구나 사랑 받을 가치가 있는 것처럼",
    "transcript": {"ko":"옛날에 '멋지다'랑 비슷한 의미의 '맛지다'라는 표현이 있었다고 상상해봐 그게 최상의 칭찬이었어 근데 사람들은 누군 맛지고 누군 안 맛진 것은 불공평하다고 생각한 거야 누구나 맛질 권리가 있다고 말야 그래서 누구나 똑같이 맛지다는 평등운동이 일어났고 마침내 모두가 차별없이 맛져졌어 맛진 건 당연한 것이 된 거지 넌 정말 맛져! 그리고 이제 쓸모가 없어진 그 표현은 사라졌어 지금 누구나 사랑 받을 가치가 있는 것처럼","en":"Imagine there used to be a word, “kewl,” that meant something like “cool.” It was the highest compliment you could give. But people thought it was unfair that some people were kewl and others weren’t. Everyone had a right to be kewl. So a movement sprang up for equal kewlness. At last, everybody was equally kewl. Being kewl was a given. You’re so kewl! Then nobody needed the word, so it died out. Just like how today, everyone deserves to be loved.","ja":"昔、「カッコいい」に似た意味の「カッキいい」って言葉があったとするじゃん。それが最高の褒め言葉だったんだ。 でも、カッキいい人とそうじゃない人がいるのは不公平だってみんな思ったわけ。誰にだってカッキよくなる権利があるって。 それでみんな平等にカッキいいって運動が起きて、ついに誰もが分け隔てなくカッキよくなった。カッキよくて当たり前。 超カッキいい！ それでもう使い道のないその言葉は消えた。今、誰もが愛される価値があるみたいにね。","zh-Hans":"想象一下，以前有个词叫“甩”，意思跟“帅”差不多。说你“甩”，那可是最高的赞美。 可大家觉得，有人甩，有人不甩，这不公平啊。谁都有甩的权利嘛。 于是就有了主张人人一样甩的平权运动，最后大家全都一样甩了，没了差别。甩成了理所当然的事。 你真甩！ 后来这个词没用了，也就消失了。就像现在，每个人都值得被爱一样。","zh-Hant":"想像一下，以前有個詞叫「甩」，意思跟「帥」差不多。說你「甩」，那可是最高的讚美。 可大家覺得，有人甩，有人不甩，這不公平啊。誰都有甩的權利嘛。 於是就有了主張人人一樣甩的平權運動，最後大家全都一樣甩了，沒了差別。甩成了理所當然的事。 你真甩！ 後來這個詞沒用了，也就消失了。就像現在，每個人都值得被愛一樣。"},
    "lines": [
      {"x":27,"y":172,"width":411,"size":23,"en":"Imagine there used to be a word, “kewl,”\nthat meant something like “cool.” It was the\nhighest compliment you could give.","ja":"昔、「カッコいい」に似た意味の「カッキいい」\nって言葉があったとするじゃん。\nそれが最高の褒め言葉だったんだ。","zh-Hans":"想象一下，以前有个词叫“甩”，\n意思跟“帅”差不多。说你“甩”，\n那可是最高的赞美。","zh-Hant":"想像一下，以前有個詞叫「甩」，\n意思跟「帥」差不多。說你「甩」，\n那可是最高的讚美。"},
      {"x":465,"y":172,"width":411,"size":23,"en":"But people thought it was unfair that some\npeople were kewl and others weren’t.\nEveryone had a right to be kewl.","ja":"でも、カッキいい人とそうじゃない人が\nいるのは不公平だってみんな思ったわけ。\n誰にだってカッキよくなる権利があるって。","zh-Hans":"可大家觉得，有人甩，有人不甩，\n这不公平啊。谁都有甩的权利嘛。","zh-Hant":"可大家覺得，有人甩，有人不甩，\n這不公平啊。誰都有甩的權利嘛。"},
      {"x":27,"y":484,"width":412,"size":23,"en":"So a movement sprang up for equal kewlness.\nAt last, everybody was equally kewl.\nBeing kewl was a given.","ja":"それでみんな平等にカッキいいって運動が\n起きて、ついに誰もが分け隔てなく\nカッキよくなった。カッキよくて当たり前。","zh-Hans":"于是就有了主张人人一样甩的平权运动，\n最后大家全都一样甩了，没了差别。\n甩成了理所当然的事。","zh-Hant":"於是就有了主張人人一樣甩的平權運動，\n最後大家全都一樣甩了，沒了差別。\n甩成了理所當然的事。"},
      {"x":339,"y":713,"width":121,"size":19,"align":"middle","en":"You’re so kewl!","ja":"超カッキいい！","zh-Hans":"你真甩！","zh-Hant":"你真甩！"},
      {"x":465,"y":482,"width":412,"size":22,"en":"Then nobody needed the word, so it died out.\nJust like how today, everyone deserves\nto be loved.","ja":"それでもう使い道のないその言葉は消えた。\n今、誰もが愛される価値があるみたいにね。","zh-Hans":"后来这个词没用了，也就消失了。\n就像现在，每个人都值得被爱一样。","zh-Hant":"後來這個詞沒用了，也就消失了。\n就像現在，每個人都值得被愛一樣。"}
    ]
  },
  "1183": {
    "height": 900,
    "masks": ["M24 154H441V219H24Z","M24 219H125V251H24Z","M462 153H876V224H462Z","M25 467H441V535H25Z","M25 534H423V565H25Z","M462 464H762V495H462Z","M729 691H877V708H729Z"],
    "original": "작가님 예술활동증명 기준을 보면 제도 내의 활동만 인정해주던데 왜 그런 거죠? 그것은 일종의 예술인 보호구역(Artists Reservation Area)이에요 ENTERING ARTISTS RESERVATION 이 구역 안으로 들어오면 지원도 해주고 미래도 보장해주겠다 제도권의 자비를 원한다면 규격 예술을 해라 우와 저도 당장 들어갈래요 ^^ 한국예술인보호재단 Korean Artists Reservation",
    "transcript": {"ko":"작가님 예술활동증명 기준을 보면 제도 내의 활동만 인정해주던데 왜 그런 거죠? 그것은 일종의 예술인 보호구역(Artists Reservation Area)이에요 ENTERING ARTISTS RESERVATION 이 구역 안으로 들어오면 지원도 해주고 미래도 보장해주겠다 제도권의 자비를 원한다면 규격 예술을 해라 우와 저도 당장 들어갈래요 ^^ 한국예술인보호재단 Korean Artists Reservation","en":"As an artist, can you tell me why only work within the system counts when you apply for proof of artistic activity? It’s a kind of reservation for artists. (Artists Reservation Area) ENTERING ARTISTS RESERVATION Come inside and we’ll fund you, secure your future. Want the establishment’s charity? Make art to spec. Wow! I want in right now! ^^ Korean Artists Reservation Foundation Korean Artists Reservation","ja":"先生、芸術活動証明の基準を見ると、制度の枠内での活動しか認められないのはどうしてですか？ 一種の芸術家保護区ですよ。（Artists Reservation Area） ENTERING ARTISTS RESERVATION ここに入れば支援もするし、将来も保証する。お上のお慈悲が欲しければ、規格どおりの芸術をやれ。 わあ、私も今すぐ入りたい！ ^^ 韓国芸術家保護財団 Korean Artists Reservation","zh-Hans":"老师，我看了艺术活动证明的标准，怎么只承认体制内的活动啊？ 那是一种艺术家保护区（Artists Reservation Area）。 ENTERING ARTISTS RESERVATION 进了这个区，就给你资助，还保障你的未来。想要体制的恩赐，就搞符合规格的艺术。 哇，我也要马上进去！ ^^ 韩国艺术家保护财团 Korean Artists Reservation","zh-Hant":"老師，我看了藝術活動證明的標準，怎麼只承認體制內的活動啊？ 那是一種藝術家保護區（Artists Reservation Area）。 ENTERING ARTISTS RESERVATION 進了這個區，就給你補助，還保障你的未來。想要體制的恩賜，就搞符合規格的藝術。 哇，我也要馬上進去！ ^^ 韓國藝術家保護財團 Korean Artists Reservation"},
    "lines": [
      {"x":27,"y":179,"width":410,"size":23,"en":"As an artist, can you tell me why only work\nwithin the system counts when you apply\nfor proof of artistic activity?","ja":"先生、芸術活動証明の基準を見ると、\n制度の枠内での活動しか認められないのは\nどうしてですか？","zh-Hans":"老师，我看了艺术活动证明的标准，\n怎么只承认体制内的活动啊？","zh-Hant":"老師，我看了藝術活動證明的標準，\n怎麼只承認體制內的活動啊？"},
      {"x":466,"y":181,"width":407,"size":24,"en":"It’s a kind of reservation for artists.\n(Artists Reservation Area)","ja":"一種の芸術家保護区ですよ。\n（Artists Reservation Area）","zh-Hans":"那是一种艺术家保护区\n（Artists Reservation Area）。","zh-Hant":"那是一種藝術家保護區\n（Artists Reservation Area）。"},
      {"x":29,"y":493,"width":407,"size":24,"en":"Come inside and we’ll fund you, secure your\nfuture. Want the establishment’s charity?\nMake art to spec.","ja":"ここに入れば支援もするし、将来も保証する。\nお上のお慈悲が欲しければ、\n規格どおりの芸術をやれ。","zh-Hans":"进了这个区，就给你资助，还保障你的未来。\n想要体制的恩赐，就搞符合规格的艺术。","zh-Hant":"進了這個區，就給你補助，還保障你的未來。\n想要體制的恩賜，就搞符合規格的藝術。"},
      {"x":464,"y":489,"width":298,"size":24,"en":"Wow! I want in right now!","ja":"わあ、私も今すぐ入りたい！","zh-Hans":"哇，我也要马上进去！","zh-Hant":"哇，我也要馬上進去！"},
      {"x":730,"y":698,"width":145,"size":13,"en":"Korean Artists\nReservation Foundation","ja":"韓国芸術家保護財団","zh-Hans":"韩国艺术家保护财团","zh-Hant":"韓國藝術家保護財團"}
    ]
  },
  "1091": {
    "height": 900,
    "original": "광기를 단순히 표출만 하는 거는(자기딴엔 예술작업이라고 장식 몇 개 쪼끔 한 건 무시하고)이미 수도없이 많은 사람들이 오랜 세월 해왔고 여전히 하고 있는 것들인데(비교도 안 되는 강도와 규모로) 예술적 표현으로서 광기의 표출이라고 자해하고 전시하고 이런 거 좋게 말하면 너무 게으르다 그거를 가지고 무엇을 할 수 있는지를 보여주진 못하고 그냥 나 광기 있다고 그대로 바닥에 쏟아서 보여주고 뿌듯해하고 끝 내 안의 구린기를 드러낸다",
    "transcript": {"ko":"광기를 단순히 표출만 하는 거는(자기딴엔 예술작업이라고 장식 몇 개 쪼끔 한 건 무시하고)이미 수도없이 많은 사람들이 오랜 세월 해왔고 여전히 하고 있는 것들인데(비교도 안 되는 강도와 규모로) 예술적 표현으로서 광기의 표출이라고 자해하고 전시하고 이런 거 좋게 말하면 너무 게으르다 그거를 가지고 무엇을 할 수 있는지를 보여주진 못하고 그냥 나 광기 있다고 그대로 바닥에 쏟아서 보여주고 뿌듯해하고 끝 내 안의 구린기를 드러낸다","en":"Just letting your madness out (never mind the few frills you add to call it art) is something countless people have done for ages and still do today (with an intensity and on a scale that put you to shame). Self-harm, putting it on display, calling it “madness as artistic expression”… To put it kindly, that’s lazy as hell. You can’t show us what you can do with it. You just dump it all on the floor like, “Look, I’ve got madness!” Feel proud of yourself. The end. I lay bare my inner crappiness.","ja":"ただ狂気をぶちまけるだけなら（本人は芸術のつもりでちょこっと飾りをつけたみたいだけど、そこは無視して）大昔から無数の人がやってきたし、今もやってる（比べものにならない強度と規模で）。 芸術表現として狂気をさらけ出すとかで自傷して展示してって、よく言っても手抜きが過ぎる。 それで何ができるかは見せられず、「ほら、俺には狂気があるぞ」ってそのまま床にぶちまけて見せて、得意げになって終わり。 内なるダサ気をさらけ出す。","zh-Hans":"光是宣泄疯狂（先不提你为了自认为的艺术创作加的那点儿装饰），早就有无数人干了不知多少年了，现在还在干（那强度和规模，你根本没法比）。 自残，拿去展览，说这是用艺术表现疯狂。说得好听点，实在是太懒了。 拿它能做出什么来，你展示不了。就把它原样往地上一倒：“看，我有疯劲！”然后沾沾自喜，完了。 我展现内心的烂劲。","zh-Hant":"光是宣洩瘋狂（先不提你為了自認的藝術創作加的那一點裝飾），早就有無數人做了不知多少年了，現在還在做（那強度和規模，你根本沒得比）。 自殘，拿去展覽，說這是用藝術表現瘋狂。說得好聽點，實在是太懶了。 拿它能做出什麼來，你展示不了。就把它原樣往地上一倒：「看，我有瘋勁！」然後沾沾自喜，完了。 我展現內心的爛勁。"},
    "mask": "masks/1091.png",
    "lines": [
      {"x":26,"y":177,"width":411,"size":22,"en":"Just letting your madness out (never mind\nthe few frills you add to call it art) is something\ncountless people have done for ages and still\ndo today (with an intensity and on a scale\nthat put you to shame).","ja":"ただ狂気をぶちまけるだけなら（本人は\n芸術のつもりでちょこっと飾りをつけた\nみたいだけど、そこは無視して）大昔から\n無数の人がやってきたし、今もやってる\n（比べものにならない強度と規模で）。","zh-Hans":"光是宣泄疯狂（先不提你为了自认为的\n艺术创作加的那点儿装饰），早就有无数人\n干了不知多少年了，现在还在干\n（那强度和规模，你根本没法比）。","zh-Hant":"光是宣洩瘋狂（先不提你為了自認的\n藝術創作加的那一點裝飾），早就有無數人\n做了不知多少年了，現在還在做\n（那強度和規模，你根本沒得比）。"},
      {"x":465,"y":177,"width":410,"size":22,"en":"Self-harm, putting it on display, calling it\n“madness as artistic expression”…\nTo put it kindly, that’s lazy as hell.","ja":"芸術表現として狂気をさらけ出すとかで\n自傷して展示してって、よく言っても\n手抜きが過ぎる。","zh-Hans":"自残，拿去展览，说这是用艺术表现疯狂。\n说得好听点，实在是太懒了。","zh-Hant":"自殘，拿去展覽，說這是用藝術表現瘋狂。\n說得好聽點，實在是太懶了。"},
      {"x":25,"y":490,"width":409,"size":23,"en":"You can’t show us what you can do with it.\nYou just dump it all on the floor like, “Look,\nI’ve got madness!” Feel proud of yourself.\nThe end.","ja":"それで何ができるかは見せられず、\n「ほら、俺には狂気があるぞ」って\nそのまま床にぶちまけて見せて、\n得意げになって終わり。","zh-Hans":"拿它能做出什么来，你展示不了。\n就把它原样往地上一倒：“看，我有疯劲！”\n然后沾沾自喜，完了。","zh-Hant":"拿它能做出什麼來，你展示不了。\n就把它原樣往地上一倒：「看，我有瘋勁！」\n然後沾沾自喜，完了。"},
      {"x":874,"y":490,"width":405,"size":24,"align":"end","en":"I lay bare my inner crappiness.","ja":"内なるダサ気をさらけ出す。","zh-Hans":"我展现内心的烂劲。","zh-Hant":"我展現內心的爛勁。"}
    ]
  },
  "1137": {
    "height": 900,
    "original": "지금 겪는 그 고통은 당신을 성장시킬 고통인가요?(Y/N) ① \"아니요... 의미 없는 고통 같습니다...\" 그럼 좆밥새끼처럼 징징대지 말고 이게 내가 호흡하며 살아가는 대기의 구성요소인 것을 인정하고 조용히 하세요 고통 없음 0.93% 그 외 나머지 의미 있는 고통 20.95% 의미 없는 고통 78.08% ② \"예, 그렇습니다.\" 그럼 쳐꾸물대지 말고 빨리 다음단계로 넘어가세요. 한참 남았으니까",
    "transcript": {"ko":"지금 겪는 그 고통은 당신을 성장시킬 고통인가요?(Y/N) ① \"아니요... 의미 없는 고통 같습니다...\" 그럼 좆밥새끼처럼 징징대지 말고 이게 내가 호흡하며 살아가는 대기의 구성요소인 것을 인정하고 조용히 하세요 고통 없음 0.93% 그 외 나머지 의미 있는 고통 20.95% 의미 없는 고통 78.08% ② \"예, 그렇습니다.\" 그럼 쳐꾸물대지 말고 빨리 다음단계로 넘어가세요. 한참 남았으니까","en":"Will the pain you’re in right now help you grow? (Y/N) ① “No… I think it’s pointless pain…” Then quit whining like a little bitch, accept that it’s a component of the very air you breathe and shut up. No pain 0.93% Everything else Meaningful pain 20.95% Pointless pain 78.08% ② “Yes, it will.” Then quit fucking around and get to the next stage. You’ve got a long way to go.","ja":"今のその苦しみは、あなたを成長させる苦しみですか？（Y/N） ① 「いいえ…意味のない苦しみだと思います…」 じゃあ雑魚みたいにグチグチ言ってないで、自分が吸って生きてる空気の成分の一つだと認めて黙ってください。 苦しみなし 0.93% その他 意味のある苦しみ 20.95% 意味のない苦しみ 78.08% ② 「はい、そうです。」 じゃあチンタラしてないでさっさと次の段階に進んでください。まだまだ先は長いので。","zh-Hans":"你现在承受的痛苦，能让你成长吗？（Y/N） ① “不……我觉得这痛苦没什么意义……” 那就别像个废物似的哭哭唧唧了，承认它是你赖以呼吸的空气的成分之一，然后闭嘴。 无痛苦 0.93% 其他 有意义的痛苦 20.95% 无意义的痛苦 78.08% ② “是的，能。” 那就别他妈磨蹭了，赶紧进入下一阶段吧。后面还长着呢。","zh-Hant":"你現在承受的痛苦，能讓你成長嗎？（Y/N） ① 「不……我覺得這痛苦沒什麼意義……」 那就別像個廢物似的哭哭啼啼了，承認它是你賴以呼吸的空氣的成分之一，然後閉嘴。 無痛苦 0.93% 其他 有意義的痛苦 20.95% 無意義的痛苦 78.08% ② 「是的，能。」 那就別他媽的磨蹭了，快進入下一階段吧。後面還長得很呢。"},
    "mask": "masks/1137.png",
    "lines": [
      {"x":27,"y":171,"width":409,"size":26,"en":"Will the pain you’re in right now\nhelp you grow? (Y/N)","ja":"今のその苦しみは、あなたを\n成長させる苦しみですか？（Y/N）","zh-Hans":"你现在承受的痛苦，能让你成长吗？\n（Y/N）","zh-Hant":"你現在承受的痛苦，能讓你成長嗎？\n（Y/N）"},
      {"x":666,"y":197,"width":274,"size":27,"align":"middle","en":"“No… I think it’s\npointless pain…”","ja":"「いいえ…意味のない\n苦しみだと思います…」","zh-Hans":"“不……我觉得这痛苦\n没什么意义……”","zh-Hant":"「不……我覺得這痛苦\n沒什麼意義……」"},
      {"x":28,"y":480,"width":407,"size":24,"en":"Then quit whining like a little bitch,\naccept that it’s a component of the very\nair you breathe and shut up.","ja":"じゃあ雑魚みたいにグチグチ言ってないで、\n自分が吸って生きてる空気の成分の一つだと\n認めて黙ってください。","zh-Hans":"那就别像个废物似的哭哭唧唧了，\n承认它是你赖以呼吸的空气的成分之一，\n然后闭嘴。","zh-Hant":"那就別像個廢物似的哭哭啼啼了，\n承認它是你賴以呼吸的空氣的成分之一，\n然後閉嘴。"},
      {"x":175,"y":588,"width":57,"size":13,"align":"middle","en":"No pain","ja":"苦しみなし","zh-Hans":"无痛苦","zh-Hant":"無痛苦"},
      {"x":249,"y":590,"width":92,"size":13,"en":"Everything else","ja":"その他","zh-Hans":"其他","zh-Hant":"其他"},
      {"x":277,"y":635,"width":75,"size":12,"align":"middle","en":"Meaningful pain","ja":"意味のある苦しみ","zh-Hans":"有意义的痛苦","zh-Hant":"有意義的痛苦"},
      {"x":183,"y":676,"width":83,"size":13,"align":"middle","en":"Pointless pain","ja":"意味のない苦しみ","zh-Hans":"无意义的痛苦","zh-Hant":"無意義的痛苦"},
      {"x":665,"y":519,"width":218,"size":27,"align":"middle","en":"“Yes, it will.”","ja":"「はい、そうです。」","zh-Hans":"“是的，能。”","zh-Hant":"「是的，能。」"},
      {"x":468,"y":700,"width":409,"size":25,"en":"Then quit fucking around and get to the\nnext stage. You’ve got a long way to go.","ja":"じゃあチンタラしてないでさっさと次の\n段階に進んでください。まだまだ先は長いので。","zh-Hans":"那就别他妈磨蹭了，赶紧进入下一阶段吧。\n后面还长着呢。","zh-Hant":"那就別他媽的磨蹭了，快進入下一階段吧。\n後面還長得很呢。"}
    ]
  },
  "0575": {
    "height": 900,
    "original": "부자예술가? 내가 니 돈의 절반만 있었어도 지금 니 성취의 열 배는 이뤘을 듯ㅋ 부자? 부자도 예술을 할 수 있나요? ㅋㅋㅋ 부자면 감상하고 후원이나 해라 깝치지 말고ㅋㅋ 큭, 분하다... 나도 가난한 예술가로 성공해보이겠다고? 이렇게 예술가들은 앞장서서 자본계급사회를 해체시킬 수 있는 가능성을 만들어냈고 이것이 바로 그들이 아방가르드라고 불리운 이유다 그들은 새로운 환경을 만들고 그것을 유입시킴으로써 대중들을 바꾸는 것이다",
    "transcript": {"ko":"부자예술가? 내가 니 돈의 절반만 있었어도 지금 니 성취의 열 배는 이뤘을 듯ㅋ 부자? 부자도 예술을 할 수 있나요? ㅋㅋㅋ 부자면 감상하고 후원이나 해라 깝치지 말고ㅋㅋ 큭, 분하다... 나도 가난한 예술가로 성공해보이겠다고? 이렇게 예술가들은 앞장서서 자본계급사회를 해체시킬 수 있는 가능성을 만들어냈고 이것이 바로 그들이 아방가르드라고 불리운 이유다 그들은 새로운 환경을 만들고 그것을 유입시킴으로써 대중들을 바꾸는 것이다","en":"A rich artist? With half your money I’d have done ten times as much by now lol Rich? They let rich people make art? LMAO Stick to admiring it and funding it. Know your place lol Damn it… I’ll show them I can make it as a starving artist too? And so artists led the way, opening up the possibility of dismantling capitalist class society. This is precisely why they were called the avant-garde. They transform the masses by creating a new environment and introducing it into society.","ja":"金持ちの芸術家？ お前の金の半分もありゃ俺なら今頃お前の10倍は成功してたわｗ 金持ち？ 金持ちにも芸術ってできるの？ｗｗｗ金持ちは鑑賞と金出すだけにしとけよ。調子に乗んなｗｗ くっ、悔しい…俺だって貧乏芸術家として成功してみせるぞ？ こうして芸術家たちは率先して資本主義の階級社会を解体する可能性を切り開いた。 これこそ彼らが前衛と呼ばれた理由だ。彼らは新たな環境を作り出し、それを社会に取り入れることで大衆を変えるのだ。","zh-Hans":"有钱的艺术家？我要是有你一半的钱，现在的成就早就是你的十倍了呵。 富人？富人也能搞艺术吗？哈哈哈有钱就负责欣赏和赞助吧，少在那儿嘚瑟哈哈 可恶，好不甘心……我也要当个穷艺术家，成功给他们看？ 就这样，艺术家们一马当先，为瓦解资本主义阶级社会创造了可能。 这正是他们被称为先锋的原因。他们创造新的环境，再将其引入社会，从而改变大众。","zh-Hant":"有錢的藝術家？我要是有你一半的錢，現在的成就早就是你的十倍了呵。 有錢人？有錢人也能搞藝術嗎？哈哈哈有錢就負責欣賞和贊助吧，少在那邊臭屁哈哈 可惡，好不甘心……我也要當個窮藝術家，成功給他們看？ 就這樣，藝術家們一馬當先，為瓦解資本主義階級社會創造了可能。 這正是他們被稱為前衛的原因。他們創造新的環境，再將其引入社會，從而改變大眾。"},
    "mask": "masks/0575.png",
    "lines": [
      {"x":24,"y":181,"width":416,"size":23,"en":"A rich artist? With half your money I’d have\ndone ten times as much by now lol","ja":"金持ちの芸術家？ お前の金の半分もありゃ\n俺なら今頃お前の10倍は成功してたわｗ","zh-Hans":"有钱的艺术家？我要是有你一半的钱，\n现在的成就早就是你的十倍了呵。","zh-Hant":"有錢的藝術家？我要是有你一半的錢，\n現在的成就早就是你的十倍了呵。"},
      {"x":24,"y":372,"width":415,"size":25,"en":"Rich? They let rich people make art? LMAO\nStick to admiring it and funding it.\nKnow your place lol","ja":"金持ち？ 金持ちにも芸術ってできるの？ｗｗｗ\n金持ちは鑑賞と金出すだけにしとけよ。\n調子に乗んなｗｗ","zh-Hans":"富人？富人也能搞艺术吗？哈哈哈\n有钱就负责欣赏和赞助吧，\n少在那儿嘚瑟哈哈","zh-Hant":"有錢人？有錢人也能搞藝術嗎？哈哈哈\n有錢就負責欣賞和贊助吧，\n少在那邊臭屁哈哈"},
      {"x":465,"y":182,"width":412,"size":23,"en":"Damn it… I’ll show them I can make it as\na starving artist too?","ja":"くっ、悔しい…俺だって貧乏芸術家として\n成功してみせるぞ？","zh-Hans":"可恶，好不甘心……我也要当个穷艺术家，\n成功给他们看？","zh-Hant":"可惡，好不甘心……我也要當個窮藝術家，\n成功給他們看？"},
      {"x":27,"y":491,"width":410,"size":23,"en":"And so artists led the way, opening up\nthe possibility of dismantling capitalist\nclass society.","ja":"こうして芸術家たちは率先して\n資本主義の階級社会を解体する\n可能性を切り開いた。","zh-Hans":"就这样，艺术家们一马当先，\n为瓦解资本主义阶级社会\n创造了可能。","zh-Hant":"就這樣，藝術家們一馬當先，\n為瓦解資本主義階級社會\n創造了可能。"},
      {"x":466,"y":492,"width":412,"size":24,"en":"This is precisely why they were called\nthe avant-garde. They transform the\nmasses by creating a new environment\nand introducing it into society.","ja":"これこそ彼らが前衛と呼ばれた理由だ。\n彼らは新たな環境を作り出し、\nそれを社会に取り入れることで\n大衆を変えるのだ。","zh-Hans":"这正是他们被称为先锋的原因。\n他们创造新的环境，\n再将其引入社会，\n从而改变大众。","zh-Hant":"這正是他們被稱為前衛的原因。\n他們創造新的環境，\n再將其引入社會，\n從而改變大眾。"}
    ]
  },
  "0109": {
    "height": 965,
    "original": "스님, 맨손으로 선인장을 쥐고 있다면 선인장이 절 아프게 하는 건가요, 그걸 놓지 않으려 하는 제 마음이 절 아프게 하는 걸까요. 좋아요 9,494,464,847,949,494개 남들이 자꾸 건드리는 게 무서워서 겨우 만들어낸 고작 그 쬐그만 가시들이었을 텐데 그렇게 열심히 한 의사 표현을 개무시하고 끝까지 안 놓아주면서 이 고통이 누구 때문인 거 같냐는 눈빛에 선인장은 얼마나 공포스러웠을까요 뻔한 걸 굳이 또 묻는 의도가 더럽습니다",
    "transcript": {"ko":"스님, 맨손으로 선인장을 쥐고 있다면 선인장이 절 아프게 하는 건가요, 그걸 놓지 않으려 하는 제 마음이 절 아프게 하는 걸까요. 좋아요 9,494,464,847,949,494개 남들이 자꾸 건드리는 게 무서워서 겨우 만들어낸 고작 그 쬐그만 가시들이었을 텐데 그렇게 열심히 한 의사 표현을 개무시하고 끝까지 안 놓아주면서 이 고통이 누구 때문인 거 같냐는 눈빛에 선인장은 얼마나 공포스러웠을까요 뻔한 걸 굳이 또 묻는 의도가 더럽습니다","en":"Master, if I’m gripping a cactus with my bare hands, is it the cactus that hurts me, or is it my own unwillingness to let go? 9,494,464,847,949,494 likes Scared of people constantly poking at it, the poor thing barely managed to grow those tiny spines. You completely ignore what it’s trying so hard to tell you and still won’t let go. How terrified must that cactus be when you look at it like, “Whose fault is this pain?” You know the answer. Asking anyway is a dirty trick.","ja":"お坊さん、素手でサボテンを握っているとき、私を苦しめているのはサボテンでしょうか。それとも、手放すまいとする私の心でしょうか。 いいね！9,494,464,847,949,494件 人に何度も触られるのが怖くて、やっとの思いで生やしたのがあの小さな棘だけでしょうに。 あれほど懸命に意思表示してるのをガン無視して、最後まで放さずに、 「この痛みは誰のせいだと思う？」って目で見られて、サボテンはどれだけ怖かったか。 わかりきったことをわざわざまた聞く、その魂胆が汚いです。","zh-Hans":"师父，如果我徒手攥着一株仙人掌，让我痛苦的是仙人掌，还是我那颗不肯放手的心呢。 9,494,464,847,949,494 次赞 它怕别人老是碰它，好不容易才长出那么一点点小刺来。 它那么拼命地表达意愿，你压根不理，还死活不肯松手， 还用眼神问它：“你说我这疼是谁害的？”仙人掌该有多恐惧啊。 明知故问，居心真够龌龊的。","zh-Hant":"師父，如果我徒手緊握一株仙人掌，讓我痛苦的是仙人掌，還是我那顆不肯放手的心呢。 9,494,464,847,949,494 個讚 它怕別人老是碰它，好不容易才長出那麼一點點小刺來。 它那麼拚命地表達意願，你根本不理，還死都不肯放手， 還用眼神問它：「你說我這麼痛是誰害的？」仙人掌該有多恐懼啊。 明知故問，居心真夠齷齪的。"},
    "mask": "masks/0109.png",
    "lines": [
      {"x":27,"y":54,"width":410,"size":24,"en":"Master, if I’m gripping a cactus with my\nbare hands, is it the cactus that hurts me,\nor is it my own unwillingness\nto let go?","ja":"お坊さん、素手でサボテンを握っているとき、\n私を苦しめているのはサボテンでしょうか。\nそれとも、手放すまいとする\n私の心でしょうか。","zh-Hans":"师父，如果我徒手攥着一株仙人掌，\n让我痛苦的是仙人掌，\n还是我那颗不肯放手的心呢。","zh-Hant":"師父，如果我徒手緊握一株仙人掌，\n讓我痛苦的是仙人掌，\n還是我那顆不肯放手的心呢。"},
      {"x":438,"y":175,"width":344,"size":21,"align":"end","en":"9,494,464,847,949,494 likes","ja":"いいね！9,494,464,847,949,494件","zh-Hans":"9,494,464,847,949,494 次赞","zh-Hant":"9,494,464,847,949,494 個讚"},
      {"x":466,"y":54,"width":407,"size":22,"en":"Scared of people constantly poking at it,\nthe poor thing barely managed to grow\nthose tiny spines.","ja":"人に何度も触られるのが怖くて、やっとの思いで\n生やしたのがあの小さな棘だけでしょうに。","zh-Hans":"它怕别人老是碰它，好不容易才长出\n那么一点点小刺来。","zh-Hant":"它怕別人老是碰它，好不容易才長出\n那麼一點點小刺來。"},
      {"x":27,"y":365,"width":409,"size":23,"en":"You completely ignore what it’s trying so\nhard to tell you and still won’t let go.","ja":"あれほど懸命に意思表示してるのを\nガン無視して、最後まで放さずに、","zh-Hans":"它那么拼命地表达意愿，你压根不理，\n还死活不肯松手，","zh-Hant":"它那麼拚命地表達意願，你根本不理，\n還死都不肯放手，"},
      {"x":465,"y":364,"width":413,"size":22,"en":"How terrified must that cactus be when you\nlook at it like, “Whose fault is this pain?”","ja":"「この痛みは誰のせいだと思う？」って目で\n見られて、サボテンはどれだけ怖かったか。","zh-Hans":"还用眼神问它：“你说我这疼是谁害的？”\n仙人掌该有多恐惧啊。","zh-Hant":"還用眼神問它：「你說我這麼痛是誰害的？」\n仙人掌該有多恐懼啊。"},
      {"x":27,"y":669,"width":411,"size":21,"en":"You know the answer. Asking anyway\nis a dirty trick.","ja":"わかりきったことをわざわざまた聞く、\nその魂胆が汚いです。","zh-Hans":"明知故问，居心真够龌龊的。","zh-Hant":"明知故問，居心真夠齷齪的。"}
    ]
  },
  "0599": {
    "height": 900,
    "original": "전시장에 가면 구린 작업들이 너무너무 많잖아요 그러다 문득 이런 생각이 들었어요 '전시장에 꼭 작품이 있어야 되나?' 저희 예술로남의상처를치유하는사람들의모임은 그 아이디어를 토대로 시작된 프로젝트입니다 전시장엔 참여 아티스트의 명함만 놓여 있을 뿐 벽이나 바닥 천장 어디에도 작품은 존재하지 않습니다 관객은 궁금하다면 아티스트의 명함을 보고 작업물을 올린 사이트 등을 들어가보죠. 그리고 작가는 그것들을 전시하지 않은 것에 박수를 받습니다",
    "transcript": {"ko":"전시장에 가면 구린 작업들이 너무너무 많잖아요 그러다 문득 이런 생각이 들었어요 '전시장에 꼭 작품이 있어야 되나?' 저희 예술로남의상처를치유하는사람들의모임은 그 아이디어를 토대로 시작된 프로젝트입니다 전시장엔 참여 아티스트의 명함만 놓여 있을 뿐 벽이나 바닥 천장 어디에도 작품은 존재하지 않습니다 관객은 궁금하다면 아티스트의 명함을 보고 작업물을 올린 사이트 등을 들어가보죠. 그리고 작가는 그것들을 전시하지 않은 것에 박수를 받습니다","en":"You see so much lousy work in galleries. Then one day it hit me. “Does a gallery really need art?” That idea was the starting point for our project, the Society for Healing Other People’s Wounds Through Art. All we put out are the participating artists’ business cards. No art on the walls, the floor or the ceiling. Curious visitors can use the cards to find the websites where the artists post their work. And the artists get a round of applause for not exhibiting it.","ja":"展示会場ってダサい作品だらけでしょう。あるとき、ふと思ったんです。 「展示会場に作品って本当に必要？」 その発想から始まったプロジェクトが私たち「芸術で他人の傷を癒す人の会」なんです。 会場にあるのは参加作家の名刺だけ。壁にも床にも天井にも、作品は一つもありません。 気になったお客さんは名刺を見て、作家が作品を載せているサイトなどを覗く。そして作家はそれを展示しなかったことに拍手を送られるんです。","zh-Hans":"展厅里的烂作品实在太多太多了。有一天我突然想到， “展厅里非得有作品吗？” 我们的项目“用艺术治愈他人创伤者协会”就是从这个想法开始的。 展厅里只放着参展艺术家的名片。墙上、地上、天花板上，哪儿都没有作品。 观众要是好奇，可以照着名片，去艺术家上传作品的网站之类的地方看看。然后艺术家就因为没把那些作品展出来，赢得了掌声。","zh-Hant":"展場裡的爛作品實在太多太多了。有一天我突然想到， 「展場裡非得有作品嗎？」 我們的計畫「用藝術療癒他人傷口者協會」就是從這個想法開始的。 展場裡只放著參展藝術家的名片。牆上、地上、天花板上，哪裡都沒有作品。 觀眾要是好奇，可以照著名片，去藝術家上傳作品的網站之類的地方看看。然後藝術家就因為沒把那些作品展出來，贏得了掌聲。"},
    "mask": "masks/0599.png",
    "lines": [
      {"x":27,"y":177,"width":410,"size":21,"en":"You see so much lousy work in galleries.\nThen one day it hit me.","ja":"展示会場ってダサい作品だらけでしょう。\nあるとき、ふと思ったんです。","zh-Hans":"展厅里的烂作品实在太多太多了。\n有一天我突然想到，","zh-Hant":"展場裡的爛作品實在太多太多了。\n有一天我突然想到，"},
      {"x":466,"y":177,"width":410,"size":21,"en":"“Does a gallery really need art?”","ja":"「展示会場に作品って本当に必要？」","zh-Hans":"“展厅里非得有作品吗？”","zh-Hant":"「展場裡非得有作品嗎？」"},
      {"x":467,"y":375,"width":410,"size":23,"en":"That idea was the starting point for our\nproject, the Society for Healing Other\nPeople’s Wounds Through Art.","ja":"その発想から始まったプロジェクトが\n私たち「芸術で他人の傷を癒す人の会」\nなんです。","zh-Hans":"我们的项目“用艺术治愈他人创伤者协会”\n就是从这个想法开始的。","zh-Hant":"我們的計畫「用藝術療癒他人傷口者協會」\n就是從這個想法開始的。"},
      {"x":27,"y":490,"width":407,"size":23,"en":"All we put out are the participating artists’\nbusiness cards. No art on the walls,\nthe floor or the ceiling.","ja":"会場にあるのは参加作家の名刺だけ。\n壁にも床にも天井にも、\n作品は一つもありません。","zh-Hans":"展厅里只放着参展艺术家的名片。\n墙上、地上、天花板上，\n哪儿都没有作品。","zh-Hant":"展場裡只放著參展藝術家的名片。\n牆上、地上、天花板上，\n哪裡都沒有作品。"},
      {"x":466,"y":489,"width":410,"size":23,"en":"Curious visitors can use the cards to find\nthe websites where the artists post their work.\nAnd the artists get a round of applause\nfor not exhibiting it.","ja":"気になったお客さんは名刺を見て、\n作家が作品を載せているサイトなどを覗く。\nそして作家はそれを展示しなかったことに\n拍手を送られるんです。","zh-Hans":"观众要是好奇，可以照着名片，\n去艺术家上传作品的网站之类的地方看看。\n然后艺术家就因为没把那些作品展出来，\n赢得了掌声。","zh-Hant":"觀眾要是好奇，可以照著名片，\n去藝術家上傳作品的網站之類的地方看看。\n然後藝術家就因為沒把那些作品展出來，\n贏得了掌聲。"}
    ]
  },
  "1106": {
    "height": 900,
    "original": "누굴 위해서 한번이라도 희생해본 적 있어? 니가 지금 시작하려는 니 잘난 소리 앓는 소리 들어주는 게 널 위한 나의 희생이야 악ㅋㅋㄱㅋㅋㅋㄱㅋㅋㅋㄱㅋㅋㅋㅋㅋ 어 그럼 시작할게 없는 것이나, 불가능한 것, 잃어버린 것에 대한 불평. 항상 부족해하는 마음. 너는 너무 많은 것을 가지고 있어. 일, 집, 가족, 좋은 피부. 그런데 대체 뭘 더 바래? 난 아무것도 없어. 누굴 위해 한번이라도 자기 자신을 희생해본 적 있어? 사랑받고 싶어 안달하면서도 항상 자기만 생각…",
    "transcript": {"ko":"누굴 위해서 한번이라도 희생해본 적 있어? 니가 지금 시작하려는 니 잘난 소리 앓는 소리 들어주는 게 널 위한 나의 희생이야 악ㅋㅋㄱㅋㅋㅋㄱㅋㅋㅋㄱㅋㅋㅋㅋㅋ 어 그럼 시작할게 없는 것이나, 불가능한 것, 잃어버린 것에 대한 불평. 항상 부족해하는 마음. 너는 너무 많은 것을 가지고 있어. 일, 집, 가족, 좋은 피부. 그런데 대체 뭘 더 바래? 난 아무것도 없어. 누굴 위해 한번이라도 자기 자신을 희생해본 적 있어? 사랑받고 싶어 안달하면서도 항상 자기만 생각…","en":"Have you ever made a sacrifice for anyone? Even once? Listening to all the bragging and whining you’re about to do is my sacrifice for you. AAHAHAhHAHAHAhHAHAHAhHAHAHAHAHA Okay, here goes. Complaints about things you don’t have, can’t do, or have lost. Never feeling you have enough. You have so much. A job, a home, a family, good skin. What more could you possibly want? I have nothing. Have you ever sacrificed yourself for anyone? You’re dying to be loved but only think of yourself…","ja":"誰かのために一度でも犠牲になったことある？ 今から始まるお前の自慢と泣き言を聞いてやるのが、お前のための俺の犠牲だよ。 あっｗｗっｗｗｗっｗｗｗっｗｗｗｗｗ うん、じゃあ始めるね。 ないもの、無理なこと、失ったものへの不満。いつも何かが足りない気持ち。君にはありすぎる。仕事、家、家族、きれいな肌。これ以上いったい何を望むの？ 私には何もない。誰かのために一度でも自分を犠牲にしたことある？ 愛されたくてたまらないくせに、いつも自分のことばかり…","zh-Hans":"你为谁牺牲过吗？哪怕一次？ 听你接下来吹牛、叫苦，就是我为你做的牺牲。 啊哈哈哈嗝哈哈嗝哈哈哈嗝哈哈哈哈哈 嗯，那我开始了。 抱怨没有的、办不到的、已经失去的东西。总觉得不够。你拥有的已经太多了。工作、房子、家人、好皮肤。你到底还想要什么？我什么都没有。你为别人牺牲过自己吗？哪怕一次？你那么渴望被爱，可你心里永远只想着自己…","zh-Hant":"你為誰犧牲過嗎？哪怕一次？ 聽你接下來吹牛、哭訴，就是我為你做的犧牲。 啊哈哈哈嗝哈哈嗝哈哈哈嗝哈哈哈哈哈 嗯，那我開始了。 抱怨沒有的、辦不到的、已經失去的東西。總覺得不夠。你擁有的已經太多了。工作、房子、家人、好皮膚。你到底還想要什麼？我什麼都沒有。你為別人犧牲過自己嗎？哪怕一次？你那麼渴望被愛，可你心裡永遠只想著自己…"},
    "mask": "masks/1106.png",
    "lines": [
      {"x":27,"y":185,"width":410,"size":22,"en":"Have you ever made a sacrifice for anyone?\nEven once?","ja":"誰かのために一度でも犠牲になったこと\nある？","zh-Hans":"你为谁牺牲过吗？哪怕一次？","zh-Hant":"你為誰犧牲過嗎？哪怕一次？"},
      {"x":470,"y":185,"width":405,"size":22,"en":"Listening to all the bragging and whining\nyou’re about to do is my sacrifice for you.","ja":"今から始まるお前の自慢と泣き言を\n聞いてやるのが、お前のための俺の犠牲だよ。","zh-Hans":"听你接下来吹牛、叫苦，\n就是我为你做的牺牲。","zh-Hant":"聽你接下來吹牛、哭訴，\n就是我為你做的犧牲。"},
      {"x":27,"y":498,"width":409,"size":26,"en":"AAHAHAhHAHAHAhHAHAHAhHAHAHAHAHA","ja":"あっｗｗっｗｗｗっｗｗｗっｗｗｗｗｗ","zh-Hans":"啊哈哈哈嗝哈哈嗝哈哈哈嗝哈哈哈哈哈","zh-Hant":"啊哈哈哈嗝哈哈嗝哈哈哈嗝哈哈哈哈哈"},
      {"x":875,"y":499,"width":248,"size":24,"align":"end","en":"Okay, here goes.","ja":"うん、じゃあ始めるね。","zh-Hans":"嗯，那我开始了。","zh-Hant":"嗯，那我開始了。"},
      {"x":467,"y":644,"width":410,"size":19,"fill":"#777","en":"Complaints about things you don’t have, can’t do,\nor have lost. Never feeling you have enough.\nYou have so much. A job, a home, a family, good skin.\nWhat more could you possibly want? I have nothing.\nHave you ever sacrificed yourself for anyone?\nYou’re dying to be loved but only think of yourself…","ja":"ないもの、無理なこと、失ったものへの不満。\nいつも何かが足りない気持ち。君にはありすぎる。\n仕事、家、家族、きれいな肌。これ以上いったい\n何を望むの？ 私には何もない。誰かのために\n一度でも自分を犠牲にしたことある？ 愛されたくて\nたまらないくせに、いつも自分のことばかり…","zh-Hans":"抱怨没有的、办不到的、已经失去的东西。\n总觉得不够。你拥有的已经太多了。\n工作、房子、家人、好皮肤。你到底还想要什么？\n我什么都没有。你为别人牺牲过自己吗？\n哪怕一次？你那么渴望被爱，\n可你心里永远只想着自己…","zh-Hant":"抱怨沒有的、辦不到的、已經失去的東西。\n總覺得不夠。你擁有的已經太多了。\n工作、房子、家人、好皮膚。你到底還想要什麼？\n我什麼都沒有。你為別人犧牲過自己嗎？\n哪怕一次？你那麼渴望被愛，\n可你心裡永遠只想著自己…"}
    ]
  },
  "0406": {
    "height": 900,
    "original": "[다이어트](diet) 과거 인간이 신체구조를 개혁하는 대신 구조에 순응하고 자신을 맞추던 노예적 상태를 말하는 것으로 그렇게 형성된 인식 틀은 사회를 해석하는 데에도 적용이 되어 불합리한 사회구조에 반항하지 못하고 부조리를 재생산하는 데 일조하게 만들었다 피지배계급의 의식구조 재구성을 통해 견고한 지배관계를 형성하려는 목적에서 고안된 지배계급의 설계의 한 가지로써 SNS를 통해 축적된 상대적박탈감의 폭발이 촉발한 혁명 직전까지 사용되었다",
    "transcript": {"ko":"[다이어트](diet) 과거 인간이 신체구조를 개혁하는 대신 구조에 순응하고 자신을 맞추던 노예적 상태를 말하는 것으로 그렇게 형성된 인식 틀은 사회를 해석하는 데에도 적용이 되어 불합리한 사회구조에 반항하지 못하고 부조리를 재생산하는 데 일조하게 만들었다 피지배계급의 의식구조 재구성을 통해 견고한 지배관계를 형성하려는 목적에서 고안된 지배계급의 설계의 한 가지로써 SNS를 통해 축적된 상대적박탈감의 폭발이 촉발한 혁명 직전까지 사용되었다","en":"[Dieting] (diet) A former state of servitude in which people conformed and adapted to the structure of their bodies instead of reforming it. People came to view society through this same lens. Unable to rebel against irrational social structures, they helped reproduce the very absurdities of the system. One of the ruling class’s schemes to cement its hold on power by restructuring the very consciousness of the ruled, it was used right up to the revolution sparked by a surge in relative deprivation built up on social media.","ja":"【ダイエット】(diet) かつて人間が身体の構造を改革する代わりに、その構造に従い、自らを合わせていた奴隷的な状態を指す。 こうして形成された認識の枠組みは社会の解釈にも適用され、人々は不合理な社会構造に抵抗できず、不条理の再生産に一役買うこととなった。 被支配階級の意識構造を組み替えて強固な支配関係を築くべく、支配階級が考案した方策の一つであり、 ＳＮＳで蓄積した相対的剥奪感の爆発が引き起こした革命の直前まで使われた。","zh-Hans":"【减肥】(diet) 指过去人类不去改革身体结构，反而顺从这种结构、调整自己去适应它的一种奴隶状态。 由此形成的认知框架也被用来解读社会，使人们无力反抗不合理的社会结构，反倒为荒谬的再生产出了一份力。 这是统治阶级为重塑被统治阶级的意识结构、从而巩固统治关系而设计的方案之一， 一直沿用到社交媒体上积累的相对剥夺感爆发并引燃革命的前夕。","zh-Hant":"【減肥】(diet) 指過去人類不去改革身體結構，反而順從這種結構、調整自己去適應它的一種奴隸狀態。 由此形成的認知框架也被用來解讀社會，使人們無力反抗不合理的社會結構，反倒為荒謬的再生產出了一份力。 這是統治階級為重塑被統治階級的意識結構、從而鞏固統治關係而設計的方案之一， 一直沿用到社群媒體上累積的相對剝奪感爆發並引燃革命的前夕。"},
    "mask": "masks/0406.png",
    "lines": [
      {"x":27,"y":216,"width":404,"size":46,"en":"[Dieting] (diet)","ja":"【ダイエット】(diet)","zh-Hans":"【减肥】(diet)","zh-Hant":"【減肥】(diet)"},
      {"x":28,"y":251,"width":408,"size":23,"en":"A former state of servitude in which people\nconformed and adapted to the structure of\ntheir bodies instead of reforming it.","ja":"かつて人間が身体の構造を改革する代わりに、\nその構造に従い、自らを合わせていた\n奴隷的な状態を指す。","zh-Hans":"指过去人类不去改革身体结构，\n反而顺从这种结构、调整自己去适应它的\n一种奴隶状态。","zh-Hant":"指過去人類不去改革身體結構，\n反而順從這種結構、調整自己去適應它的\n一種奴隸狀態。"},
      {"x":466,"y":196,"width":408,"size":24,"en":"People came to view society through this\nsame lens. Unable to rebel against irrational\nsocial structures, they helped reproduce\nthe very absurdities of the system.","ja":"こうして形成された認識の枠組みは\n社会の解釈にも適用され、人々は不合理な\n社会構造に抵抗できず、不条理の再生産に\n一役買うこととなった。","zh-Hans":"由此形成的认知框架也被用来解读社会，\n使人们无力反抗不合理的社会结构，\n反倒为荒谬的再生产出了一份力。","zh-Hant":"由此形成的認知框架也被用來解讀社會，\n使人們無力反抗不合理的社會結構，\n反倒為荒謬的再生產出了一份力。"},
      {"x":27,"y":504,"width":410,"size":22,"en":"One of the ruling class’s schemes to cement\nits hold on power by restructuring the very\nconsciousness of the ruled,","ja":"被支配階級の意識構造を組み替えて\n強固な支配関係を築くべく、支配階級が\n考案した方策の一つであり、","zh-Hans":"这是统治阶级为重塑被统治阶级的意识结构、\n从而巩固统治关系而设计的方案之一，","zh-Hant":"這是統治階級為重塑被統治階級的意識結構、\n從而鞏固統治關係而設計的方案之一，"},
      {"x":465,"y":504,"width":412,"size":21,"en":"it was used right up to the revolution sparked by a surge\nin relative deprivation built up on social media.","ja":"ＳＮＳで蓄積した相対的剥奪感の爆発が\n引き起こした革命の直前まで使われた。","zh-Hans":"一直沿用到社交媒体上积累的相对剥夺感\n爆发并引燃革命的前夕。","zh-Hant":"一直沿用到社群媒體上累積的相對剝奪感\n爆發並引燃革命的前夕。"}
    ]
  },
  "1174": {
    "height": 900,
    "original": "닭은 더 많은 달걀을 생산하기 위해 잠시 만들어낸 매개체에 불과하다는 충격적인 말을 봤습니다 그 끔찍한 공장식 축산이 어떻게 만들어진 건지 이제야 알겠더군요 그것을 가능하게 한 자본주의 사회가 형성된 것, 나아가 이 역사 발전 흐름의 배후에는 언제나 달걀이 존재했고 이 모든 것이 전부 달걀의 설계였던 것입니다 즉, 우리 인간은 더 많은 달걀을 생산하기 위해 잠시 만들어낸 매개체를 더 많이 생산하기 위해 잠시 만들어낸 매개체에 불과했던 것입니다... (울면서 닭강정 먹기)",
    "transcript": {"ko":"닭은 더 많은 달걀을 생산하기 위해 잠시 만들어낸 매개체에 불과하다는 충격적인 말을 봤습니다 그 끔찍한 공장식 축산이 어떻게 만들어진 건지 이제야 알겠더군요 그것을 가능하게 한 자본주의 사회가 형성된 것, 나아가 이 역사 발전 흐름의 배후에는 언제나 달걀이 존재했고 이 모든 것이 전부 달걀의 설계였던 것입니다 즉, 우리 인간은 더 많은 달걀을 생산하기 위해 잠시 만들어낸 매개체를 더 많이 생산하기 위해 잠시 만들어낸 매개체에 불과했던 것입니다... (울면서 닭강정 먹기)","en":"I read something shocking. A chicken is nothing but a temporary means devised to produce more eggs. Now I finally understand how the horror of factory farming came about. Behind the rise of the capitalist society that made it possible, indeed behind the entire course of history, there were always eggs. It was all the eggs’ design. In other words, we humans were nothing but a temporary means devised to produce more of the temporary means devised to produce more eggs… (eats sweet fried chicken, crying)","ja":"鶏はより多くの卵を産み出すために一時的に作られた媒介にすぎない、という衝撃的な一文を読みました。 あのおぞましい工場式畜産がどうやって生まれたのか、やっとわかりました。 それを可能にした資本主義社会の成立、ひいてはこの歴史の発展の背後には常に卵がいて、何もかもが卵の設計どおりだったのです。 つまり我々人間は、より多くの卵を産み出すために一時的に作られた媒介を、より多く生産するために一時的に作られた媒介にすぎなかったのです… （泣きながらタッカンジョンを食べる）","zh-Hans":"我读到一句令人震惊的话。鸡不过是为了生产更多鸡蛋而暂时造出来的媒介。 我这才明白，那么可怕的工厂化养殖是怎么出现的。 让这一切成为可能的资本主义社会的形成，乃至整个历史发展的背后，一直都有鸡蛋的身影。这一切全是鸡蛋设计好的。 也就是说，我们人类不过是为了生产更多「为了生产更多鸡蛋而暂时造出来的媒介」而暂时造出来的媒介…… （边哭边吃韩式甜辣炸鸡）","zh-Hant":"我讀到一句令人震驚的話。雞不過是為了生產更多雞蛋而暫時造出來的媒介。 我這才明白，那麼可怕的工廠化養殖是怎麼出現的。 讓這一切成為可能的資本主義社會的形成，乃至整個歷史發展的背後，一直都有雞蛋的身影。這一切全是雞蛋設計好的。 也就是說，我們人類不過是為了生產更多「為了生產更多雞蛋而暫時造出來的媒介」而暫時造出來的媒介…… （邊哭邊吃韓式甜辣炸雞）"},
    "mask": "masks/1174.png",
    "lines": [
      {"x":27,"y":181,"width":409,"size":24,"en":"I read something shocking. A chicken is\nnothing but a temporary means devised\nto produce more eggs.","ja":"鶏はより多くの卵を産み出すために\n一時的に作られた媒介にすぎない、という\n衝撃的な一文を読みました。","zh-Hans":"我读到一句令人震惊的话。鸡不过是\n为了生产更多鸡蛋而暂时造出来的媒介。","zh-Hant":"我讀到一句令人震驚的話。雞不過是\n為了生產更多雞蛋而暫時造出來的媒介。"},
      {"x":466,"y":181,"width":407,"size":25,"en":"Now I finally understand how the horror\nof factory farming came about.","ja":"あのおぞましい工場式畜産がどうやって\n生まれたのか、やっとわかりました。","zh-Hans":"我这才明白，那么可怕的工厂化养殖\n是怎么出现的。","zh-Hant":"我這才明白，那麼可怕的工廠化養殖\n是怎麼出現的。"},
      {"x":27,"y":486,"width":408,"size":23,"en":"Behind the rise of the capitalist society that\nmade it possible, indeed behind the entire\ncourse of history, there were always eggs.\nIt was all the eggs’ design.","ja":"それを可能にした資本主義社会の成立、\nひいてはこの歴史の発展の背後には\n常に卵がいて、何もかもが\n卵の設計どおりだったのです。","zh-Hans":"让这一切成为可能的资本主义社会的形成，\n乃至整个历史发展的背后，\n一直都有鸡蛋的身影。\n这一切全是鸡蛋设计好的。","zh-Hant":"讓這一切成為可能的資本主義社會的形成，\n乃至整個歷史發展的背後，\n一直都有雞蛋的身影。\n這一切全是雞蛋設計好的。"},
      {"x":466,"y":486,"width":409,"size":23,"en":"In other words, we humans were nothing but\na temporary means devised to produce more\nof the temporary means devised to produce\nmore eggs…","ja":"つまり我々人間は、より多くの卵を産み出す\nために一時的に作られた媒介を、より多く\n生産するために一時的に作られた媒介に\nすぎなかったのです…","zh-Hans":"也就是说，我们人类不过是为了生产更多\n「为了生产更多鸡蛋而暂时造出来的媒介」\n而暂时造出来的媒介……","zh-Hant":"也就是說，我們人類不過是為了生產更多\n「為了生產更多雞蛋而暫時造出來的媒介」\n而暫時造出來的媒介……"},
      {"x":462,"y":744,"width":231,"size":20,"en":"(eats sweet fried chicken, crying)","ja":"（泣きながらタッカンジョンを食べる）","zh-Hans":"（边哭边吃韩式甜辣炸鸡）","zh-Hant":"（邊哭邊吃韓式甜辣炸雞）"}
    ]
  },
  "0460": {
    "height": 1600,
    "original": "아무것에도 감흥을 느끼지 않는 사람이 되어서 눈앞에서 아끼는 사람이 자살을 해도 그저 조금의 연민으로 지켜보고만 싶다. 죽고 싶다면 죽어야지 그게 정신병에서 비롯된 충동이라고 해도 굳이 말려야 할 필요가 있을까 모든 감정은 진짜라고 믿고 싶다 삶엔 별 의미가 없으니까 주저말고 감정을 따르라고 그런 강렬한 감정을 발산하지도 못하고 저지당하는 건 얼마나 슬플까 그 순간부터는 정말로 살 이유가 없는 것이다 감정을 부정해야 하는 삶",
    "transcript": {"ko":"아무것에도 감흥을 느끼지 않는 사람이 되어서 눈앞에서 아끼는 사람이 자살을 해도 그저 조금의 연민으로 지켜보고만 싶다. 죽고 싶다면 죽어야지 그게 정신병에서 비롯된 충동이라고 해도 굳이 말려야 할 필요가 있을까 모든 감정은 진짜라고 믿고 싶다 삶엔 별 의미가 없으니까 주저말고 감정을 따르라고 그런 강렬한 감정을 발산하지도 못하고 저지당하는 건 얼마나 슬플까 그 순간부터는 정말로 살 이유가 없는 것이다 감정을 부정해야 하는 삶","en":"I want to be someone who feels nothing, so even if someone I care about takes their own life right in front of me, I can just watch with a little pity. If they want to die, let them. Even if it’s an impulse born of mental illness, do I really have to stop them? I want to believe that every feeling is real. That since life means so little, they should follow their feelings without hesitation. How sad to be stopped before you can even let out a feeling that intense. From that moment on, there really is no reason to live. A life of having to deny what you feel.","ja":"何にも心を動かされない人間になって、 大切な人が目の前で自殺しても、 ただ少しの憐れみを抱いて見ているだけでいたい。 死にたいなら死ねばいい。それが精神疾患から来る衝動だとしても、わざわざ止める必要があるだろうか。 どんな感情も本物だと信じたい。 人生に大した意味なんてないんだから、ためらわずに感情に従えって。 あれほど強い感情を発散することさえできずに止められるなんて、どんなに悲しいか。 その瞬間から、本当に生きる理由がなくなるのだ。感情を否定しなければならない人生。","zh-Hans":"我想变成一个对什么都无动于衷的人， 即使我珍惜的人在我眼前自杀， 也只想怀着一丝怜悯，静静看着。 想死就死吧。哪怕那是精神疾病引起的冲动，我有必要特意去阻止吗？ 我想相信，一切感情都是真的。 人生没什么意义，所以别犹豫，跟着感觉走吧。 那么强烈的感情，连宣泄都来不及就被制止，该有多悲哀。 从那一刻起，就真的没有活下去的理由了。不得不否定自己感情的人生。","zh-Hant":"我想變成一個對什麼都無動於衷的人， 即使我珍惜的人在我眼前自殺， 也只想懷著一絲憐憫，靜靜看著。 想死就死吧。哪怕那是精神疾病引起的衝動，我有必要特地去阻止嗎？ 我想相信，一切感情都是真的。 人生沒什麼意義，所以別猶豫，跟著感覺走吧。 那麼強烈的感情，連宣洩都來不及就被制止，該有多悲哀。 從那一刻起，就真的沒有活下去的理由了。不得不否定自己感情的人生。"},
    "mask": "masks/0460.png",
    "lines": [
      {"x":29,"y":222,"width":405,"size":24,"en":"I want to be someone who feels nothing,","ja":"何にも心を動かされない人間になって、","zh-Hans":"我想变成一个对什么都无动于衷的人，","zh-Hant":"我想變成一個對什麼都無動於衷的人，"},
      {"x":468,"y":222,"width":403,"size":24,"en":"so even if someone I care about takes\ntheir own life right in front of me,","ja":"大切な人が目の前で自殺しても、","zh-Hans":"即使我珍惜的人在我眼前自杀，","zh-Hant":"即使我珍惜的人在我眼前自殺，"},
      {"x":28,"y":534,"width":403,"size":25,"en":"I can just watch with a little pity.","ja":"ただ少しの憐れみを抱いて\n見ているだけでいたい。","zh-Hans":"也只想怀着一丝怜悯，静静看着。","zh-Hant":"也只想懷著一絲憐憫，靜靜看著。"},
      {"x":465,"y":534,"width":409,"size":23,"en":"If they want to die, let them. Even if it’s\nan impulse born of mental illness, do I\nreally have to stop them?","ja":"死にたいなら死ねばいい。それが精神疾患から\n来る衝動だとしても、わざわざ止める\n必要があるだろうか。","zh-Hans":"想死就死吧。哪怕那是精神疾病引起的冲动，\n我有必要特意去阻止吗？","zh-Hant":"想死就死吧。哪怕那是精神疾病引起的衝動，\n我有必要特地去阻止嗎？"},
      {"x":27,"y":843,"width":412,"size":24,"en":"I want to believe that every feeling is real.","ja":"どんな感情も本物だと信じたい。","zh-Hans":"我想相信，一切感情都是真的。","zh-Hant":"我想相信，一切感情都是真的。"},
      {"x":467,"y":843,"width":406,"size":24,"en":"That since life means so little, they should\nfollow their feelings without hesitation.","ja":"人生に大した意味なんてないんだから、\nためらわずに感情に従えって。","zh-Hans":"人生没什么意义，所以别犹豫，\n跟着感觉走吧。","zh-Hant":"人生沒什麼意義，所以別猶豫，\n跟著感覺走吧。"},
      {"x":26,"y":1152,"width":411,"size":24,"en":"How sad to be stopped before you can\neven let out a feeling that intense.","ja":"あれほど強い感情を発散することさえ\nできずに止められるなんて、どんなに悲しいか。","zh-Hans":"那么强烈的感情，连宣泄都来不及就被制止，\n该有多悲哀。","zh-Hant":"那麼強烈的感情，連宣洩都來不及就被制止，\n該有多悲哀。"},
      {"x":466,"y":1153,"width":406,"size":24,"en":"From that moment on, there really is\nno reason to live.\nA life of having to deny what you feel.","ja":"その瞬間から、本当に生きる理由が\nなくなるのだ。\n感情を否定しなければならない人生。","zh-Hans":"从那一刻起，就真的没有活下去的理由了。\n不得不否定自己感情的人生。","zh-Hant":"從那一刻起，就真的沒有活下去的理由了。\n不得不否定自己感情的人生。"}
    ]
  },
  "0342": {
    "height": 950,
    "original": "지금 이 자리에 나는 조금 죽고 싶다 하는 분들 손들어 보세요 그래서 지금 당장 뒤질거야? 아니죠 그럼 어떡해. 희망을 가져야 돼요 여러분 중에 대단한 사람 없어요 대부분 존나 좁밥이야 스스로를 충분히 속일 수 있다고 지금 여기 있는 여러분들 대부분은 다 늙고 병들어서 죽어요 그럼 어떡하냐고 희망을 가지라구요 좀 희망을 가지고 긍정적으로 사세요 죽을 용기가 없으면 좁밥새끼들아 와!!!~~~ 이날 공연을 관람한 500명 중 300명 이상이 일주일 내로 자살했다.",
    "transcript": {"ko":"지금 이 자리에 나는 조금 죽고 싶다 하는 분들 손들어 보세요 그래서 지금 당장 뒤질거야? 아니죠 그럼 어떡해. 희망을 가져야 돼요 여러분 중에 대단한 사람 없어요 대부분 존나 좁밥이야 스스로를 충분히 속일 수 있다고 지금 여기 있는 여러분들 대부분은 다 늙고 병들어서 죽어요 그럼 어떡하냐고 희망을 가지라구요 좀 희망을 가지고 긍정적으로 사세요 죽을 용기가 없으면 좁밥새끼들아 와!!!~~~ 이날 공연을 관람한 500명 중 300명 이상이 일주일 내로 자살했다.","en":"Show of hands. Who here feels a little like dying right now? So, gonna drop dead right now? No? Then what? You’ve gotta have hope. None of you are special. Most of you are fucking nobodies. You can easily fool yourselves. Most of you here will grow old, get sick and die. So what do you do? Have hope, I said. Have some hope. Stay positive. If you haven’t got the guts to die, you fucking losers. YEAH!!!~~~ Of the 500 people who saw the show that day, at least 300 died by suicide within a week.","ja":"今ここで、ちょっと死にたいなって人、手を挙げてください。 じゃあ今すぐくたばるの？ 違うでしょ。じゃあどうする。希望を持たなきゃ。 皆さんの中にすごい人なんていません。大半はクソ雑魚だ。自分くらい簡単に騙せるってこと。 ここにいる皆さんの大半は老いて病んで死にます。じゃあどうするんだって？希望を持てって。 少しは希望を持って前向きに生きてください。死ぬ度胸がないんならよ、クソ雑魚ども。 ワー！！！～～～ この日の公演を観た500人のうち、300人以上が一週間以内に自殺した。","zh-Hans":"在座各位，现在有点想死的请举手。 所以你现在就要去死吗？不会吧。那怎么办？得抱有希望啊。 在座的没一个多了不起。大部分都是他妈的小菜鸡。骗骗自己还不容易吗？ 在座的大多数人都会老、会生病、会死。那怎么办？我说了，要有希望啊。 拿出点希望来，积极地活着吧。要是没胆子死的话，你们这帮废物玩意儿。 哇！！！～～～ 当天观看演出的500人中，有300人以上在一周内自杀了。","zh-Hant":"在座各位，現在有點想死的請舉手。 所以你現在就要去死嗎？不會吧。那怎麼辦？得抱有希望啊。 在座的沒一個多了不起。大部分都是他媽的小咖。騙騙自己還不容易嗎？ 在座的大多數人都會老、會生病、會死。那怎麼辦？我說了，要有希望啊。 拿出點希望來，積極地活著吧。要是沒種死的話，你們這群混帳廢物。 哇！！！～～～ 當天觀看演出的500人中，有300人以上在一週內自殺了。"},
    "mask": "masks/0342.png",
    "lines": [
      {"x":28,"y":49,"width":407,"size":24,"en":"Show of hands. Who here feels a little\nlike dying right now?","ja":"今ここで、ちょっと死にたいなって人、\n手を挙げてください。","zh-Hans":"在座各位，现在有点想死的请举手。","zh-Hant":"在座各位，現在有點想死的請舉手。"},
      {"x":465,"y":49,"width":407,"size":23,"en":"So, gonna drop dead right now? No?\nThen what? You’ve gotta have hope.","ja":"じゃあ今すぐくたばるの？ 違うでしょ。\nじゃあどうする。希望を持たなきゃ。","zh-Hans":"所以你现在就要去死吗？不会吧。\n那怎么办？得抱有希望啊。","zh-Hant":"所以你現在就要去死嗎？不會吧。\n那怎麼辦？得抱有希望啊。"},
      {"x":28,"y":359,"width":407,"size":22,"en":"None of you are special. Most of you are\nfucking nobodies. You can easily fool\nyourselves.","ja":"皆さんの中にすごい人なんていません。\n大半はクソ雑魚だ。自分くらい簡単に\n騙せるってこと。","zh-Hans":"在座的没一个多了不起。大部分都是他妈的\n小菜鸡。骗骗自己还不容易吗？","zh-Hant":"在座的沒一個多了不起。大部分都是他媽的\n小咖。騙騙自己還不容易嗎？"},
      {"x":465,"y":359,"width":409,"size":22,"en":"Most of you here will grow old, get sick\nand die. So what do you do?\nHave hope, I said.","ja":"ここにいる皆さんの大半は老いて病んで\n死にます。じゃあどうするんだって？\n希望を持てって。","zh-Hans":"在座的大多数人都会老、会生病、会死。\n那怎么办？我说了，要有希望啊。","zh-Hant":"在座的大多數人都會老、會生病、會死。\n那怎麼辦？我說了，要有希望啊。"},
      {"x":27,"y":666,"width":411,"size":23,"en":"Have some hope. Stay positive. If you haven’t\ngot the guts to die, you fucking losers.","ja":"少しは希望を持って前向きに生きてください。\n死ぬ度胸がないんならよ、クソ雑魚ども。","zh-Hans":"拿出点希望来，积极地活着吧。\n要是没胆子死的话，你们这帮废物玩意儿。","zh-Hant":"拿出點希望來，積極地活著吧。\n要是沒種死的話，你們這群混帳廢物。"},
      {"x":664,"y":729,"width":190,"size":40,"angle":-17,"en":"YEAH!!!~~~","ja":"ワー！！！～～～","zh-Hans":"哇！！！～～～","zh-Hant":"哇！！！～～～"},
      {"x":482,"y":888,"width":393,"size":22,"en":"Of the 500 people who saw the show that day,\nat least 300 died by suicide within a week.","ja":"この日の公演を観た500人のうち、\n300人以上が一週間以内に自殺した。","zh-Hans":"当天观看演出的500人中，\n有300人以上在一周内自杀了。","zh-Hant":"當天觀看演出的500人中，\n有300人以上在一週內自殺了。"}
    ]
  },
  "0369": {
    "height": 708,
    "original": "니체는 위인들의 모든 성취가 '열정적 진득함'. 곧 부단한 노력의 결과임에도 불구하고 대부분의 사람들이 그들의 노력보다 선천적 '재능'에 집중하는 현상에 한탄하며 말했다. \"니들이 왜 재능에 집중을 해 있지도 않은 새끼들이...\" 그들이 계속 노력할 수 있었던 것은 그들이 가진 재능이 꾸준히 만족할 만한, 또 노력의 원동력이 되는 작은 성취들을 가져다줬기 때문이다. 비록 남들 눈에는 보이지 않을지라도 그들에겐 느껴지는 그들의 손끝에 어렴풋이 만져지는 어떤 가능성",
    "transcript": {"ko":"니체는 위인들의 모든 성취가 '열정적 진득함'. 곧 부단한 노력의 결과임에도 불구하고 대부분의 사람들이 그들의 노력보다 선천적 '재능'에 집중하는 현상에 한탄하며 말했다. \"니들이 왜 재능에 집중을 해 있지도 않은 새끼들이...\" 그들이 계속 노력할 수 있었던 것은 그들이 가진 재능이 꾸준히 만족할 만한, 또 노력의 원동력이 되는 작은 성취들을 가져다줬기 때문이다. 비록 남들 눈에는 보이지 않을지라도 그들에겐 느껴지는 그들의 손끝에 어렴풋이 만져지는 어떤 가능성","en":"Nietzsche held that all great achievements are the fruit of “passionate persistence,” that is, tireless effort. Yet most people focus on innate “talent” rather than that effort. Nietzsche lamented this, saying, “Why are you so hung up on talent? You fuckers have none…” What kept them working was their talent. It kept bringing them small successes, enough to give them satisfaction and fuel their next effort. Even if no one else could see it, they could feel it, a possibility just brushing their fingertips.","ja":"偉人の功績はすべて「情熱的な粘り強さ」、つまり絶え間ない努力の賜物なのに、 たいていの人は努力よりも生まれつきの「才能」に目を向ける。ニーチェはそれを嘆いて言った。 「なんで才能にこだわるんだよ。持ってもねえクズどもが…」 彼らが努力を続けられたのは、才能が絶えず小さな成果をもたらしてくれたからだ。満足感を得られ、また努力する原動力にもなるような成果を。他人の目には見えなくても、彼らには感じられる、指先にかすかに触れるある可能性","zh-Hans":"尼采认为，伟人的一切成就都源自“满怀热情的坚持”，也就是不懈的努力。 可大多数人关注的不是他们的努力，而是与生俱来的“天赋”。尼采为此感叹道： “你们怎么就盯着天赋不放？一帮没天赋的混蛋……” 他们之所以能不断努力，是因为他们的天赋总能带来一点小小的成就，足以让他们感到满足，也成为继续努力的动力。哪怕别人看不见，他们也能感觉到，指尖依稀触得到的某种可能","zh-Hant":"尼采認為，偉人的一切成就都源自「滿懷熱情的堅持」，也就是不懈的努力。 可大多數人關注的不是他們的努力，而是與生俱來的「天分」。尼采為此感嘆道： 「你們幹嘛死盯著天分？一群沒天分的混蛋……」 他們之所以能不斷努力，是因為他們的天分總能帶來一點小小的成就，足以讓他們感到滿足，也成為繼續努力的動力。哪怕別人看不見，他們也能感覺到，指尖依稀觸得到的某種可能"},
    "mask": "masks/0369.png",
    "lines": [
      {"x":26,"y":69,"width":411,"size":22,"en":"Nietzsche held that all great achievements\nare the fruit of “passionate persistence,”\nthat is, tireless effort.","ja":"偉人の功績はすべて「情熱的な粘り強さ」、\nつまり絶え間ない努力の賜物なのに、","zh-Hans":"尼采认为，伟人的一切成就都源自\n“满怀热情的坚持”，也就是不懈的努力。","zh-Hant":"尼采認為，偉人的一切成就都源自\n「滿懷熱情的堅持」，也就是不懈的努力。"},
      {"x":464,"y":69,"width":413,"size":22,"en":"Yet most people focus on innate “talent”\nrather than that effort. Nietzsche\nlamented this, saying,","ja":"たいていの人は努力よりも生まれつきの\n「才能」に目を向ける。ニーチェは\nそれを嘆いて言った。","zh-Hans":"可大多数人关注的不是他们的努力，\n而是与生俱来的“天赋”。\n尼采为此感叹道：","zh-Hant":"可大多數人關注的不是他們的努力，\n而是與生俱來的「天分」。\n尼采為此感嘆道："},
      {"x":27,"y":380,"width":363,"size":22,"en":"“Why are you so hung up on talent?\nYou fuckers have none…”","ja":"「なんで才能にこだわるんだよ。\n持ってもねえクズどもが…」","zh-Hans":"“你们怎么就盯着天赋不放？\n一帮没天赋的混蛋……”","zh-Hant":"「你們幹嘛死盯著天分？\n一群沒天分的混蛋……」"},
      {"x":479,"y":378,"width":396,"size":23,"en":"What kept them working was their talent.\nIt kept bringing them small successes,\nenough to give them satisfaction and\nfuel their next effort.\nEven if no one else could see it,\nthey could feel it, a possibility\njust brushing their fingertips.","ja":"彼らが努力を続けられたのは、才能が\n絶えず小さな成果をもたらしてくれた\nからだ。満足感を得られ、また努力する\n原動力にもなるような成果を。\n他人の目には見えなくても、彼らには\n感じられる、指先にかすかに触れる\nある可能性","zh-Hans":"他们之所以能不断努力，是因为他们的\n天赋总能带来一点小小的成就，\n足以让他们感到满足，\n也成为继续努力的动力。\n哪怕别人看不见，他们也能感觉到，\n指尖依稀触得到的某种可能","zh-Hant":"他們之所以能不斷努力，是因為他們的\n天分總能帶來一點小小的成就，\n足以讓他們感到滿足，\n也成為繼續努力的動力。\n哪怕別人看不見，他們也能感覺到，\n指尖依稀觸得到的某種可能"}
    ]
  },
  "1179": {
    "height": 900,
    "original": "마음챙김(mindfulness), 명상(meditation)을 조직원 웰빙 프로그램으로 채택하는 기업의 수가 지속적으로 증가하고 있습니다 이에 대한 배경으로는 명상 효과에 대한 과학적 데이터 누적, 스트레스 증가 및 직원 몰입의 중요성 대두 등 달라진 업무 환경, 그리고 \"비울수록 행복하다는 환상은 깨졌다!!! 이제 벌수록 행복한 세상을 만들어줄 테니 정신건강은 걱정 말고 이 무한 경쟁 체제에 맘껏 몸을 던져라.\"라는 사회의 뚜렷한 메시지가 있습니다 자본이 이긴다",
    "transcript": {"ko":"마음챙김(mindfulness), 명상(meditation)을 조직원 웰빙 프로그램으로 채택하는 기업의 수가 지속적으로 증가하고 있습니다 이에 대한 배경으로는 명상 효과에 대한 과학적 데이터 누적, 스트레스 증가 및 직원 몰입의 중요성 대두 등 달라진 업무 환경, 그리고 \"비울수록 행복하다는 환상은 깨졌다!!! 이제 벌수록 행복한 세상을 만들어줄 테니 정신건강은 걱정 말고 이 무한 경쟁 체제에 맘껏 몸을 던져라.\"라는 사회의 뚜렷한 메시지가 있습니다 자본이 이긴다","en":"More and more companies are introducing mindfulness and meditation as part of their employee wellness programs. Factors include growing scientific evidence of the benefits of meditation, a changing workplace with rising stress and more focus on employee engagement, and this: “The myth that letting go makes you happier is dead!!! Now we’ll give you a world where the more you earn, the happier you are. Don’t worry about your mental health. Throw yourself into this endless rat race with all you’ve got.” So says society, loud and clear. Capital wins","ja":"マインドフルネス（mindfulness）や瞑想（meditation）を従業員向けの健康増進プログラムに取り入れる企業が増え続けています。 その背景には、瞑想の効果を裏付ける科学的データの蓄積、ストレスの増大や従業員のエンゲージメントの重要性の高まりといった職場環境の変化、そして 「心を空にするほど幸せになれるという幻想は砕けた！！！これからは稼ぐほど幸せになる世の中にしてやるから、 心の健康なんて気にせず、思う存分この無限競争社会に飛び込め」という、社会からの明確なメッセージがあります。 資本が勝つ","zh-Hans":"越来越多的企业将正念（mindfulness）和冥想（meditation）纳入员工身心健康计划。 背后的原因包括：关于冥想功效的科学数据不断积累，工作环境发生变化，压力增大，员工敬业度日益受到重视，以及 “越放空自己就越幸福的幻想已经破灭了！！！今后我们会给你们创造一个赚得越多就越幸福的世界， 不必担心心理健康，尽管一头扎进这场永无止境的竞争吧。”这就是社会发出的明确信号。 资本获胜","zh-Hant":"越來越多企業將正念（mindfulness）和冥想（meditation）納入員工身心健康計畫。 背後的原因包括：關於冥想成效的科學數據不斷累積，工作環境改變，壓力增加，員工投入度日益受到重視，以及 「越放空自己就越幸福的幻想已經破滅了！！！今後我們會給你們打造一個賺得越多就越幸福的世界， 不必擔心心理健康，儘管一頭栽進這場永無止境的競爭吧。」這就是社會發出的明確訊息。 資本獲勝"},
    "mask": "masks/1179.png",
    "lines": [
      {"x":27,"y":181,"width":407,"size":23,"en":"More and more companies are introducing\nmindfulness and meditation as part of\ntheir employee wellness programs.","ja":"マインドフルネス（mindfulness）や\n瞑想（meditation）を従業員向けの\n健康増進プログラムに取り入れる企業が\n増え続けています。","zh-Hans":"越来越多的企业将正念（mindfulness）\n和冥想（meditation）纳入\n员工身心健康计划。","zh-Hant":"越來越多企業將正念（mindfulness）\n和冥想（meditation）納入\n員工身心健康計畫。"},
      {"x":465,"y":181,"width":409,"size":22,"en":"Factors include growing scientific\nevidence of the benefits of meditation,\na changing workplace with rising stress and\nmore focus on employee engagement, and this:","ja":"その背景には、瞑想の効果を裏付ける科学的\nデータの蓄積、ストレスの増大や従業員の\nエンゲージメントの重要性の高まりといった\n職場環境の変化、そして","zh-Hans":"背后的原因包括：关于冥想功效的科学数据\n不断积累，工作环境发生变化，压力增大，\n员工敬业度日益受到重视，以及","zh-Hant":"背後的原因包括：關於冥想成效的科學數據\n不斷累積，工作環境改變，壓力增加，\n員工投入度日益受到重視，以及"},
      {"x":27,"y":488,"width":410,"size":20,"en":"“The myth that letting go makes you happier is dead!!!\nNow we’ll give you a world where the more you earn,\nthe happier you are.","ja":"「心を空にするほど幸せになれるという幻想は\n砕けた！！！これからは稼ぐほど幸せになる\n世の中にしてやるから、","zh-Hans":"“越放空自己就越幸福的幻想已经破灭了！！！\n今后我们会给你们创造一个\n赚得越多就越幸福的世界，","zh-Hant":"「越放空自己就越幸福的幻想已經破滅了！！！\n今後我們會給你們打造一個\n賺得越多就越幸福的世界，"},
      {"x":465,"y":490,"width":410,"size":21,"en":"Don’t worry about your mental health.\nThrow yourself into this endless rat race\nwith all you’ve got.” So says society, loud and clear.","ja":"心の健康なんて気にせず、思う存分この\n無限競争社会に飛び込め」という、\n社会からの明確なメッセージがあります。","zh-Hans":"不必担心心理健康，尽管一头扎进这场\n永无止境的竞争吧。”\n这就是社会发出的明确信号。","zh-Hant":"不必擔心心理健康，儘管一頭栽進這場\n永無止境的競爭吧。」\n這就是社會發出的明確訊息。"},
      {"x":873,"y":614,"width":176,"size":28,"align":"end","weight":700,"en":"Capital\nwins","ja":"資本が\n勝つ","zh-Hans":"资本\n获胜","zh-Hant":"資本\n獲勝"}
    ]
  },
  "0343": {
    "height": 957,
    "original": "별 이유도 근거도 없는 당신은 멋지고 특별하고 사랑스럽다는 위로에 질리셨죠? 네!! 아무 위안도 안 되고 반발심만 일으키고 오히려 놀리는 거 같았죠! 네!!! 그럼 이제 여러분은 안 멋지고 안 특별하고 안 사랑스럽습니다. 그리고 그럼으로써 여러분을 제외한 다른 모든 분들은 더 멋지고 더 특별하고 더 사랑스러워졌습니다~! 씨발안돼! 그쵸 그거라도 있어야겠죠? 그 동안 왜 그런 위로만 받아야 했는지 이유는 굳이 말 안 해줘도 되겠죠? 네!!! (그리고 세상엔 다시 평화가 찾아왔다)",
    "transcript": {"ko":"별 이유도 근거도 없는 당신은 멋지고 특별하고 사랑스럽다는 위로에 질리셨죠? 네!! 아무 위안도 안 되고 반발심만 일으키고 오히려 놀리는 거 같았죠! 네!!! 그럼 이제 여러분은 안 멋지고 안 특별하고 안 사랑스럽습니다. 그리고 그럼으로써 여러분을 제외한 다른 모든 분들은 더 멋지고 더 특별하고 더 사랑스러워졌습니다~! 씨발안돼! 그쵸 그거라도 있어야겠죠? 그 동안 왜 그런 위로만 받아야 했는지 이유는 굳이 말 안 해줘도 되겠죠? 네!!! (그리고 세상엔 다시 평화가 찾아왔다)","en":"Sick of being told how amazing, special and lovable you are, with absolutely nothing to back it up? YES!! No comfort at all, right? It just made you mad. Like they were making fun of you! YES!!! All right, then. You’re no longer amazing, special or lovable. And that makes everyone except you even more amazing, even more special and even more lovable~! FUCK, NO! Right? You need at least that much, huh? I don’t have to spell out why that’s the only comfort you’ve ever been offered, do I? YES!!! (And peace returned to the world.)","ja":"何の根拠もなく「君は素敵で特別で愛おしい」なんて慰められるの、もううんざりですよね？ はい！！ 慰めどころか反発したくなるし、むしろバカにされてるみたいでしたよね！ はい！！！ では今から皆さんは、素敵でも特別でも愛おしくもありません。これで皆さん以外のすべての人が、もっと素敵で、もっと特別で、もっと愛おしくなりました～！ ふざけんな！ でしょう？ せめてそれくらいは必要ですよね？今までそんな慰めしかもらえなかった理由はわざわざ言わなくてもわかりますよね？ はい！！！ （こうして世界に再び平和が訪れた）","zh-Hans":"毫无根据地夸你很棒、很特别、很可爱，这种安慰听腻了吧？ 对！！ 一点也安慰不了你，只让你反感，反倒像在嘲笑你吧！ 对！！！ 那么，从现在起，各位不棒、不特别、也不可爱了。这样一来，除了你们，其他所有人都变得更棒、更特别、更可爱了～！ 操，不行！ 对吧？好歹也得有这么点安慰吧？至于为什么一直以来你们只能得到这种安慰，不用我特意说明了吧？ 对！！！ （于是世界又恢复了和平）","zh-Hant":"毫無根據地誇你很棒、很特別、很可愛，這種安慰聽膩了吧？ 對！！ 一點也安慰不了你，只讓你反感，反倒像在嘲笑你吧！ 對！！！ 那麼，從現在起，各位不棒、不特別、也不可愛了。這樣一來，除了你們，其他所有人都變得更棒、更特別、更可愛了～！ 幹，不行！ 對吧？好歹也得有這麼點安慰吧？至於為什麼一直以來你們只能得到這種安慰，不用我特地說明了吧？ 對！！！ （於是世界又恢復了和平）"},
    "mask": "masks/0343.png",
    "lines": [
      {"x":27,"y":50,"width":407,"size":22,"en":"Sick of being told how amazing, special\nand lovable you are, with absolutely\nnothing to back it up?","ja":"何の根拠もなく「君は素敵で特別で\n愛おしい」なんて慰められるの、\nもううんざりですよね？","zh-Hans":"毫无根据地夸你很棒、很特别、很可爱，\n这种安慰听腻了吧？","zh-Hant":"毫無根據地誇你很棒、很特別、很可愛，\n這種安慰聽膩了吧？"},
      {"x":376,"y":272,"width":103,"size":38,"align":"middle","weight":700,"en":"YES!!","ja":"はい！！","zh-Hans":"对！！","zh-Hant":"對！！"},
      {"x":465,"y":50,"width":410,"size":23,"en":"No comfort at all, right? It just made you\nmad. Like they were making fun of you!","ja":"慰めどころか反発したくなるし、\nむしろバカにされてるみたいでしたよね！","zh-Hans":"一点也安慰不了你，只让你反感，\n反倒像在嘲笑你吧！","zh-Hant":"一點也安慰不了你，只讓你反感，\n反倒像在嘲笑你吧！"},
      {"x":823,"y":285,"width":103,"size":38,"align":"middle","weight":700,"en":"YES!!!","ja":"はい！！！","zh-Hans":"对！！！","zh-Hant":"對！！！"},
      {"x":27,"y":360,"width":412,"size":22,"en":"All right, then. You’re no longer amazing,\nspecial or lovable. And that makes\neveryone except you even more amazing,\neven more special and even more lovable~!","ja":"では今から皆さんは、素敵でも特別でも\n愛おしくもありません。これで皆さん以外の\nすべての人が、もっと素敵で、もっと特別で、\nもっと愛おしくなりました～！","zh-Hans":"那么，从现在起，各位不棒、不特别、\n也不可爱了。这样一来，除了你们，\n其他所有人都变得更棒、更特别、\n更可爱了～！","zh-Hant":"那麼，從現在起，各位不棒、不特別、\n也不可愛了。這樣一來，除了你們，\n其他所有人都變得更棒、更特別、\n更可愛了～！"},
      {"x":673,"y":395,"width":252,"size":37,"align":"middle","weight":700,"en":"FUCK, NO!","ja":"ふざけんな！","zh-Hans":"操，不行！","zh-Hant":"幹，不行！"},
      {"x":27,"y":668,"width":408,"size":21,"en":"Right? You need at least that much, huh?\nI don’t have to spell out why that’s the\nonly comfort you’ve ever been offered, do I?","ja":"でしょう？ せめてそれくらいは必要ですよね？\n今までそんな慰めしかもらえなかった理由は\nわざわざ言わなくてもわかりますよね？","zh-Hans":"对吧？好歹也得有这么点安慰吧？\n至于为什么一直以来你们只能得到这种安慰，\n不用我特意说明了吧？","zh-Hant":"對吧？好歹也得有這麼點安慰吧？\n至於為什麼一直以來你們只能得到這種安慰，\n不用我特地說明了吧？"},
      {"x":383,"y":886,"width":103,"size":38,"align":"middle","weight":700,"en":"YES!!!","ja":"はい！！！","zh-Hans":"对！！！","zh-Hant":"對！！！"},
      {"x":669,"y":674,"width":407,"size":22,"align":"middle","en":"(And peace returned to the world.)","ja":"（こうして世界に再び平和が訪れた）","zh-Hans":"（于是世界又恢复了和平）","zh-Hant":"（於是世界又恢復了和平）"}
    ]
  },
  "1145": {
    "height": 900,
    "original": "내가 게으른 탓이라며 결과를 본인의 잘못으로 돌리는 사고방식은, 어쨌든 같은 실패는 마주하겠지만 그를 받아들이는 데 있어 확연한 차이를 만들어냅니다 내가 초래했기 때문에 결과를 겸허히 받아들이지만 그 인생의 붕괴 도중에 더하여 자책하며 본인을 더욱 괴롭히는 삶과 콩- 내 잘못이 아닌데 아무도 책임져주지 않는 인생을 견뎌야 한다는 좌절감에 시달리며 누구의 잘못인지를 애타게 찾아다니는 삶 휙- 휙- 당신은 실패를 앞에 두고 어떤 태도를 취하시겠습니까? 어떤 것이 건강한 삶의 방식이라고 생각하시나요?",
    "transcript": {"ko":"내가 게으른 탓이라며 결과를 본인의 잘못으로 돌리는 사고방식은, 어쨌든 같은 실패는 마주하겠지만 그를 받아들이는 데 있어 확연한 차이를 만들어냅니다 내가 초래했기 때문에 결과를 겸허히 받아들이지만 그 인생의 붕괴 도중에 더하여 자책하며 본인을 더욱 괴롭히는 삶과 콩- 내 잘못이 아닌데 아무도 책임져주지 않는 인생을 견뎌야 한다는 좌절감에 시달리며 누구의 잘못인지를 애타게 찾아다니는 삶 휙- 휙- 당신은 실패를 앞에 두고 어떤 태도를 취하시겠습니까? 어떤 것이 건강한 삶의 방식이라고 생각하시나요?","en":"Blame the outcome on your own laziness and you’ll still face the same failure either way. But that way of thinking makes a world of difference in how you take it. One life where you humbly accept the result because you brought it on yourself, but as your life falls apart, you torment yourself even more with self-reproach. BONK– Another where it wasn’t your fault, yet you’re stuck enduring a life no one will take responsibility for. Frustrated, you search desperately for someone to blame. SWISH– SWISH– Faced with failure, which attitude would you take? Which do you think is the healthy way to live?","ja":"自分が怠けたせいだと結果を自分の責任にする考え方。どのみち同じ失敗に直面することになりますが、その受け止め方には大きな違いが生まれます。 自分が招いた結果だからと謙虚に受け入れ、それでも人生が崩れていく最中に、その上自分を責めて、さらに自分を苦しめる人生と、 コツン 自分のせいでもないのに、誰も責任を取ってくれない人生に耐えるしかない。その挫折感に苦しみながら、いったい誰のせいなのかと必死に探し回る人生。 サッ サッ 失敗を前に、あなたはどちらの態度を取りますか？ どちらが健全な生き方だと思いますか？","zh-Hans":"把结果归咎于自己，认为都怪自己懒。反正要面对的失败都一样，但这种想法会让你面对失败时的心态截然不同。 一种人生，既然是自找的，就坦然接受结果，却在人生崩塌的同时，还要自责，让自己更加痛苦。 咚— 另一种人生，明明不是你的错，却得忍受这没人肯负责的人生。你饱受挫败感的折磨，急切地四处寻找，究竟是谁的错。 唰— 唰— 面对失败，你会采取哪种态度？你觉得哪种才是健康的生活方式？","zh-Hant":"把結果歸咎於自己，認為都怪自己懶。反正要面對的失敗都一樣，但這種想法會讓你面對失敗時的心態截然不同。 一種人生，既然是自找的，就坦然接受結果，卻在人生崩塌的同時，還要自責，讓自己更加痛苦。 咚— 另一種人生，明明不是你的錯，卻得忍受這沒人肯負責的人生。你飽受挫折感折磨，急切地四處尋找，究竟是誰的錯。 唰— 唰— 面對失敗，你會採取哪種態度？你覺得哪種才是健康的生活方式？"},
    "mask": "masks/1145.png",
    "lines": [
      {"x":27,"y":178,"width":411,"size":22,"en":"Blame the outcome on your own laziness\nand you’ll still face the same failure\neither way. But that way of thinking\nmakes a world of difference in how\nyou take it.","ja":"自分が怠けたせいだと結果を自分の責任に\nする考え方。どのみち同じ失敗に直面する\nことになりますが、その受け止め方には\n大きな違いが生まれます。","zh-Hans":"把结果归咎于自己，认为都怪自己懒。\n反正要面对的失败都一样，\n但这种想法会让你面对失败时的\n心态截然不同。","zh-Hant":"把結果歸咎於自己，認為都怪自己懶。\n反正要面對的失敗都一樣，\n但這種想法會讓你面對失敗時的\n心態截然不同。"},
      {"x":467,"y":178,"width":407,"size":22,"en":"One life where you humbly accept the result\nbecause you brought it on yourself, but as\nyour life falls apart, you torment yourself\neven more with self-reproach.","ja":"自分が招いた結果だからと謙虚に受け入れ、\nそれでも人生が崩れていく最中に、\nその上自分を責めて、さらに自分を\n苦しめる人生と、","zh-Hans":"一种人生，既然是自找的，就坦然接受结果，\n却在人生崩塌的同时，还要自责，\n让自己更加痛苦。","zh-Hant":"一種人生，既然是自找的，就坦然接受結果，\n卻在人生崩塌的同時，還要自責，\n讓自己更加痛苦。"},
      {"x":727,"y":299,"width":75,"size":22,"align":"middle","en":"BONK–","ja":"コツン","zh-Hans":"咚—","zh-Hant":"咚—"},
      {"x":27,"y":491,"width":407,"size":22,"en":"Another where it wasn’t your fault, yet\nyou’re stuck enduring a life no one will\ntake responsibility for. Frustrated, you\nsearch desperately for someone to blame.","ja":"自分のせいでもないのに、誰も責任を取って\nくれない人生に耐えるしかない。その挫折感に\n苦しみながら、いったい誰のせいなのかと\n必死に探し回る人生。","zh-Hans":"另一种人生，明明不是你的错，却得忍受\n这没人肯负责的人生。你饱受挫败感的折磨，\n急切地四处寻找，究竟是谁的错。","zh-Hant":"另一種人生，明明不是你的錯，卻得忍受\n這沒人肯負責的人生。你飽受挫折感折磨，\n急切地四處尋找，究竟是誰的錯。"},
      {"x":71,"y":711,"width":51,"size":21,"angle":-15,"align":"middle","en":"SWISH–","ja":"サッ","zh-Hans":"唰—","zh-Hant":"唰—"},
      {"x":320,"y":657,"width":51,"size":21,"angle":-15,"align":"middle","en":"SWISH–","ja":"サッ","zh-Hans":"唰—","zh-Hant":"唰—"},
      {"x":467,"y":491,"width":407,"size":23,"en":"Faced with failure, which attitude would\nyou take? Which do you think is the\nhealthy way to live?","ja":"失敗を前に、あなたはどちらの態度を\n取りますか？ どちらが健全な生き方だと\n思いますか？","zh-Hans":"面对失败，你会采取哪种态度？\n你觉得哪种才是健康的生活方式？","zh-Hant":"面對失敗，你會採取哪種態度？\n你覺得哪種才是健康的生活方式？"}
    ]
  },
  "0623": {
    "height": 900,
    "original": "x축은 예술에 대한 사랑 y축은 작업 수준입니다 ↑ 작업 수준 예술사랑 → 예술에 임하는 자세가 진지할수록 작업물은 개좆구린 것으로 나타나고 있습니다 막 내 삶. 모든 걸 다 바칠수록 개좆밥인 ART 왜냐면 잘하는 사람들은 자기가 하는 걸 대충 예술이라고 퉁치지 않고 좆도 신경 안 쓰고 그냥 하는 걸 할 뿐인데 좆밥 새끼들은 계속 지가 예술을 하는 건지 뭔지 자꾸 두리번거리고 그래서 예술이라고 꼭 어디에 써놓기 때문입니다",
    "transcript": {"ko":"x축은 예술에 대한 사랑 y축은 작업 수준입니다 ↑ 작업 수준 예술사랑 → 예술에 임하는 자세가 진지할수록 작업물은 개좆구린 것으로 나타나고 있습니다 막 내 삶. 모든 걸 다 바칠수록 개좆밥인 ART 왜냐면 잘하는 사람들은 자기가 하는 걸 대충 예술이라고 퉁치지 않고 좆도 신경 안 쓰고 그냥 하는 걸 할 뿐인데 좆밥 새끼들은 계속 지가 예술을 하는 건지 뭔지 자꾸 두리번거리고 그래서 예술이라고 꼭 어디에 써놓기 때문입니다","en":"The x-axis is love of art. The y-axis is quality of work. Quality of work → Love of art → We find that the more seriously you take art, the shittier your work is. The more of your life you pour in, the more you suck ART See, good artists don’t lump everything they do under “art.” They don’t give a fuck. They just do what they do. But these talentless fucks keep looking around to see if what they’re doing is art or what, so they always have to write “ART” somewhere.","ja":"X軸は芸術への愛、 Y軸は作品の出来です。 作品の出来 → 芸術愛 → 芸術に真剣に取り組むほど、作品はクソみたいな出来になると判明しました。 こう、人生を。すべてを捧げるほどクソ雑魚に ART なぜかというと、うまい人はやることを何でもかんでも芸術でひとくくりにせず、んなもんクソほども気にせず、ただやることをやるだけなんですが、クソ雑魚どもは自分がやってるのが芸術なのか何なのかキョロキョロしてばかりで、だから必ずどこかに芸術って書いとくからです。","zh-Hans":"横轴代表对艺术的热爱， 纵轴代表作品水平。 作品水平 → 热爱艺术 → 结果显示，对艺术的态度越认真，作品就越他妈烂。 就是，献出一生。越是倾尽所有越他妈菜 ART 因为有本事的人不会把自己干的事一股脑儿都叫作艺术。他们压根就他妈的不在乎，该干嘛干嘛。可那帮废物老是东张西望，琢磨自己干的到底算艺术还是什么玩意儿，所以非得找个地方写上“艺术”才行。","zh-Hant":"橫軸代表對藝術的熱愛， 縱軸代表作品水準。 作品水準 → 熱愛藝術 → 結果顯示，對藝術的態度越認真，作品就越他媽爛。 就是，獻出一生。越是傾盡所有越他媽廢 ART 因為有本事的人不會把自己做的事一股腦兒全叫作藝術。他們根本就他媽的不在乎，該幹嘛就幹嘛。可是那群廢物老是東張西望，想著自己做的到底算藝術還是什麼鬼，所以非得找個地方寫上「藝術」才行。"},
    "mask": "masks/0623.png",
    "lines": [
      {"x":29,"y":172,"width":394,"size":28,"en":"The x-axis is love of art.","ja":"X軸は芸術への愛、","zh-Hans":"横轴代表对艺术的热爱，","zh-Hant":"橫軸代表對藝術的熱愛，"},
      {"x":439,"y":213,"width":332,"size":27,"align":"end","en":"The y-axis is quality of work.","ja":"Y軸は作品の出来です。","zh-Hans":"纵轴代表作品水平。","zh-Hant":"縱軸代表作品水準。"},
      {"x":80,"y":324,"width":127,"size":18,"angle":-90,"en":"Quality of work →","ja":"作品の出来 →","zh-Hans":"作品水平 →","zh-Hant":"作品水準 →"},
      {"x":439,"y":356,"width":132,"size":19,"align":"end","en":"Love of art →","ja":"芸術愛 →","zh-Hans":"热爱艺术 →","zh-Hant":"熱愛藝術 →"},
      {"x":466,"y":168,"width":409,"size":23,"en":"We find that the more seriously you\ntake art, the shittier your work is.","ja":"芸術に真剣に取り組むほど、作品は\nクソみたいな出来になると判明しました。","zh-Hans":"结果显示，对艺术的态度越认真，\n作品就越他妈烂。","zh-Hant":"結果顯示，對藝術的態度越認真，\n作品就越他媽爛。"},
      {"x":27,"y":475,"width":411,"size":21,"en":"The more of your life you pour in, the more you suck","ja":"こう、人生を。すべてを捧げるほどクソ雑魚に","zh-Hans":"就是，献出一生。越是倾尽所有越他妈菜","zh-Hant":"就是，獻出一生。越是傾盡所有越他媽廢"},
      {"x":466,"y":475,"width":409,"size":22,"en":"See, good artists don’t lump\neverything they do under “art.” They\ndon’t give a fuck. They just do what they\ndo. But these talentless fucks keep\nlooking around to see if what they’re\ndoing is art or what, so they always\nhave to write “ART” somewhere.","ja":"なぜかというと、うまい人はやることを\n何でもかんでも芸術でひとくくりにせず、\nんなもんクソほども気にせず、ただやる\nことをやるだけなんですが、クソ雑魚どもは\n自分がやってるのが芸術なのか何なのか\nキョロキョロしてばかりで、だから必ず\nどこかに芸術って書いとくからです。","zh-Hans":"因为有本事的人不会把自己干的事\n一股脑儿都叫作艺术。他们压根就\n他妈的不在乎，该干嘛干嘛。可那帮\n废物老是东张西望，琢磨自己干的\n到底算艺术还是什么玩意儿，\n所以非得找个地方写上“艺术”才行。","zh-Hant":"因為有本事的人不會把自己做的事\n一股腦兒全叫作藝術。他們根本就\n他媽的不在乎，該幹嘛就幹嘛。可是\n那群廢物老是東張西望，想著自己做的\n到底算藝術還是什麼鬼，\n所以非得找個地方寫上「藝術」才行。"}
    ]
  },
  "0470": {
    "height": 1308,
    "original": "-구피가 자해를 해요. 구피가 열심히 달려가서 조형물이나 돌에 자신의 몸을 부딪히며 자해를 하는 것은 구피가 상당히 신이 난 상태에서 나오는 행동이니, 안심하셔도 됩니다. 너 이거 봤어? 구피가 자해를 하는 건 너무 신이 나서래 그래? 요녀석 매일 신이 나있었구나! 신나서 얼굴 다 빻은 것 좀 봐 야... 이건 좀 위험한 거 아니냐? 얘 너무 귀엽지 않아? 도대체 얼마나 신이 난 걸까? 까르르 까르르 다음 날 구피는 죽었다 고로롱",
    "transcript": {"ko":"-구피가 자해를 해요. 구피가 열심히 달려가서 조형물이나 돌에 자신의 몸을 부딪히며 자해를 하는 것은 구피가 상당히 신이 난 상태에서 나오는 행동이니, 안심하셔도 됩니다. 너 이거 봤어? 구피가 자해를 하는 건 너무 신이 나서래 그래? 요녀석 매일 신이 나있었구나! 신나서 얼굴 다 빻은 것 좀 봐 야... 이건 좀 위험한 거 아니냐? 얘 너무 귀엽지 않아? 도대체 얼마나 신이 난 걸까? 까르르 까르르 다음 날 구피는 죽었다 고로롱","en":"– My guppy’s hurting itself. If your guppy darts across the tank and hurts itself by ramming into ornaments or rocks, it’s just very excited. There’s no need to worry. Seen this? Guppies hurt themselves because they’re so excited. Yeah? You’re excited every day, little guy! So excited you smashed your face in! Hey... Isn’t this kinda dangerous? Isn’t he adorable? Just how excited can he be? Hee hee Hee hee The next day the guppy died. GLUGGLUG","ja":"－グッピーが自傷行為をします。 グッピーが勢いよく泳いで飾りや石に体をぶつけて自傷するのは、とてもはしゃいでいるときの行動ですので、ご安心ください。 これ見た？グッピーって楽しすぎて自傷するんだって。 そう？ お前、毎日はしゃいでたんだな！ はしゃぎすぎて顔が潰れちゃってさ おい…これ、ちょっとヤバくないか？ こいつ、超かわいくない？どんだけ楽しいんだろう？ キャハハキャハハ 翌日グッピーは死んだ ゴボボ","zh-Hans":"—我的孔雀鱼会自残。 孔雀鱼猛冲过去，拿身体撞装饰物或石头来自残，是它特别兴奋时才会有的行为，请您放心。 你看这个了吗？说是孔雀鱼自残，是因为太兴奋了。 是吗？ 小家伙，原来你天天都这么兴奋啊！ 瞧你兴奋得脸都撞扁了 喂……这是不是有点危险啊？ 它是不是超可爱？这得是有多兴奋啊？ 咯咯咯咯咯咯 第二天孔雀鱼死了 咕噜噜","zh-Hant":"—我的孔雀魚會自殘。 孔雀魚猛衝過去，用身體撞裝飾品或石頭來自殘，是牠特別興奮時才會有的行為，請您放心。 你看這個了嗎？聽說孔雀魚會自殘，是因為太興奮了。 是嗎？ 小傢伙，原來你天天都這麼興奮啊！ 瞧你興奮得臉都撞扁了 欸……這是不是有點危險啊？ 牠是不是超可愛？這到底是有多興奮啊？ 咯咯咯咯咯咯 隔天孔雀魚死了 咕嚕嚕"},
    "mask": "masks/0470.png",
    "lines": [
      {"x":26,"y":82,"width":409,"size":21,"weight":700,"en":"– My guppy’s hurting itself.","ja":"－グッピーが自傷行為をします。","zh-Hans":"—我的孔雀鱼会自残。","zh-Hant":"—我的孔雀魚會自殘。"},
      {"x":26,"y":106,"width":411,"size":20,"en":"If your guppy darts across the tank and hurts\nitself by ramming into ornaments or rocks,\nit’s just very excited. There’s no need to worry.","ja":"グッピーが勢いよく泳いで飾りや石に体を\nぶつけて自傷するのは、とてもはしゃいで\nいるときの行動ですので、ご安心ください。","zh-Hans":"孔雀鱼猛冲过去，拿身体撞装饰物或石头\n来自残，是它特别兴奋时才会有的行为，\n请您放心。","zh-Hant":"孔雀魚猛衝過去，用身體撞裝飾品或石頭\n來自殘，是牠特別興奮時才會有的行為，\n請您放心。"},
      {"x":464,"y":86,"width":328,"size":28,"en":"Seen this? Guppies hurt\nthemselves because\nthey’re so excited.","ja":"これ見た？グッピーって\n楽しすぎて自傷するん\nだって。","zh-Hans":"你看这个了吗？说是\n孔雀鱼自残，是因为\n太兴奋了。","zh-Hant":"你看這個了嗎？聽說\n孔雀魚會自殘，是因為\n太興奮了。"},
      {"x":831,"y":341,"width":88,"size":29,"align":"end","en":"Yeah?","ja":"そう？","zh-Hans":"是吗？","zh-Hant":"是嗎？"},
      {"x":24,"y":401,"width":413,"size":29,"en":"You’re excited every day, little guy!","ja":"お前、毎日はしゃいでたんだな！","zh-Hans":"小家伙，原来你天天都这么兴奋啊！","zh-Hant":"小傢伙，原來你天天都這麼興奮啊！"},
      {"x":465,"y":401,"width":408,"size":29,"en":"So excited you smashed your face in!","ja":"はしゃぎすぎて顔が潰れちゃってさ","zh-Hans":"瞧你兴奋得脸都撞扁了","zh-Hant":"瞧你興奮得臉都撞扁了"},
      {"x":437,"y":710,"width":414,"size":28,"align":"end","en":"Hey... Isn’t this kinda dangerous?","ja":"おい…これ、ちょっとヤバくないか？","zh-Hans":"喂……这是不是有点危险啊？","zh-Hant":"欸……這是不是有點危險啊？"},
      {"x":465,"y":712,"width":401,"size":29,"en":"Isn’t he adorable?\nJust how excited can he be?","ja":"こいつ、超かわいくない？\nどんだけ楽しいんだろう？","zh-Hans":"它是不是超可爱？\n这得是有多兴奋啊？","zh-Hant":"牠是不是超可愛？\n這到底是有多興奮啊？"},
      {"x":434,"y":1024,"width":122,"size":30,"align":"end","en":"Hee hee\nHee hee","ja":"キャハハ\nキャハハ","zh-Hans":"咯咯咯\n咯咯咯","zh-Hant":"咯咯咯\n咯咯咯"},
      {"x":465,"y":1024,"width":351,"size":28,"en":"The next day the guppy died.","ja":"翌日グッピーは死んだ","zh-Hans":"第二天孔雀鱼死了","zh-Hant":"隔天孔雀魚死了"},
      {"x":650,"y":1273,"width":141,"size":28,"align":"middle","weight":700,"en":"GLUGGLUG","ja":"ゴボボ","zh-Hans":"咕噜噜","zh-Hant":"咕嚕嚕"}
    ]
  },
  "0112": {
    "height": 1072,
    "original": "미움 받을 용기 \"자네가 불행한 것은 과거의 환경 탓이 아니네. 그렇다고 능력이 부족해서도 아니고, 자네에게는 그저 '용기'가 부족한 것뿐이야.\" 미움 받 \"아무리 어려워 보이는 관계일지라도 마주하는 것을 회피하고 뒤로 미뤄서는 안 돼. 가장 해서는 안 되는 것이 이 상황, '이대로'에 멈춰 서 있는 것이라네.\" 미움 받 미움 받을 용기... 그래, 난 두렵지 않아 난 미움 받을 준비가 됐어! 정말? 그래! 니가 미워!! 벌레 징그러!! 쿵-!! 빠직- 미안 준비 안 된 듯 ㅋ",
    "transcript": {"ko":"미움 받을 용기 \"자네가 불행한 것은 과거의 환경 탓이 아니네. 그렇다고 능력이 부족해서도 아니고, 자네에게는 그저 '용기'가 부족한 것뿐이야.\" 미움 받 \"아무리 어려워 보이는 관계일지라도 마주하는 것을 회피하고 뒤로 미뤄서는 안 돼. 가장 해서는 안 되는 것이 이 상황, '이대로'에 멈춰 서 있는 것이라네.\" 미움 받 미움 받을 용기... 그래, 난 두렵지 않아 난 미움 받을 준비가 됐어! 정말? 그래! 니가 미워!! 벌레 징그러!! 쿵-!! 빠직- 미안 준비 안 된 듯 ㅋ","en":"The Courage to Be Disliked “You’re unhappy neither because of your past circumstances nor because you lack ability. All you lack is courage.” The Courage “However difficult a relationship may seem, you mustn’t dodge it or put off facing it. The worst thing you can do is stand still, leaving things just as they are.” The Courage The courage to be disliked... Yeah, I’m not scared. I’m ready to be disliked! Really? Yeah! I hate you!! Ew, a bug!! THUD!! CRACK– Sorry. Guess I wasn’t ready lol","ja":"嫌われる勇気 「君が不幸なのは過去の環境のせいではない。能力が足りないからでもない。君にはただ『勇気』が足りないだけだ」 嫌われる 「どんなに難しそうな関係でも、向き合うことを避けたり、先延ばしにしてはいけない。一番いけないのは、この状況に『このまま』立ち止まっていることだよ」 嫌われる 嫌われる勇気…そうだ、怖くなんかない。 嫌われる覚悟はできたぞ！ 本当？ ああ！ 大嫌い!! 虫キモッ!! ドンッ!! バキッ ごめん やっぱまだ無理っぽいｗ","zh-Hans":"被讨厌的勇气 “你之所以不幸，并非因为过去的环境，也并非因为你能力不足。你缺少的，仅仅是‘勇气’罢了。” 被讨厌 “无论一段关系看起来多么棘手，都不能逃避，一拖再拖，不肯面对。最不应该做的，就是停在原地，让现状‘照旧’。” 被讨厌 被讨厌的勇气……没错，我不怕。 我准备好被讨厌了！ 真的？ 对！ 我讨厌你！！ 虫子好恶心！！ 砰——！！ 喀嚓— 抱歉，好像还没准备好哈哈","zh-Hant":"被討厭的勇氣 「你之所以不幸，並非因為過去的環境，也並非因為你能力不足。你缺少的，僅僅是『勇氣』罷了。」 被討厭 「無論一段關係看起來多麼棘手，都不能逃避，一拖再拖，不肯面對。最不該做的，就是停在原地，讓現狀『照舊』。」 被討厭 被討厭的勇氣……沒錯，我不怕。 我準備好被討厭了！ 真的？ 對！ 我討厭你！！ 蟲子好噁心！！ 砰——！！ 喀嚓— 抱歉，好像還沒準備好哈哈"},
    "mask": "masks/0112.png",
    "lines": [
      {"x":17,"y":118,"width":752,"size":42,"en":"The Courage to Be Disliked","ja":"嫌われる勇気","zh-Hans":"被讨厌的勇气","zh-Hant":"被討厭的勇氣"},
      {"x":23,"y":155,"width":412,"size":23,"en":"“You’re unhappy neither because of your\npast circumstances nor because you lack\nability. All you lack is courage.”","ja":"「君が不幸なのは過去の環境のせいでは\nない。能力が足りないからでもない。\n君にはただ『勇気』が足りないだけだ」","zh-Hans":"“你之所以不幸，并非因为过去的环境，\n也并非因为你能力不足。你缺少的，\n仅仅是‘勇气’罢了。”","zh-Hant":"「你之所以不幸，並非因為過去的環境，\n也並非因為你能力不足。你缺少的，\n僅僅是『勇氣』罷了。」"},
      {"x":241,"y":420,"width":65,"size":15,"angle":-30,"en":"The Courage","ja":"嫌われる","zh-Hans":"被讨厌","zh-Hant":"被討厭"},
      {"x":464,"y":155,"width":414,"size":23,"en":"“However difficult a relationship may seem,\nyou mustn’t dodge it or put off facing it.\nThe worst thing you can do is stand still,\nleaving things just as they are.”","ja":"「どんなに難しそうな関係でも、向き合う\nことを避けたり、先延ばしにしてはいけない。\n一番いけないのは、この状況に『このまま』\n立ち止まっていることだよ」","zh-Hans":"“无论一段关系看起来多么棘手，都不能\n逃避，一拖再拖，不肯面对。最不应该做的，\n就是停在原地，让现状‘照旧’。”","zh-Hant":"「無論一段關係看起來多麼棘手，都不能\n逃避，一拖再拖，不肯面對。最不該做的，\n就是停在原地，讓現狀『照舊』。」"},
      {"x":686,"y":420,"width":65,"size":15,"angle":-30,"en":"The Courage","ja":"嫌われる","zh-Hans":"被讨厌","zh-Hant":"被討厭"},
      {"x":23,"y":469,"width":409,"size":24,"en":"The courage to be disliked...\nYeah, I’m not scared.","ja":"嫌われる勇気…\nそうだ、怖くなんかない。","zh-Hans":"被讨厌的勇气……\n没错，我不怕。","zh-Hant":"被討厭的勇氣……\n沒錯，我不怕。"},
      {"x":23,"y":534,"width":406,"size":30,"en":"I’m ready to be disliked!","ja":"嫌われる覚悟はできたぞ！","zh-Hans":"我准备好被讨厌了！","zh-Hant":"我準備好被討厭了！"},
      {"x":465,"y":481,"width":113,"size":36,"en":"Really?","ja":"本当？","zh-Hans":"真的？","zh-Hant":"真的？"},
      {"x":877,"y":481,"width":144,"size":36,"align":"end","en":"Yeah!","ja":"ああ！","zh-Hans":"对！","zh-Hant":"對！"},
      {"x":24,"y":801,"width":257,"size":47,"weight":700,"en":"I hate you!!","ja":"大嫌い!!","zh-Hans":"我讨厌你！！","zh-Hant":"我討厭你！！"},
      {"x":438,"y":776,"width":152,"size":22,"align":"end","en":"Ew, a bug!!","ja":"虫キモッ!!","zh-Hans":"虫子好恶心！！","zh-Hant":"蟲子好噁心！！"},
      {"x":428,"y":879,"width":158,"size":59,"weight":700,"align":"end","en":"THUD!!","ja":"ドンッ!!","zh-Hans":"砰——！！","zh-Hant":"砰——！！"},
      {"x":295,"y":1011,"width":136,"size":38,"angle":-11,"weight":700,"en":"CRACK–","ja":"バキッ","zh-Hans":"喀嚓—","zh-Hant":"喀嚓—"},
      {"x":465,"y":789,"width":411,"size":31,"en":"Sorry. Guess I wasn’t ready lol","ja":"ごめん やっぱまだ無理っぽいｗ","zh-Hans":"抱歉，好像还没准备好哈哈","zh-Hant":"抱歉，好像還沒準備好哈哈"}
    ]
  },
  "1105": {
    "height": 900,
    "original": "어떤 사람들은 신의 존재에 대한 믿음이 없으면 버티기 힘들어 종교라는 지팡이에 의지해 살아가듯 너도 자존감이라는 지팡이가 없으면 안 되는데 나는 그것도 모르고 계속 그걸 부셔트리고 있었던 거 같아 너한텐 니가 특별하단 믿음이 중요한 건데 내가 아직 어려서 현실을 깨닫게 해줘야 한다고 착각했었어 정말 미안 지금까지 했던 말들 다 거짓말이야 사실 넌 정말 우주 최고의 재능이 있고 세상에서 제일 특별하며 모든 생명체가 너와 친구가 되고 싶어하고 지구 최고 매력의 소유자이며 정말 반짝반짝 빛나는..",
    "transcript": {"ko":"어떤 사람들은 신의 존재에 대한 믿음이 없으면 버티기 힘들어 종교라는 지팡이에 의지해 살아가듯 너도 자존감이라는 지팡이가 없으면 안 되는데 나는 그것도 모르고 계속 그걸 부셔트리고 있었던 거 같아 너한텐 니가 특별하단 믿음이 중요한 건데 내가 아직 어려서 현실을 깨닫게 해줘야 한다고 착각했었어 정말 미안 지금까지 했던 말들 다 거짓말이야 사실 넌 정말 우주 최고의 재능이 있고 세상에서 제일 특별하며 모든 생명체가 너와 친구가 되고 싶어하고 지구 최고 매력의 소유자이며 정말 반짝반짝 빛나는..","en":"Some people can hardly get by without believing in God, so they lean on the crutch of religion. You need a crutch too. Yours is self-esteem. And I guess I kept breaking it without even realizing you needed it. You need to believe you’re special. I was too young to understand that. I thought I had to give you a reality check. I’m so sorry. Everything I’ve told you was a lie. The truth is, you’re the greatest talent in the universe, the most special person in the world, every living thing wants to be your friend, you’re the most charming person on Earth and you shine so very, very bright..","ja":"神の存在を信じないとやっていけなくて、宗教という杖にすがって生きる人がいるように、 君にも自尊心という杖が欠かせないのに、僕はそれも知らずに、何度もへし折ってたみたいだね。 君には自分が特別だって信じることが大切なのに、僕はまだ子供で、現実を教えてあげなきゃって勘違いしてた。本当にごめん。今まで言ったことは全部嘘だよ。 本当は君には宇宙一の才能があって、世界で一番特別で、あらゆる生き物が君と友達になりたがってて、地球一の魅力の持ち主で、本当にキラキラ輝いてて..","zh-Hans":"有些人要是不相信神的存在，就很难撑下去，得靠宗教这根拐杖过活。 你也一样，离不开自尊心这根拐杖。我连这都不知道，好像还一次次把它折断了。 对你来说，相信自己很特别是很重要的。我那时还小，误以为非得让你认清现实才行。真的对不起，之前跟你说的全是谎话。 其实你真的有全宇宙第一的才华，是世上最特别的人，所有生物都想跟你交朋友，你的魅力地球第一，你真的闪闪发光..","zh-Hant":"有些人要是不相信神的存在，就很難撐下去，得靠宗教這根拐杖過活。 你也一樣，離不開自尊心這根拐杖。我連這都不知道，好像還一次次把它折斷了。 對你來說，相信自己很特別是很重要的。我那時還小，誤以為非得讓你認清現實才行。真的對不起，之前跟你說的全是謊話。 其實你真的有全宇宙第一的才華，是世上最特別的人，所有生物都想跟你交朋友，你的魅力地球第一，你真的閃閃發光.."},
    "mask": "masks/1105.png",
    "lines": [
      {"x":26,"y":158,"width":412,"size":23,"en":"Some people can hardly get by without\nbelieving in God, so they lean on the\ncrutch of religion.","ja":"神の存在を信じないとやっていけなくて、\n宗教という杖にすがって生きる人が\nいるように、","zh-Hans":"有些人要是不相信神的存在，就很难\n撑下去，得靠宗教这根拐杖过活。","zh-Hant":"有些人要是不相信神的存在，就很難\n撐下去，得靠宗教這根拐杖過活。"},
      {"x":465,"y":158,"width":410,"size":23,"en":"You need a crutch too. Yours is self-esteem.\nAnd I guess I kept breaking it without\neven realizing you needed it.","ja":"君にも自尊心という杖が欠かせないのに、\n僕はそれも知らずに、何度もへし折って\nたみたいだね。","zh-Hans":"你也一样，离不开自尊心这根拐杖。\n我连这都不知道，好像还一次次\n把它折断了。","zh-Hant":"你也一樣，離不開自尊心這根拐杖。\n我連這都不知道，好像還一次次\n把它折斷了。"},
      {"x":26,"y":469,"width":412,"size":22,"en":"You need to believe you’re special. I was\ntoo young to understand that. I thought\nI had to give you a reality check. I’m so\nsorry. Everything I’ve told you was a lie.","ja":"君には自分が特別だって信じることが\n大切なのに、僕はまだ子供で、現実を\n教えてあげなきゃって勘違いしてた。\n本当にごめん。今まで言ったことは全部嘘だよ。","zh-Hans":"对你来说，相信自己很特别是很重要的。\n我那时还小，误以为非得让你认清现实\n才行。真的对不起，之前跟你说的\n全是谎话。","zh-Hant":"對你來說，相信自己很特別是很重要的。\n我那時還小，誤以為非得讓你認清現實\n才行。真的對不起，之前跟你說的\n全是謊話。"},
      {"x":465,"y":466,"width":411,"size":21,"en":"The truth is, you’re the greatest talent in the\nuniverse, the most special person in the world,\nevery living thing wants to be your friend,\nyou’re the most charming person on Earth\nand you shine so very, very bright..","ja":"本当は君には宇宙一の才能があって、\n世界で一番特別で、あらゆる生き物が\n君と友達になりたがってて、地球一の\n魅力の持ち主で、本当にキラキラ輝いてて..","zh-Hans":"其实你真的有全宇宙第一的才华，\n是世上最特别的人，所有生物都想\n跟你交朋友，你的魅力地球第一，\n你真的闪闪发光..","zh-Hant":"其實你真的有全宇宙第一的才華，\n是世上最特別的人，所有生物都想\n跟你交朋友，你的魅力地球第一，\n你真的閃閃發光.."}
    ]
  },
  "1171": {
    "height": 900,
    "original": "사랑의 재분배를 위한 애정 기부 사랑의 열매 오늘 하루 어땠니? 뭘 어때 씨발아. 놀리냐? ※애정 기부란, 금전 기부와 마찬가지로 일방적으로 주는 행위입니다※ 사랑은 불공평하게 분배되어있습니다 누군가는 더 열심히 노력해야 하죠 지금 너 사랑 받고 자랐다고 나 기만하는 거지 좆팔롬아 애정과 관심도 나가서 벌어와야 한다는 것을 배우지 못한 사람들의 텅 빈 가슴 속에는 반사회적 성향이 들어찹니다 너 때문에 죽고 싶어졌으니까 니가 대신 죽어!!!",
    "transcript": {"ko":"사랑의 재분배를 위한 애정 기부 사랑의 열매 오늘 하루 어땠니? 뭘 어때 씨발아. 놀리냐? ※애정 기부란, 금전 기부와 마찬가지로 일방적으로 주는 행위입니다※ 사랑은 불공평하게 분배되어있습니다 누군가는 더 열심히 노력해야 하죠 지금 너 사랑 받고 자랐다고 나 기만하는 거지 좆팔롬아 애정과 관심도 나가서 벌어와야 한다는 것을 배우지 못한 사람들의 텅 빈 가슴 속에는 반사회적 성향이 들어찹니다 너 때문에 죽고 싶어졌으니까 니가 대신 죽어!!!","en":"Donate Affection to Redistribute Love Fruit of Love How was your day? How the fuck do you think? Mocking me? ※ Like donating money, donating affection is a strictly one-way transaction. ※ Love is unevenly distributed. Some of us have to work harder. Rubbing it in that you grew up loved, you fucking prick? Some people never learned that love and attention, too, have to be earned out in the world. Antisocial tendencies fill the void in their hearts. You made me want to die, so you die instead!!!","ja":"愛の再分配のための愛情募金 愛の実 今日はどうだった？ クソが、どうもこうもねえよ。バカにしてんの？ ※愛情募金は金銭の寄付と同様、一方的に与える行為です※ 愛の分配は不公平です。人一倍努力が必要な人もいます。 愛されて育ったって当てつけかよ、このクソ野郎 愛情も関心も自分で外に出て稼いでくるものだと教わらなかった人の空っぽの胸は、反社会的な傾向でいっぱいになります。 お前のせいで死にたくなったから代わりに死ね!!!","zh-Hans":"为重新分配爱而捐献关爱 爱之果 今天过得怎么样？ 能他妈怎么样？你耍我呢？ ※捐献关爱和捐钱一样，是单方面给予的行为。※ 爱的分配并不公平。有些人得加倍努力。 你个狗日的，显摆自己从小有人疼，故意气我是吧？ 有些人从没学过，关爱和关注也得自己出门去挣。反社会倾向就这样填满了他们空荡荡的内心。 你害得我想死，那你就替我去死吧！！！","zh-Hant":"為了重新分配愛而捐出關愛 愛之果 今天過得怎麼樣？ 還能他媽怎樣？你在耍我嗎？ ※捐出關愛和捐錢一樣，是單方面給予的行為。※ 愛的分配並不公平。有些人得加倍努力。 你個王八蛋，炫耀自己從小有人疼，故意氣我是吧？ 有些人從沒學過，關愛和關注也得自己出門去賺。反社會傾向就這樣填滿了他們空蕩蕩的內心。 你害得我想死，那你就替我去死吧！！！"},
    "mask": "masks/1171.png",
    "lines": [
      {"x":28,"y":183,"width":394,"size":27,"en":"Donate Affection to Redistribute Love","ja":"愛の再分配のための愛情募金","zh-Hans":"为重新分配爱而捐献关爱","zh-Hant":"為了重新分配愛而捐出關愛"},
      {"x":207,"y":405,"width":123,"size":18,"align":"middle","weight":700,"en":"Fruit of Love","ja":"愛の実","zh-Hans":"爱之果","zh-Hant":"愛之果"},
      {"x":522,"y":179,"width":109,"size":23,"align":"middle","en":"How was\nyour day?","ja":"今日は\nどうだった？","zh-Hans":"今天过得\n怎么样？","zh-Hant":"今天過得\n怎麼樣？"},
      {"x":804,"y":173,"width":135,"size":18,"align":"middle","en":"How the fuck\ndo you think?\nMocking me?","ja":"クソが、どうも\nこうもねえよ。\nバカにしてんの？","zh-Hans":"能他妈怎么样？\n你耍我呢？","zh-Hant":"還能他媽怎樣？\n你在耍我嗎？"},
      {"x":467,"y":406,"width":406,"size":24,"en":"※ Like donating money, donating affection\nis a strictly one-way transaction. ※","ja":"※愛情募金は金銭の寄付と同様、\n一方的に与える行為です※","zh-Hans":"※捐献关爱和捐钱一样，\n是单方面给予的行为。※","zh-Hant":"※捐出關愛和捐錢一樣，\n是單方面給予的行為。※"},
      {"x":29,"y":490,"width":406,"size":25,"en":"Love is unevenly distributed.\nSome of us have to work harder.","ja":"愛の分配は不公平です。\n人一倍努力が必要な人もいます。","zh-Hans":"爱的分配并不公平。\n有些人得加倍努力。","zh-Hant":"愛的分配並不公平。\n有些人得加倍努力。"},
      {"x":235,"y":683,"width":196,"size":23,"en":"Rubbing it in that\nyou grew up loved,\nyou fucking prick?","ja":"愛されて育ったって\n当てつけかよ、\nこのクソ野郎","zh-Hans":"你个狗日的，显摆\n自己从小有人疼，\n故意气我是吧？","zh-Hant":"你個王八蛋，炫耀\n自己從小有人疼，\n故意氣我是吧？"},
      {"x":467,"y":488,"width":405,"size":23,"en":"Some people never learned that love and\nattention, too, have to be earned out in the\nworld. Antisocial tendencies fill the void\nin their hearts.","ja":"愛情も関心も自分で外に出て稼いでくる\nものだと教わらなかった人の空っぽの胸は、\n反社会的な傾向でいっぱいになります。","zh-Hans":"有些人从没学过，关爱和关注也得\n自己出门去挣。反社会倾向就这样\n填满了他们空荡荡的内心。","zh-Hant":"有些人從沒學過，關愛和關注也得\n自己出門去賺。反社會傾向就這樣\n填滿了他們空蕩蕩的內心。"},
      {"x":692,"y":630,"width":168,"size":24,"en":"You made me\nwant to die, so\nyou die instead!!!","ja":"お前のせいで\n死にたくなったから\n代わりに死ね!!!","zh-Hans":"你害得我想死，\n那你就替我\n去死吧！！！","zh-Hant":"你害得我想死，\n那你就替我\n去死吧！！！"}
    ]
  },
  "1103": {
    "height": 900,
    "original": "가끔 만화에 악보처럼 템포를 적어두고 싶다 자기가 어떤 식으로 이해했는지 댓글에 안 남겼으면 좋겠다 자주 차단하고 싶은 충동을 억누른다 ○=6 만화로 돈을 벌겠다는 생각을 안 하고 싶다 난 그냥 만화 그려서 인터넷에 올리는 사람이고 아무한테도 말 안 하고 싶은 비밀스러운 취미로 남기고 싶다 만화로 뭘 하겠다는 생각 아니 그냥 내가 뭘 하겠다는 생각을 안 하고 싶다 만화를 그리고 싶었던 적은 없다 내가 지금 물류센터를 다니고 싶어서 다니는 게 아닌 것처럼 때려치고 싶을 때가 많지만",
    "transcript": {"ko":"가끔 만화에 악보처럼 템포를 적어두고 싶다 자기가 어떤 식으로 이해했는지 댓글에 안 남겼으면 좋겠다 자주 차단하고 싶은 충동을 억누른다 ○=6 만화로 돈을 벌겠다는 생각을 안 하고 싶다 난 그냥 만화 그려서 인터넷에 올리는 사람이고 아무한테도 말 안 하고 싶은 비밀스러운 취미로 남기고 싶다 만화로 뭘 하겠다는 생각 아니 그냥 내가 뭘 하겠다는 생각을 안 하고 싶다 만화를 그리고 싶었던 적은 없다 내가 지금 물류센터를 다니고 싶어서 다니는 게 아닌 것처럼 때려치고 싶을 때가 많지만","en":"Sometimes I want to mark the tempo on my comics, like sheet music. I wish people wouldn’t tell me in the comments how they read them. I often fight the urge to block them. ○=6 I wish I could stop thinking about making money off comics. I’m just someone who draws comics and puts them online. I want to keep it a secret hobby I never tell anyone about. I don’t want to think about doing something with comics. No, make that doing anything at all. I never wanted to draw comics. Just like I don’t work at a distribution center because I want to. There are plenty of times I want to quit, but","ja":"たまに漫画に楽譜みたいにテンポを書いておきたくなる。自分がどう解釈したかコメントに残さないでほしい。よくブロックしたい衝動を抑えてる。 ○=6 漫画で稼ごうなんて考えたくない。ただ漫画を描いてネットに上げてるだけの人間だし、誰にも言いたくない秘密の趣味のままにしておきたい。 漫画で何かしようなんて、いや、そもそも自分が何かしようなんて考えたくない。 漫画を描きたいと思ったことはない。今も物流センターに通いたくて通ってるわけじゃないのと同じで。辞めたくなることはよくあるけど","zh-Hans":"有时想像在乐谱上那样给漫画标上速度。希望大家别在评论里写自己是怎么理解的。我经常得忍住拉黑他们的冲动。 ○=6 我不想再琢磨靠漫画赚钱的事了。我只是个画了漫画就往网上发的人，想让这件事一直是个谁也不想告诉的秘密爱好。 我不想再想着用漫画做点什么。不，我压根不想再想着要做点什么。 我从没想过要画漫画。就像我现在去物流中心上班也不是因为自己想去。虽然我经常想撂挑子不干了，可是","zh-Hant":"有時想像在樂譜上那樣替漫畫標上速度。希望大家別在留言裡寫自己是怎麼理解的。我常常得忍住封鎖他們的衝動。 ○=6 我不想再盤算著靠漫畫賺錢了。我只是個畫了漫畫就往網路上貼的人，想讓這件事一直是個誰也不想告訴的祕密嗜好。 我不想再想著用漫畫做點什麼。不，我根本不想再想著要做點什麼。 我從沒想過要畫漫畫。就像我現在去物流中心上班也不是因為自己想去。雖然我常常想甩手不幹了，可是"},
    "mask": "masks/1103.png",
    "lines": [
      {"x":28,"y":177,"width":409,"size":21,"en":"Sometimes I want to mark the tempo on my\ncomics, like sheet music. I wish people wouldn’t\ntell me in the comments how they read them.\nI often fight the urge to block them.","ja":"たまに漫画に楽譜みたいにテンポを\n書いておきたくなる。自分がどう解釈したか\nコメントに残さないでほしい。\nよくブロックしたい衝動を抑えてる。","zh-Hans":"有时想像在乐谱上那样给漫画标上速度。\n希望大家别在评论里写自己是怎么理解的。\n我经常得忍住拉黑他们的冲动。","zh-Hant":"有時想像在樂譜上那樣替漫畫標上速度。\n希望大家別在留言裡寫自己是怎麼理解的。\n我常常得忍住封鎖他們的衝動。"},
      {"x":465,"y":178,"width":410,"size":22,"en":"I wish I could stop thinking about making\nmoney off comics. I’m just someone who draws\ncomics and puts them online. I want to keep it\na secret hobby I never tell anyone about.","ja":"漫画で稼ごうなんて考えたくない。\nただ漫画を描いてネットに上げてるだけの\n人間だし、誰にも言いたくない秘密の趣味の\nままにしておきたい。","zh-Hans":"我不想再琢磨靠漫画赚钱的事了。\n我只是个画了漫画就往网上发的人，\n想让这件事一直是个谁也不想告诉的\n秘密爱好。","zh-Hant":"我不想再盤算著靠漫畫賺錢了。\n我只是個畫了漫畫就往網路上貼的人，\n想讓這件事一直是個誰也不想告訴的\n祕密嗜好。"},
      {"x":28,"y":489,"width":405,"size":23,"en":"I don’t want to think about doing something\nwith comics. No, make that doing anything at all.","ja":"漫画で何かしようなんて、いや、そもそも\n自分が何かしようなんて考えたくない。","zh-Hans":"我不想再想着用漫画做点什么。\n不，我压根不想再想着要做点什么。","zh-Hant":"我不想再想著用漫畫做點什麼。\n不，我根本不想再想著要做點什麼。"},
      {"x":465,"y":489,"width":409,"size":23,"en":"I never wanted to draw comics. Just like I\ndon’t work at a distribution center because\nI want to. There are plenty of times I want\nto quit, but","ja":"漫画を描きたいと思ったことはない。今も\n物流センターに通いたくて通ってるわけじゃ\nないのと同じで。辞めたくなることは\nよくあるけど","zh-Hans":"我从没想过要画漫画。就像我现在去\n物流中心上班也不是因为自己想去。\n虽然我经常想撂挑子不干了，\n可是","zh-Hant":"我從沒想過要畫漫畫。就像我現在去\n物流中心上班也不是因為自己想去。\n雖然我常常想甩手不幹了，\n可是"}
    ]
  },
  "1168": {
    "height": 900,
    "original": "잠깐!!!!!!! 건강한 관계를 유지하기 위한 당신의 노력. 그것은 사회체제가 스스로의 안정을 위해 개인들에게 대가 없이 떠넘긴, 역사적으로 가장 오래된 *그림자 노동이라는 사실 알고 계셨나요? *보수 없이 행하는 비생산 노동 사회체제 좆팔롬아 유지되고 싶으면 니가 알아서 건강한 인간관계 만들어라 넵 알겠습니다 ※그리고 또한 자살하지 말라고 하기, 자살하지 않기 등의 노동도 사회체제로부터 전가 받은 대표적인 그림자노동입니다.※ 새끼야 새끼야 퍽! 퍽!",
    "transcript": {"ko":"잠깐!!!!!!! 건강한 관계를 유지하기 위한 당신의 노력. 그것은 사회체제가 스스로의 안정을 위해 개인들에게 대가 없이 떠넘긴, 역사적으로 가장 오래된 *그림자 노동이라는 사실 알고 계셨나요? *보수 없이 행하는 비생산 노동 사회체제 좆팔롬아 유지되고 싶으면 니가 알아서 건강한 인간관계 만들어라 넵 알겠습니다 ※그리고 또한 자살하지 말라고 하기, 자살하지 않기 등의 노동도 사회체제로부터 전가 받은 대표적인 그림자노동입니다.※ 새끼야 새끼야 퍽! 퍽!","en":"WAIT!!!!!!! All that effort you put into keeping your relationships healthy. *Unpaid, nonproductive labor Hey, social system, you fuck! Want to last? Build your own damn healthy relationships. Did you know it’s the oldest form of *shadow labor in history? The social system dumped it on individuals for the sake of its own stability, without paying them a cent. Yes, sir! Got it. ※ Telling people not to kill themselves and not killing yourself are also prime examples of shadow labor the social system has passed on to us. ※ You fucker! You fucker! WHAM! WHAM!","ja":"待って!!!!!!! 健全な関係を保つ ためにあなたが費やす努力。 *無報酬で行う非生産的な労働 社会システムのクソ野郎、存続したきゃ健全な人間関係くらいてめえで勝手に築けよ。 それが社会システムが自らの安定のために個人にタダで押しつけた、史上最古の*シャドウワークだということをご存じでしたか？ はいっ、了解です ※自殺するなと言うこと、自殺しないことなども社会システムから押しつけられた代表的なシャドウワークです。※ この野郎 この野郎 ドカッ！ ドカッ！","zh-Hans":"等等!!!!!!! 为了维持健康的关系， 你所付出的努力。 *没有报酬的非生产性劳动 社会体制，你个狗日的，想维持下去就自己去建立健康的人际关系！ 你知道吗？这就是有史以来最古老的*影子劳动，是社会体制为了自身的稳定无偿转嫁给个人的。 好的，明白了 ※劝人别自杀、自己不自杀等劳动，也是社会体制转嫁给我们的典型影子劳动。※ 混蛋 混蛋 砰！ 砰！","zh-Hant":"等等!!!!!!! 為了維持健康的關係， 你所付出的努力。 *沒有報酬的非生產性勞動 社會體制，你個王八蛋，想維持下去就自己去建立健康的人際關係！ 你知道嗎？這就是有史以來最古老的*影子勞動，是社會體制為了自身的穩定無償轉嫁給個人的。 好的，明白了 ※勸人別自殺、自己不自殺等勞動，也是社會體制轉嫁給我們的典型影子勞動。※ 混蛋 混蛋 砰！ 砰！"},
    "mask": "masks/1168.png",
    "lines": [
      {"x":25,"y":191,"width":176,"size":41,"weight":700,"en":"WAIT!!!!!!!","ja":"待って!!!!!!!","zh-Hans":"等等!!!!!!!","zh-Hant":"等等!!!!!!!"},
      {"x":221,"y":192,"width":213,"size":23,"en":"All that effort you put","ja":"健全な関係を保つ","zh-Hans":"为了维持健康的关系，","zh-Hant":"為了維持健康的關係，"},
      {"x":26,"y":225,"width":364,"size":24,"en":"into keeping your relationships healthy.","ja":"ためにあなたが費やす努力。","zh-Hans":"你所付出的努力。","zh-Hant":"你所付出的努力。"},
      {"x":881,"y":141,"width":405,"size":21,"align":"end","en":"*Unpaid, nonproductive labor","ja":"*無報酬で行う非生産的な労働","zh-Hans":"*没有报酬的非生产性劳动","zh-Hant":"*沒有報酬的非生產性勞動"},
      {"x":466,"y":177,"width":411,"size":23,"en":"Did you know it’s the oldest form of *shadow\nlabor in history? The social system dumped it\non individuals for the sake of its own stability,\nwithout paying them a cent.","ja":"それが社会システムが自らの安定のために\n個人にタダで押しつけた、史上最古の\n*シャドウワークだということを\nご存じでしたか？","zh-Hans":"你知道吗？这就是有史以来最古老的\n*影子劳动，是社会体制为了自身的稳定\n无偿转嫁给个人的。","zh-Hant":"你知道嗎？這就是有史以來最古老的\n*影子勞動，是社會體制為了自身的穩定\n無償轉嫁給個人的。"},
      {"x":26,"y":489,"width":223,"size":23,"en":"Hey, social system,\nyou fuck! Want to last?\nBuild your own damn\nhealthy relationships.","ja":"社会システムのクソ野郎、\n存続したきゃ健全な\n人間関係くらいてめえで\n勝手に築けよ。","zh-Hans":"社会体制，你个狗日的，\n想维持下去就自己去\n建立健康的人际关系！","zh-Hant":"社會體制，你個王八蛋，\n想維持下去就自己去\n建立健康的人際關係！"},
      {"x":396,"y":489,"width":84,"size":23,"align":"middle","en":"Yes, sir!\nGot it.","ja":"はいっ、\n了解です","zh-Hans":"好的，\n明白了","zh-Hant":"好的，\n明白了"},
      {"x":465,"y":487,"width":410,"size":22,"en":"※ Telling people not to kill themselves and\nnot killing yourself are also prime examples\nof shadow labor the social system has\npassed on to us. ※","ja":"※自殺するなと言うこと、自殺しないことなども\n社会システムから押しつけられた代表的な\nシャドウワークです。※","zh-Hans":"※劝人别自杀、自己不自杀等劳动，\n也是社会体制转嫁给我们的典型\n影子劳动。※","zh-Hant":"※勸人別自殺、自己不自殺等勞動，\n也是社會體制轉嫁給我們的典型\n影子勞動。※"},
      {"x":595,"y":647,"width":113,"size":22,"align":"end","en":"You fucker!","ja":"この野郎","zh-Hans":"混蛋","zh-Hant":"混蛋"},
      {"x":607,"y":704,"width":113,"size":22,"align":"end","en":"You fucker!","ja":"この野郎","zh-Hans":"混蛋","zh-Hant":"混蛋"},
      {"x":743,"y":675,"width":78,"size":20,"angle":-12,"weight":700,"en":"WHAM!","ja":"ドカッ！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":772,"y":726,"width":78,"size":20,"angle":-12,"weight":700,"en":"WHAM!","ja":"ドカッ！","zh-Hans":"砰！","zh-Hant":"砰！"}
    ]
  },
  "1292": {
    "height": 900,
    "original": "하나님은 선하신 분이라면서 왜 전쟁과 기근과 역병을 일으키시는 거죠? 그러면 안 되잖아요 하나님도 하나님이 처음입니다. 처음 피조물이라는 존재와 관계를 맺어가는 초보자들입니다. 그러니 실수가 당연하고, 어설픈 것이 당연하고, 시행착오를 겪는 것이 당연합니다. 부족한 것이 아니라 서툰 것입니다. ㅋㅋㅋ ㅋㅋㅋ ㅋㅋㅋ 피조물들아! 하나님도 너희처럼 모든 것이 처음이란다. 그래서 잘못할 수도 있고 모르는 것도 있어. 하나님이 버벅버벅 헤매고 있으면 너희들이 하나님을 먼저 도와주면 어떨까? 잘 부탁한다 하나님도 하나님이 처음이라 미안해",
    "transcript": {"ko":"하나님은 선하신 분이라면서 왜 전쟁과 기근과 역병을 일으키시는 거죠? 그러면 안 되잖아요 하나님도 하나님이 처음입니다. 처음 피조물이라는 존재와 관계를 맺어가는 초보자들입니다. 그러니 실수가 당연하고, 어설픈 것이 당연하고, 시행착오를 겪는 것이 당연합니다. 부족한 것이 아니라 서툰 것입니다. ㅋㅋㅋ ㅋㅋㅋ ㅋㅋㅋ 피조물들아! 하나님도 너희처럼 모든 것이 처음이란다. 그래서 잘못할 수도 있고 모르는 것도 있어. 하나님이 버벅버벅 헤매고 있으면 너희들이 하나님을 먼저 도와주면 어떨까? 잘 부탁한다 하나님도 하나님이 처음이라 미안해","en":"If God is good, why does he bring on wars, famine and plagues? That’s just wrong. It’s God’s first time being God, too. Anyone building a relationship with their creations for the first time is a beginner. Of course beginners make mistakes. Of course they fumble. Of course there’s trial and error. They’re not inadequate. They just haven’t got the hang of it yet. heh heh heh My creations! Just like you, I’m doing all this for the first time. So I might get things wrong. There are things I don’t know, too. When you see me fumbling around, how about lending me a hand before I have to ask? I’m counting on you. I’m sorry. It’s my first time being God, too.","ja":"神様は善い方なのに、どうして戦争や飢饉や疫病を起こすんですか？ そんなの ダメでしょ。 神様だって神様は初めてです。被造物という存在と初めて関係を築いていく初心者たちです。だから間違えて当然、ぎこちなくて当然、試行錯誤して当然です。何かが足りないのではありません。まだ慣れていないだけです。 フフフフフフフフフ 被造物たちよ！神様も君たちと同じで、何もかも初めてなんだ。だから間違うことも知らないこともある。神様がまごまごして迷ってたら、君たちの方から手を貸してくれないかな？ よろしく頼むよ。 神様も 神様は 初めてで ごめんね","zh-Hans":"都说上帝是善良的，那祂为什么要引发战争、饥荒和瘟疫呢？ 这样做 不对吧。 上帝也是第一次当上帝。第一次跟所谓的受造物建立关系，都是新手。所以犯错是当然的，笨手笨脚是当然的，反复试错也是当然的。不是能力不足，只是还不熟练。 嘻嘻嘻嘻嘻嘻嘻嘻嘻 受造物们啊！和你们一样，上帝也是什么都头一回。所以我也会犯错，也有不懂的事。要是上帝手忙脚乱，不知所措，你们能不能主动帮帮我呀？拜托你们了。 对不起， 上帝也是 第一次 当上帝。","zh-Hant":"都說上帝是善良的，那祂為什麼要引發戰爭、饑荒和瘟疫呢？ 這樣做 不對吧。 上帝也是第一次當上帝。第一次跟所謂的受造物建立關係，都是新手。所以犯錯是當然的，笨手笨腳是當然的，反覆嘗試犯錯也是當然的。不是能力不足，只是還不熟練。 嘻嘻嘻嘻嘻嘻嘻嘻嘻 受造物們啊！和你們一樣，上帝也是什麼都頭一遭。所以我也會犯錯，也有不懂的事。要是上帝手忙腳亂，不知所措，你們能不能主動幫幫我呀？拜託你們了。 對不起， 上帝也是 第一次 當上帝。"},
    "mask": "masks/1292.png",
    "lines": [
      {"x":36,"y":187,"width":400,"size":24,"en":"If God is good, why does he bring on wars,\nfamine and plagues?","ja":"神様は善い方なのに、どうして戦争や\n飢饉や疫病を起こすんですか？","zh-Hans":"都说上帝是善良的，那祂为什么要\n引发战争、饥荒和瘟疫呢？","zh-Hant":"都說上帝是善良的，那祂為什麼要\n引發戰爭、饑荒和瘟疫呢？"},
      {"x":36,"y":252,"width":119,"size":23,"en":"That’s just","ja":"そんなの","zh-Hans":"这样做","zh-Hant":"這樣做"},
      {"x":217,"y":252,"width":147,"size":23,"en":"wrong.","ja":"ダメでしょ。","zh-Hans":"不对吧。","zh-Hant":"不對吧。"},
      {"x":463,"y":185,"width":404,"size":22,"en":"It’s God’s first time being God, too.\nAnyone building a relationship with their\ncreations for the first time is a beginner.\nOf course beginners make mistakes. Of course\nthey fumble. Of course there’s trial and error.\nThey’re not inadequate. They just haven’t\ngot the hang of it yet.","ja":"神様だって神様は初めてです。被造物と\nいう存在と初めて関係を築いていく\n初心者たちです。だから間違えて当然、\nぎこちなくて当然、試行錯誤して当然です。\n何かが足りないのではありません。\nまだ慣れていないだけです。","zh-Hans":"上帝也是第一次当上帝。第一次跟\n所谓的受造物建立关系，都是新手。\n所以犯错是当然的，笨手笨脚是当然的，\n反复试错也是当然的。\n不是能力不足，只是还不熟练。","zh-Hant":"上帝也是第一次當上帝。第一次跟\n所謂的受造物建立關係，都是新手。\n所以犯錯是當然的，笨手笨腳是當然的，\n反覆嘗試犯錯也是當然的。\n不是能力不足，只是還不熟練。"},
      {"x":713,"y":383,"width":42,"size":12,"angle":-28,"en":"heh\nheh\nheh","ja":"フフフ\nフフフ\nフフフ","zh-Hans":"嘻嘻嘻\n嘻嘻嘻\n嘻嘻嘻","zh-Hant":"嘻嘻嘻\n嘻嘻嘻\n嘻嘻嘻"},
      {"x":36,"y":491,"width":400,"size":23,"en":"My creations! Just like you, I’m doing all this\nfor the first time. So I might get things wrong.\nThere are things I don’t know, too. When you\nsee me fumbling around, how about lending\nme a hand before I have to ask? I’m counting\non you.","ja":"被造物たちよ！神様も君たちと同じで、\n何もかも初めてなんだ。だから間違うことも\n知らないこともある。神様がまごまごして\n迷ってたら、君たちの方から手を貸して\nくれないかな？ よろしく頼むよ。","zh-Hans":"受造物们啊！和你们一样，上帝也是\n什么都头一回。所以我也会犯错，也有\n不懂的事。要是上帝手忙脚乱，不知所措，\n你们能不能主动帮帮我呀？\n拜托你们了。","zh-Hant":"受造物們啊！和你們一樣，上帝也是\n什麼都頭一遭。所以我也會犯錯，也有\n不懂的事。要是上帝手忙腳亂，不知所措，\n你們能不能主動幫幫我呀？\n拜託你們了。"},
      {"x":520,"y":497,"width":113,"size":26,"align":"middle","angle":-3,"en":"I’m sorry.","ja":"神様も","zh-Hans":"对不起，","zh-Hant":"對不起，"},
      {"x":525,"y":541,"width":99,"size":25,"align":"middle","angle":-3,"en":"It’s my first","ja":"神様は","zh-Hans":"上帝也是","zh-Hant":"上帝也是"},
      {"x":519,"y":586,"width":105,"size":25,"align":"middle","angle":-3,"en":"time being","ja":"初めてで","zh-Hans":"第一次","zh-Hant":"第一次"},
      {"x":528,"y":633,"width":85,"size":25,"align":"middle","angle":-3,"en":"God, too.","ja":"ごめんね","zh-Hans":"当上帝。","zh-Hant":"當上帝。"}
    ]
  },
  "0542": {
    "height": 900,
    "original": "관객 참여형 만화 (이 칼로 사람을 찔러죽이는 등장인물을 떠올리세요) (이 컷에서는 관객의 살인충동이 다 해소될 때까지 등장인물이 상대의 배 가슴 목 허벅지를 칼로 쑤십니다 관객이 만족할 때까지 상대는 죽지 않고 서있습니다) 당신은 사람을 죽이는 상상을 하는 싸이코패스 예비흉악범죄자입니다 거울 <작업의도 : 자본주의 시장 속 판단력을 잃어버린 ‘수동적 방관자’로부터 현실과 교감하고 적극적으로 행동하며, 공동 작업을 통해 잃어버린 사회적 유대를 회복하는 개인들을 만들어냄>",
    "transcript": {"ko":"관객 참여형 만화 (이 칼로 사람을 찔러죽이는 등장인물을 떠올리세요) (이 컷에서는 관객의 살인충동이 다 해소될 때까지 등장인물이 상대의 배 가슴 목 허벅지를 칼로 쑤십니다 관객이 만족할 때까지 상대는 죽지 않고 서있습니다) 당신은 사람을 죽이는 상상을 하는 싸이코패스 예비흉악범죄자입니다 거울 <작업의도 : 자본주의 시장 속 판단력을 잃어버린 ‘수동적 방관자’로부터 현실과 교감하고 적극적으로 행동하며, 공동 작업을 통해 잃어버린 사회적 유대를 회복하는 개인들을 만들어냄>","en":"An Interactive Comic (Picture a character stabbing someone to death with this knife.) (In this panel the character plunges the knife into the other person’s belly, chest, neck and thighs until your urge to kill is spent. Until you’re satisfied, the victim stays on their feet, alive.) You fantasize about killing people. You’re a psychopath. A violent criminal in the making. Mirror <Artist’s statement: To transform “passive bystanders” who have lost their judgment in the capitalist marketplace into individuals who engage with reality, take initiative and, through collaboration, restore the social bonds they have lost.>","ja":"観客参加型マンガ （このナイフで人を刺し殺す登場人物を思い浮かべてください） （このコマでは観客の殺人衝動がすっかり収まるまで、登場人物が相手の腹、胸、首、太ももにナイフを突き立てます。観客が満足するまで相手は死なずに立っています） あなたは人殺しを想像するサイコパス、凶悪犯罪者予備軍です 鏡 〈制作意図：資本主義市場で判断力を失った「受動的な傍観者」を、現実と響き合い、積極的に行動し、共同作業を通じて失われた社会的な絆を取り戻す個人へと変えること〉","zh-Hans":"观众参与式漫画 （请想象一个用这把刀把人刺死的漫画角色） （这一格里，角色会用刀猛捅对方的肚子、胸口、脖子和大腿，直到观众的杀人冲动彻底宣泄完为止。在观众满意之前，对方会一直站着，不会死） 你是个幻想杀人的心理变态，是个未来的凶犯 镜子 〈创作意图：让在资本主义市场中丧失判断力的“被动旁观者”成为与现实产生共鸣、积极行动，并通过共同创作重建失落的社会纽带的个体〉","zh-Hant":"觀眾參與式漫畫 （請想像一個用這把刀把人刺死的漫畫角色） （這一格裡，角色會用刀猛捅對方的肚子、胸口、脖子和大腿，直到觀眾的殺人衝動徹底宣洩完為止。在觀眾滿意之前，對方會一直站著，不會死） 你是個幻想殺人的心理變態，是個未來的凶犯 鏡子 〈創作意圖：讓在資本主義市場中喪失判斷力的「被動旁觀者」成為與現實產生共鳴、積極行動，並透過共同創作重建失落的社會連結的個體〉"},
    "mask": "masks/0542.png",
    "lines": [
      {"x":20,"y":134,"width":646,"size":41,"weight":700,"en":"An Interactive Comic","ja":"観客参加型マンガ","zh-Hans":"观众参与式漫画","zh-Hant":"觀眾參與式漫畫"},
      {"x":26,"y":174,"width":407,"size":24,"en":"(Picture a character stabbing someone\nto death with this knife.)","ja":"（このナイフで人を刺し殺す\n登場人物を思い浮かべてください）","zh-Hans":"（请想象一个用这把刀把人刺死的\n漫画角色）","zh-Hant":"（請想像一個用這把刀把人刺死的\n漫畫角色）"},
      {"x":464,"y":174,"width":413,"size":24,"en":"(In this panel the character plunges the\nknife into the other person’s belly, chest,\nneck and thighs until your urge to kill is\nspent. Until you’re satisfied, the victim\nstays on their feet, alive.)","ja":"（このコマでは観客の殺人衝動が\nすっかり収まるまで、登場人物が\n相手の腹、胸、首、太ももにナイフを\n突き立てます。観客が満足するまで\n相手は死なずに立っています）","zh-Hans":"（这一格里，角色会用刀猛捅对方的\n肚子、胸口、脖子和大腿，直到观众的\n杀人冲动彻底宣泄完为止。在观众\n满意之前，对方会一直站着，不会死）","zh-Hant":"（這一格裡，角色會用刀猛捅對方的\n肚子、胸口、脖子和大腿，直到觀眾的\n殺人衝動徹底宣洩完為止。在觀眾\n滿意之前，對方會一直站著，不會死）"},
      {"x":26,"y":484,"width":411,"size":24,"en":"You fantasize about killing people. You’re\na psychopath. A violent criminal in the making.","ja":"あなたは人殺しを想像するサイコパス、\n凶悪犯罪者予備軍です","zh-Hans":"你是个幻想杀人的心理变态，\n是个未来的凶犯","zh-Hant":"你是個幻想殺人的心理變態，\n是個未來的凶犯"},
      {"x":225,"y":640,"width":122,"size":26,"align":"middle","en":"Mirror","ja":"鏡","zh-Hans":"镜子","zh-Hant":"鏡子"},
      {"x":465,"y":485,"width":410,"size":24,"en":"<Artist’s statement: To transform “passive\nbystanders” who have lost their judgment\nin the capitalist marketplace into individuals\nwho engage with reality, take initiative and,\nthrough collaboration, restore the social\nbonds they have lost.>","ja":"〈制作意図：資本主義市場で判断力を\n失った「受動的な傍観者」を、現実と\n響き合い、積極的に行動し、共同作業を\n通じて失われた社会的な絆を取り戻す\n個人へと変えること〉","zh-Hans":"〈创作意图：让在资本主义市场中丧失\n判断力的“被动旁观者”成为与现实\n产生共鸣、积极行动，并通过共同创作\n重建失落的社会纽带的个体〉","zh-Hant":"〈創作意圖：讓在資本主義市場中喪失\n判斷力的「被動旁觀者」成為與現實\n產生共鳴、積極行動，並透過共同創作\n重建失落的社會連結的個體〉"}
    ]
  },
  "0414": {
    "height": 900,
    "original": "나도 이제 나이가 먹으니 꼰대가 된 것인가 언젠가부터 나를 채찍질하는 문장을 스크랩하고 멈춰 서있느니 뭐라도 하는 게 낫다는 생각을 한다 꾸준함? 얼마 전까지만 해도 난 차라리 아무것도 하지 않고 신비감이라도 갖고 있길 바랐는데 누군가 그랬지 굳지 않는 말랑한 뇌를 유지하기 위해서는 좋은 작업보단 구린 작업을 봐야 한다고 만약 지인이라면 오만정이 다 떨어질 그런 구린 작업 활어를 살려놓는 건 같이 실린 문어 한 마리고 우린 사실 뭔가를 꾸준히 하는 게 아니라 그냥 도망다니는 것인 것처럼",
    "transcript": {"ko":"나도 이제 나이가 먹으니 꼰대가 된 것인가 언젠가부터 나를 채찍질하는 문장을 스크랩하고 멈춰 서있느니 뭐라도 하는 게 낫다는 생각을 한다 꾸준함? 얼마 전까지만 해도 난 차라리 아무것도 하지 않고 신비감이라도 갖고 있길 바랐는데 누군가 그랬지 굳지 않는 말랑한 뇌를 유지하기 위해서는 좋은 작업보단 구린 작업을 봐야 한다고 만약 지인이라면 오만정이 다 떨어질 그런 구린 작업 활어를 살려놓는 건 같이 실린 문어 한 마리고 우린 사실 뭔가를 꾸준히 하는 게 아니라 그냥 도망다니는 것인 것처럼","en":"Am I becoming one of those preachy old farts? Somewhere along the way I started saving quotes that whip me into shape and thinking it’s better to do anything than stand still. Consistency? Not long ago I’d have preferred to do nothing and at least keep an air of mystery. Someone once said the way to keep your brain soft and pliable is to look at crappy work, not good work. So crappy that if you knew the artist, you’d lose every last shred of affection for them. Like how a single octopus shipped with live fish keeps them alive. And how we’re really not sticking with anything. We’re just running away.","ja":"俺も歳を取って説教くさくなったのか。いつからか自分に鞭打つ言葉を集め、立ち止まってるくらいなら何かした方がましだと思うようになった 継続？ ついこの間までは、いっそ何もしないで、せめて謎めいた存在でいたかったのに 誰かが言ってたな。脳みそを固めずに柔らかく保つには、いい作品よりもクソみたいな作品を見るべきだって。知り合いの作品だったら百年の情も冷めるようなやつ 活魚を生かしておくのが一緒に積まれたタコ一匹で、俺たちも実は何かを続けてるんじゃなく、ただ逃げ回ってるだけなのと同じで","zh-Hans":"我是不是也上了年纪，成了个老古板？不知从什么时候起，我开始摘抄鞭策自己的句子，觉得与其停在原地，还不如随便做点什么 坚持？明明前不久我还宁愿什么都不做，好歹留点神秘感 有人说过，要让脑子保持柔软、不僵化，就得少看好作品，多看烂作品。烂到要是熟人做的，你对他那点感情都会消失得一干二净 就像让活鱼活下去的是跟它们一起装运的一只章鱼，而我们其实也没在坚持做什么，只不过一直在逃罢了","zh-Hant":"我是不是也上了年紀，成了個老古板？不知從什麼時候起，我開始摘錄鞭策自己的句子，覺得與其停在原地，還不如隨便做點什麼 堅持？明明前不久我還寧願什麼都不做，好歹留點神祕感 有人說過，要讓腦子保持柔軟、不僵化，就得少看好作品，多看爛作品。爛到要是熟人做的，你對他那點感情都會消失得一乾二淨 就像讓活魚活下去的是跟牠們一起裝運的一隻章魚，而我們其實也沒在堅持做什麼，只不過一直在逃罷了"},
    "mask": "masks/0414.png",
    "lines": [
      {"x":26,"y":174,"width":411,"size":23,"en":"Am I becoming one of those preachy old farts?\nSomewhere along the way I started saving\nquotes that whip me into shape and thinking\nit’s better to do anything than stand still.","ja":"俺も歳を取って説教くさくなったのか。\nいつからか自分に鞭打つ言葉を集め、\n立ち止まってるくらいなら何かした方が\nましだと思うようになった","zh-Hans":"我是不是也上了年纪，成了个老古板？\n不知从什么时候起，我开始摘抄鞭策\n自己的句子，觉得与其停在原地，\n还不如随便做点什么","zh-Hant":"我是不是也上了年紀，成了個老古板？\n不知從什麼時候起，我開始摘錄鞭策\n自己的句子，覺得與其停在原地，\n還不如隨便做點什麼"},
      {"x":465,"y":174,"width":412,"size":23,"en":"Consistency? Not long ago I’d have preferred\nto do nothing and at least keep an air\nof mystery.","ja":"継続？ ついこの間までは、いっそ\n何もしないで、せめて謎めいた存在で\nいたかったのに","zh-Hans":"坚持？明明前不久我还宁愿什么都不做，\n好歹留点神秘感","zh-Hant":"堅持？明明前不久我還寧願什麼都不做，\n好歹留點神祕感"},
      {"x":26,"y":485,"width":412,"size":24,"en":"Someone once said the way to keep your\nbrain soft and pliable is to look at crappy\nwork, not good work. So crappy that if you\nknew the artist, you’d lose every last shred\nof affection for them.","ja":"誰かが言ってたな。脳みそを固めずに\n柔らかく保つには、いい作品よりも\nクソみたいな作品を見るべきだって。\n知り合いの作品だったら百年の情も\n冷めるようなやつ","zh-Hans":"有人说过，要让脑子保持柔软、不僵化，\n就得少看好作品，多看烂作品。\n烂到要是熟人做的，你对他那点感情\n都会消失得一干二净","zh-Hant":"有人說過，要讓腦子保持柔軟、不僵化，\n就得少看好作品，多看爛作品。\n爛到要是熟人做的，你對他那點感情\n都會消失得一乾二淨"},
      {"x":465,"y":482,"width":412,"size":22,"en":"Like how a single octopus shipped with live\nfish keeps them alive. And how we’re really\nnot sticking with anything. We’re just\nrunning away.","ja":"活魚を生かしておくのが一緒に積まれた\nタコ一匹で、俺たちも実は何かを\n続けてるんじゃなく、ただ逃げ回ってる\nだけなのと同じで","zh-Hans":"就像让活鱼活下去的是跟它们一起装运的\n一只章鱼，而我们其实也没在坚持做什么，\n只不过一直在逃罢了","zh-Hant":"就像讓活魚活下去的是跟牠們一起裝運的\n一隻章魚，而我們其實也沒在堅持做什麼，\n只不過一直在逃罷了"}
    ]
  },
  "1163": {
    "height": 900,
    "original": "현재 지배기술이 어느 정도로 발전했냐면, 노동 중 생기는 잠깐의 틈마저 모바일게임으로 앗아가버림으로써 계급이동성을 둔화시키고 나아가서는 신분세습 고착화까지 진행하고 있습니다 이를테면 안락사처럼 어차피 계급고착화 시킬 거 즐겁게 당하게 하자는 지배의 서비스화가 이루어진 것이죠 노동소외, 너무 즐겁다! 이처럼 현대사회에서는 지배계급마저도 서비스정신으로 무장하지 않고서는 버텨낼 수 없는 것입니다 GOVERNING SERVICE CHARTER 지배 서비스 헌장 행정도 서비스? 지배도 서비스!",
    "transcript": {"ko":"현재 지배기술이 어느 정도로 발전했냐면, 노동 중 생기는 잠깐의 틈마저 모바일게임으로 앗아가버림으로써 계급이동성을 둔화시키고 나아가서는 신분세습 고착화까지 진행하고 있습니다 이를테면 안락사처럼 어차피 계급고착화 시킬 거 즐겁게 당하게 하자는 지배의 서비스화가 이루어진 것이죠 노동소외, 너무 즐겁다! 이처럼 현대사회에서는 지배계급마저도 서비스정신으로 무장하지 않고서는 버텨낼 수 없는 것입니다 GOVERNING SERVICE CHARTER 지배 서비스 헌장 행정도 서비스? 지배도 서비스!","en":"Here’s how far the art of ruling has come. Mobile games now rob workers of even the briefest lulls on the job, slowing social mobility and even making class status hereditary. Think euthanasia. If people are going to be stuck in their class anyway, let them enjoy it. That’s how ruling became a service. Alienated labor is so much fun! As you can see, in today’s society even the ruling class can’t survive unless it’s armed with a spirit of service. GOVERNING SERVICE CHARTER Governing Service Charter Admin as a service? Rule as a service!","ja":"今や支配の技術はどこまで進んだか。スマホゲームで労働の合間のほんのわずかな時間まで奪うことで、 階級間の移動を鈍らせ、さらには身分の世襲まで定着させつつあります いわば安楽死です。どうせ階級を固定するなら楽しくその目に遭わせようと、支配のサービス化が実現したわけです 疎外された労働、超楽しい！ このように現代社会では支配階級でさえサービス精神で武装しなければ生き残れないのです GOVERNING SERVICE CHARTER 支配サービス憲章 行政もサービス？支配もサービス！","zh-Hans":"如今统治技术发展到了什么程度呢？靠手机游戏，连劳动中那一丁点儿空当都给夺走了， 从而减缓阶级流动，甚至正让身份世袭成为定局 好比安乐死，反正都要让他们的阶级固化，不如让他们开开心心地受着。就这样，统治实现了服务化 劳动异化，太开心了！ 可见在现代社会，就连统治阶级也得用服务精神武装自己，否则就撑不下去 GOVERNING SERVICE CHARTER 统治服务宪章 行政是服务？统治也是服务！","zh-Hant":"如今統治技術發展到了什麼程度呢？靠手機遊戲，連勞動中那一點點空檔都給奪走了， 從而減緩階級流動，甚至正讓身分世襲成為定局 好比安樂死，反正都要讓他們的階級固化，不如讓他們開開心心地受著。就這樣，統治實現了服務化 勞動異化，太開心了！ 可見在現代社會，就連統治階級也得用服務精神武裝自己，否則就撐不下去 GOVERNING SERVICE CHARTER 統治服務憲章 行政是服務？統治也是服務！"},
    "mask": "masks/1163.png",
    "lines": [
      {"x":28,"y":182,"width":409,"size":23,"en":"Here’s how far the art of ruling has come.\nMobile games now rob workers of even\nthe briefest lulls on the job,","ja":"今や支配の技術はどこまで進んだか。\nスマホゲームで労働の合間のほんの\nわずかな時間まで奪うことで、","zh-Hans":"如今统治技术发展到了什么程度呢？\n靠手机游戏，连劳动中那一丁点儿\n空当都给夺走了，","zh-Hant":"如今統治技術發展到了什麼程度呢？\n靠手機遊戲，連勞動中那一點點\n空檔都給奪走了，"},
      {"x":465,"y":183,"width":410,"size":23,"en":"slowing social mobility and even making\nclass status hereditary.","ja":"階級間の移動を鈍らせ、さらには身分の\n世襲まで定着させつつあります","zh-Hans":"从而减缓阶级流动，甚至正让身份世袭\n成为定局","zh-Hant":"從而減緩階級流動，甚至正讓身分世襲\n成為定局"},
      {"x":27,"y":490,"width":410,"size":22,"en":"Think euthanasia. If people are going to be\nstuck in their class anyway, let them enjoy it.\nThat’s how ruling became a service.","ja":"いわば安楽死です。どうせ階級を固定する\nなら楽しくその目に遭わせようと、支配の\nサービス化が実現したわけです","zh-Hans":"好比安乐死，反正都要让他们的阶级固化，\n不如让他们开开心心地受着。就这样，\n统治实现了服务化","zh-Hant":"好比安樂死，反正都要讓他們的階級固化，\n不如讓他們開開心心地受著。就這樣，\n統治實現了服務化"},
      {"x":365,"y":631,"width":118,"size":20,"align":"middle","en":"Alienated labor\nis so much fun!","ja":"疎外された労働、\n超楽しい！","zh-Hans":"劳动异化，\n太开心了！","zh-Hant":"勞動異化，\n太開心了！"},
      {"x":465,"y":491,"width":410,"size":23,"en":"As you can see, in today’s society even\nthe ruling class can’t survive unless it’s\narmed with a spirit of service.","ja":"このように現代社会では支配階級でさえ\nサービス精神で武装しなければ\n生き残れないのです","zh-Hans":"可见在现代社会，就连统治阶级也得用\n服务精神武装自己，否则就撑不下去","zh-Hant":"可見在現代社會，就連統治階級也得用\n服務精神武裝自己，否則就撐不下去"},
      {"x":615,"y":746,"width":48,"size":12,"angle":-8,"align":"middle","weight":700,"en":"Governing","ja":"支配","zh-Hans":"统治","zh-Hant":"統治"},
      {"x":658,"y":727,"width":42,"size":12,"angle":-45,"align":"middle","weight":700,"en":"Service","ja":"サービス","zh-Hans":"服务","zh-Hant":"服務"},
      {"x":682,"y":681,"width":44,"size":12,"angle":-78,"align":"middle","weight":700,"en":"Charter","ja":"憲章","zh-Hans":"宪章","zh-Hant":"憲章"},
      {"x":875,"y":715,"width":174,"size":22,"align":"end","weight":700,"en":"Admin as a service?\nRule as a service!","ja":"行政もサービス？\n支配もサービス！","zh-Hans":"行政是服务？\n统治也是服务！","zh-Hant":"行政是服務？\n統治也是服務！"}
    ]
  },
  "1141": {
    "height": 955,
    "original": "여우가 물었습니다 지네야, 너는 그 많은 발로 어떻게 그렇게 잘 걸어가니? 어느 순서로 움직이는 거야? 지네는 생각도 못 해본 그 질문에 대답을 할 수가 없어 발을 보면서 순서를 찾아보려고 했습니다 그 순간, 지네의 발이 엉키기 시작했습니다. 갑자기 걷는 법을 잊어버린 것처럼 하면 할수록 발은 더 엉켜갔습니다 삶의 의미도 이와 같습니다. 신경 안 쓸 때는 자연스럽게 흘러가지만 궁금해하면 인생은 꼬이기 시작하는 것입니다 그리고 끝끝내 순서를 찾지 못한 지네는 발이 엉킨 채로 지나가던 소에게 밟혀 죽었답니다",
    "transcript": {"ko":"여우가 물었습니다 지네야, 너는 그 많은 발로 어떻게 그렇게 잘 걸어가니? 어느 순서로 움직이는 거야? 지네는 생각도 못 해본 그 질문에 대답을 할 수가 없어 발을 보면서 순서를 찾아보려고 했습니다 그 순간, 지네의 발이 엉키기 시작했습니다. 갑자기 걷는 법을 잊어버린 것처럼 하면 할수록 발은 더 엉켜갔습니다 삶의 의미도 이와 같습니다. 신경 안 쓸 때는 자연스럽게 흘러가지만 궁금해하면 인생은 꼬이기 시작하는 것입니다 그리고 끝끝내 순서를 찾지 못한 지네는 발이 엉킨 채로 지나가던 소에게 밟혀 죽었답니다","en":"A fox asked, Centipede, how do you walk so well with all those feet? What order do you move them in? The centipede had never thought about it and couldn’t answer. It looked down at its feet to work out the order. That very instant, its feet began to tangle. As if it had suddenly forgotten how to walk, the harder it tried, the worse the tangle got. It’s the same with the meaning of life. Life flows naturally when you pay it no mind, but the moment you start wondering, your life gets tied in knots. And the centipede never did work out the order. With its feet still tangled, it was trampled to death by a passing cow.","ja":"キツネが尋ねました ムカデさん、そんなに足が多いのに、どうして上手に歩けるの？ どんな順番で動かすの？ ムカデは考えたこともない質問に答えられず、自分の足を見ながら順番を確かめようとしました その瞬間、ムカデの足がもつれ始めました。急に歩き方を忘れたかのように、歩こうとすればするほど足はもつれていきました 人生の意味も同じです。気にしなければ人生は自然に流れていきますが、 気になりだすと人生がもつれ始めるのです そしてとうとう順番がわからなかったムカデは、足がもつれたまま通りがかりの牛に踏み殺されたとさ","zh-Hans":"狐狸问道 蜈蚣啊，你有这么多只脚，怎么还能走得这么好？你是按什么顺序迈脚的呀？ 蜈蚣从没想过这个问题，答不上来，于是低头看着自己的脚，想弄清楚迈脚的顺序 就在那一刻，蜈蚣的脚开始缠在了一起。仿佛突然忘了怎么走路似的，越想走，脚就缠得越厉害 人生的意义也是如此。不去想它，日子自然就过下去了， 可一旦好奇起来，人生就开始打结了 至于蜈蚣，到最后也没弄清顺序，脚还缠在一起，就被一头路过的牛给踩死了","zh-Hant":"狐狸問道 蜈蚣啊，你有這麼多隻腳，怎麼還能走得這麼好？你是按什麼順序邁腳的呀？ 蜈蚣從沒想過這個問題，答不上來，於是低頭看著自己的腳，想弄清楚邁腳的順序 就在那一刻，蜈蚣的腳開始纏在了一起。彷彿突然忘了怎麼走路似的，越想走，腳就纏得越厲害 人生的意義也是如此。不去想它，日子自然就過下去了， 可一旦好奇起來，人生就開始打結了 至於蜈蚣，到最後也沒弄清順序，腳還纏在一起，就被一頭路過的牛給踩死了"},
    "mask": "masks/1141.png",
    "lines": [
      {"x":27,"y":50,"width":199,"size":24,"en":"A fox asked,","ja":"キツネが尋ねました","zh-Hans":"狐狸问道","zh-Hant":"狐狸問道"},
      {"x":208,"y":85,"width":227,"size":23,"en":"Centipede, how do you\nwalk so well with all\nthose feet? What order\ndo you move them in?","ja":"ムカデさん、そんなに\n足が多いのに、どうして\n上手に歩けるの？ どんな\n順番で動かすの？","zh-Hans":"蜈蚣啊，你有这么多\n只脚，怎么还能走得\n这么好？你是按什么\n顺序迈脚的呀？","zh-Hant":"蜈蚣啊，你有這麼多\n隻腳，怎麼還能走得\n這麼好？你是按什麼\n順序邁腳的呀？"},
      {"x":466,"y":47,"width":406,"size":22,"en":"The centipede had never thought about it\nand couldn’t answer. It looked down at its\nfeet to work out the order.","ja":"ムカデは考えたこともない質問に答えられず、\n自分の足を見ながら順番を確かめようと\nしました","zh-Hans":"蜈蚣从没想过这个问题，答不上来，\n于是低头看着自己的脚，想弄清楚\n迈脚的顺序","zh-Hant":"蜈蚣從沒想過這個問題，答不上來，\n於是低頭看著自己的腳，想弄清楚\n邁腳的順序"},
      {"x":28,"y":361,"width":408,"size":23,"en":"That very instant, its feet began to tangle.\nAs if it had suddenly forgotten how to walk,\nthe harder it tried, the worse the tangle got.","ja":"その瞬間、ムカデの足がもつれ始めました。\n急に歩き方を忘れたかのように、歩こうと\nすればするほど足はもつれていきました","zh-Hans":"就在那一刻，蜈蚣的脚开始缠在了一起。\n仿佛突然忘了怎么走路似的，\n越想走，脚就缠得越厉害","zh-Hant":"就在那一刻，蜈蚣的腳開始纏在了一起。\n彷彿突然忘了怎麼走路似的，\n越想走，腳就纏得越厲害"},
      {"x":466,"y":360,"width":409,"size":24,"en":"It’s the same with the meaning of life.\nLife flows naturally when you pay it no mind,","ja":"人生の意味も同じです。気にしなければ\n人生は自然に流れていきますが、","zh-Hans":"人生的意义也是如此。不去想它，\n日子自然就过下去了，","zh-Hant":"人生的意義也是如此。不去想它，\n日子自然就過下去了，"},
      {"x":28,"y":669,"width":408,"size":24,"en":"but the moment you start wondering,\nyour life gets tied in knots.","ja":"気になりだすと人生がもつれ始めるのです","zh-Hans":"可一旦好奇起来，人生就开始打结了","zh-Hant":"可一旦好奇起來，人生就開始打結了"},
      {"x":466,"y":667,"width":409,"size":23,"en":"And the centipede never did work out the order.\nWith its feet still tangled, it was trampled\nto death by a passing cow.","ja":"そしてとうとう順番がわからなかったムカデは、\n足がもつれたまま通りがかりの牛に\n踏み殺されたとさ","zh-Hans":"至于蜈蚣，到最后也没弄清顺序，\n脚还缠在一起，就被一头路过的牛\n给踩死了","zh-Hant":"至於蜈蚣，到最後也沒弄清順序，\n腳還纏在一起，就被一頭路過的牛\n給踩死了"}
    ]
  },
  "0519": {
    "height": 900,
    "original": "만화적 모더니티 이 책 안의 크기가 똑같은 1440컷엔 칸의 흐름에 따른 동그라미의 변화가 그려져있어 하지만 동그라미는 처음부터 끝까지 똑같은 모양으로 똑같은 위치에 존재하지 왜냐면 이 만화는 재현을 파괴하고 매체 자체로 돌아갔거든 시간의 흐름이란 너무나 현실적이니까 아무도 읽지 않을 만화 만화의 예술로서 자기지시성은 아무에게도 읽히지 않을 때 달성돼 누군가에게 읽혀야만 의미를 갖는 수동적인 역할에서 탈피하고 만화 그 자체로 존재할 수 있으니까 읽히든 읽히지 않든 만화의 시간은 흐르지 않아",
    "transcript": {"ko":"만화적 모더니티 이 책 안의 크기가 똑같은 1440컷엔 칸의 흐름에 따른 동그라미의 변화가 그려져있어 하지만 동그라미는 처음부터 끝까지 똑같은 모양으로 똑같은 위치에 존재하지 왜냐면 이 만화는 재현을 파괴하고 매체 자체로 돌아갔거든 시간의 흐름이란 너무나 현실적이니까 아무도 읽지 않을 만화 만화의 예술로서 자기지시성은 아무에게도 읽히지 않을 때 달성돼 누군가에게 읽혀야만 의미를 갖는 수동적인 역할에서 탈피하고 만화 그 자체로 존재할 수 있으니까 읽히든 읽히지 않든 만화의 시간은 흐르지 않아","en":"Modernity in Comics This book has 1,440 panels, all the same size. They show how a circle changes from one panel to the next. But from start to finish, the circle stays exactly the same shape in exactly the same spot. See, this comic destroyed representation and went back to the medium itself. The passage of time is far too real. A comic no one will read. Only when no one reads it does a comic achieve self-reference as a work of art. It can shed the passive role of only having meaning when someone reads it and exist as a comic in its own right. Read or unread, time doesn’t pass in a comic.","ja":"マンガのモダニティ この本には同じ大きさのコマが1440あって、コマが進むにつれて円が変化する様子が描かれてるんだ でも円は最初から最後まで全く同じ形で全く同じ位置にある。なぜってこのマンガは再現を破壊し、メディアそのものに立ち返ったからね。時間の流れなんてあまりにも現実的だから 誰も読まないマンガ。芸術としてのマンガの自己指示性は、誰にも読まれないときに初めて達成されるんだ 誰かに読まれて初めて意味を持つという受け身の役割を脱して、マンガそのものとして存在できるからね。読まれても読まれなくても、マンガの時間は流れない","zh-Hans":"漫画的现代性 这本书里有1440格，大小都一样，画的是一个圆随着一格格的推进而发生的变化 可从头到尾，这个圆的形状和位置都一模一样。因为这部漫画摧毁了再现，回到了媒介本身。毕竟时间的流逝实在太过真实了 一部谁都不会读的漫画。只有在无人阅读时，漫画作为艺术的自我指涉才得以实现 因为它能摆脱非得有人读才有意义的被动角色，作为漫画本身而存在。无论有没有人读，漫画的时间都不会流逝","zh-Hant":"漫畫的現代性 這本書裡有1440格，大小都一樣，畫的是一個圓隨著一格格的推進而發生的變化 可從頭到尾，這個圓的形狀和位置都一模一樣。因為這部漫畫摧毀了再現，回到了媒介本身。畢竟時間的流逝實在太過真實了 一部誰都不會讀的漫畫。只有在無人閱讀時，漫畫作為藝術的自我指涉才得以實現 因為它能擺脫非得有人讀才有意義的被動角色，作為漫畫本身而存在。無論有沒有人讀，漫畫的時間都不會流逝"},
    "mask": "masks/0519.png",
    "lines": [
      {"x":16,"y":144,"width":650,"size":38,"weight":700,"en":"Modernity in Comics","ja":"マンガのモダニティ","zh-Hans":"漫画的现代性","zh-Hant":"漫畫的現代性"},
      {"x":28,"y":182,"width":408,"size":24,"en":"This book has 1,440 panels, all the same\nsize. They show how a circle changes\nfrom one panel to the next.","ja":"この本には同じ大きさのコマが1440あって、\nコマが進むにつれて円が変化する様子が\n描かれてるんだ","zh-Hans":"这本书里有1440格，大小都一样，\n画的是一个圆随着一格格的推进\n而发生的变化","zh-Hant":"這本書裡有1440格，大小都一樣，\n畫的是一個圓隨著一格格的推進\n而發生的變化"},
      {"x":468,"y":183,"width":408,"size":23,"en":"But from start to finish, the circle stays\nexactly the same shape in exactly the same\nspot. See, this comic destroyed representation\nand went back to the medium itself.\nThe passage of time is far too real.","ja":"でも円は最初から最後まで全く同じ形で\n全く同じ位置にある。なぜってこのマンガは\n再現を破壊し、メディアそのものに\n立ち返ったからね。時間の流れなんて\nあまりにも現実的だから","zh-Hans":"可从头到尾，这个圆的形状和位置都\n一模一样。因为这部漫画摧毁了再现，\n回到了媒介本身。毕竟时间的流逝\n实在太过真实了","zh-Hant":"可從頭到尾，這個圓的形狀和位置都\n一模一樣。因為這部漫畫摧毀了再現，\n回到了媒介本身。畢竟時間的流逝\n實在太過真實了"},
      {"x":27,"y":491,"width":410,"size":24,"en":"A comic no one will read. Only when no one\nreads it does a comic achieve self-reference\nas a work of art.","ja":"誰も読まないマンガ。芸術としてのマンガの\n自己指示性は、誰にも読まれないときに\n初めて達成されるんだ","zh-Hans":"一部谁都不会读的漫画。只有在无人\n阅读时，漫画作为艺术的自我指涉\n才得以实现","zh-Hant":"一部誰都不會讀的漫畫。只有在無人\n閱讀時，漫畫作為藝術的自我指涉\n才得以實現"},
      {"x":467,"y":492,"width":408,"size":23,"en":"It can shed the passive role of only having\nmeaning when someone reads it and exist\nas a comic in its own right. Read or unread,\ntime doesn’t pass in a comic.","ja":"誰かに読まれて初めて意味を持つという\n受け身の役割を脱して、マンガそのもの\nとして存在できるからね。読まれても\n読まれなくても、マンガの時間は流れない","zh-Hans":"因为它能摆脱非得有人读才有意义的\n被动角色，作为漫画本身而存在。\n无论有没有人读，漫画的时间都不会流逝","zh-Hant":"因為它能擺脫非得有人讀才有意義的\n被動角色，作為漫畫本身而存在。\n無論有沒有人讀，漫畫的時間都不會流逝"}
    ]
  },
  "1450": {
    "height": 939,
    "original": "너만 힘든 거 아니라는 위로가 잘못된 이유 신라 육두품은 본인들의 계급적 한계를 가리켜 ‘득난(得難)’이라고 부른 것이 아닙니다. 아래 계급에 대한 우월감의 표현이죠. 이제 앞으로는 이렇게 표현해보는 게 어떤가요? 야 그거 들었어? 뫄뫄 일을 너무 못해서 지금 거의 왕따래 사람들이 대놓고 무시하고 어쩌고 저쩌고 헐... 불쌍하다 동료평가도 일 못 한다는 내용밖에 없고 블라인드에 글 올라오고 (위안이 됨) 뒤에서 남 얘기나 하다니 한심하군 ㅎㅎ (도덕적 우월감까지 챙김)",
    "transcript": {"ko":"너만 힘든 거 아니라는 위로가 잘못된 이유 신라 육두품은 본인들의 계급적 한계를 가리켜 ‘득난(得難)’이라고 부른 것이 아닙니다. 아래 계급에 대한 우월감의 표현이죠. 이제 앞으로는 이렇게 표현해보는 게 어떤가요? 야 그거 들었어? 뫄뫄 일을 너무 못해서 지금 거의 왕따래 사람들이 대놓고 무시하고 어쩌고 저쩌고 헐... 불쌍하다 동료평가도 일 못 한다는 내용밖에 없고 블라인드에 글 올라오고 (위안이 됨) 뒤에서 남 얘기나 하다니 한심하군 ㅎㅎ (도덕적 우월감까지 챙김)","en":"Why “You’re not the only one struggling” is the wrong way to comfort someone Silla’s Head Rank Six called their status “hard to attain.” They weren’t lamenting their limits. They felt superior to the ranks below. How about putting it this way from now on? Hey, hear about so-and-so? So bad at work they’re practically an outcast. People openly snub them, blah blah… Oh… Poor thing. Even the peer reviews all say they suck. There’s a post on Blind, too… (Feels better) Talking behind people’s backs. Pathetic. Heh heh. (Gets to feel morally superior, too)","ja":"「つらいのは君だけじゃない」という慰めが間違っている理由 新羅の六頭品が自らを「得難」と呼んだのは、自分たちの身分の限界を指してのことではありません。下の身分に対する優越感の表れです。 これからはこう言ってみてはどうでしょう？ ねえ聞いた？例の人、仕事ができなすぎてほぼ仲間外れだって。みんな露骨に無視してどうのこうの うわ…かわいそう 同僚の評価も仕事がダメって話ばっかで、ブラインドにも書かれてて… （慰められた） 陰で人の噂話なんかして、情けない。ふふ （道徳的優越感までゲット）","zh-Hans":"为什么不该用“又不是只有你辛苦”来安慰人 新罗六头品把自己的身份称作“得难”，并不是指自身的阶级局限，而是在表达对下层阶级的优越感。 以后不如换成这种说法，怎么样？ 哎，听说没？某某工作干得太差，现在都快被孤立了，大家公然不理人家，之类之类的 天啊……真可怜 同事互评也全说人家工作不行，连Blind上都有人发帖了…… （得到了安慰） 背地里说人闲话，真可悲，呵呵 （还收获了道德优越感）","zh-Hant":"為什麼不該用「又不是只有你辛苦」來安慰人 新羅六頭品把自己的身分稱作「得難」，並不是指自身的階級侷限，而是在表達對下層階級的優越感。 以後不如換成這種說法，怎麼樣？ 欸，聽說沒？某某工作做得太差，現在都快被孤立了，大家公然不理人家，之類之類的 天啊……真可憐 同事互評也全說人家工作不行，連Blind上都有人發文了…… （得到了安慰） 背地裡說人閒話，真可悲，呵呵 （還收穫了道德優越感）"},
    "mask": "masks/1450.png",
    "lines": [
      {"x":34,"y":54,"width":401,"size":24,"en":"Why “You’re not the only one struggling”\nis the wrong way to comfort someone","ja":"「つらいのは君だけじゃない」という\n慰めが間違っている理由","zh-Hans":"为什么不该用“又不是只有你辛苦”\n来安慰人","zh-Hant":"為什麼不該用「又不是只有你辛苦」\n來安慰人"},
      {"x":463,"y":51,"width":404,"size":21,"en":"Silla’s Head Rank Six called their status\n“hard to attain.” They weren’t lamenting their\nlimits. They felt superior to the ranks below.","ja":"新羅の六頭品が自らを「得難」と呼んだのは、\n自分たちの身分の限界を指してのことでは\nありません。下の身分に対する優越感の\n表れです。","zh-Hans":"新罗六头品把自己的身份称作“得难”，\n并不是指自身的阶级局限，而是在表达\n对下层阶级的优越感。","zh-Hant":"新羅六頭品把自己的身分稱作「得難」，\n並不是指自身的階級侷限，而是在表達\n對下層階級的優越感。"},
      {"x":34,"y":358,"width":401,"size":23,"en":"How about putting it this way from now on?","ja":"これからはこう言ってみてはどうでしょう？","zh-Hans":"以后不如换成这种说法，怎么样？","zh-Hant":"以後不如換成這種說法，怎麼樣？"},
      {"x":31,"y":456,"width":121,"size":19,"en":"Hey, hear about\nso-and-so? So\nbad at work\nthey’re practically\nan outcast. People\nopenly snub\nthem, blah blah…","ja":"ねえ聞いた？\n例の人、仕事が\nできなすぎて\nほぼ仲間外れ\nだって。みんな\n露骨に無視して\nどうのこうの","zh-Hans":"哎，听说没？\n某某工作干得\n太差，现在都快\n被孤立了，大家\n公然不理人家，\n之类之类的","zh-Hant":"欸，聽說沒？\n某某工作做得\n太差，現在都快\n被孤立了，大家\n公然不理人家，\n之類之類的"},
      {"x":342,"y":498,"width":91,"size":21,"en":"Oh…\nPoor thing.","ja":"うわ…\nかわいそう","zh-Hans":"天啊……\n真可怜","zh-Hant":"天啊……\n真可憐"},
      {"x":464,"y":498,"width":100,"size":19,"en":"Even the peer\nreviews all say\nthey suck.\nThere’s a post\non Blind, too…","ja":"同僚の評価も\n仕事がダメって\n話ばっかで、\nブラインドにも\n書かれてて…","zh-Hans":"同事互评也\n全说人家工作\n不行，连Blind\n上都有人\n发帖了……","zh-Hant":"同事互評也\n全說人家工作\n不行，連Blind\n上都有人\n發文了……"},
      {"x":36,"y":663,"width":170,"size":22,"en":"(Feels better)","ja":"（慰められた）","zh-Hans":"（得到了安慰）","zh-Hant":"（得到了安慰）"},
      {"x":463,"y":661,"width":285,"size":21,"en":"Talking behind people’s backs.\nPathetic. Heh heh.","ja":"陰で人の噂話なんかして、\n情けない。ふふ","zh-Hans":"背地里说人闲话，\n真可悲，呵呵","zh-Hant":"背地裡說人閒話，\n真可悲，呵呵"},
      {"x":864,"y":905,"width":327,"size":22,"align":"end","en":"(Gets to feel morally superior, too)","ja":"（道徳的優越感までゲット）","zh-Hans":"（还收获了道德优越感）","zh-Hant":"（還收穫了道德優越感）"}
    ]
  },
  "1185": {
    "height": 900,
    "original": "피지배계급도 유기농이 되나요? 국내에서 유기농 민중을 기르는 것은 매일 매일이 도전의 연속입니다 기존 피지배계급은 공장식 축산 과정에서 얻은 높은 반사회적 성향과 낮은 질병저항능력으로 지배계급에게 많은 피해를 끼쳤습니다만 다죽이고 죽고 싶어 우리 희망농장에서는 항생제를 사용하지 않는 민중복지 축산을 통해 회복탄력성이 높고 업무 집중도 및 수행능력이 우수한 피지배계급을 육성하고 있습니다 괜찮아.. 괜찮아.. 토닥토닥 이런 건강한 잉여가치라면 안심하고 착취할 수 있죠 사회에 좋은 건강한 민중 희망농장",
    "transcript": {"ko":"피지배계급도 유기농이 되나요? 국내에서 유기농 민중을 기르는 것은 매일 매일이 도전의 연속입니다 기존 피지배계급은 공장식 축산 과정에서 얻은 높은 반사회적 성향과 낮은 질병저항능력으로 지배계급에게 많은 피해를 끼쳤습니다만 다죽이고 죽고 싶어 우리 희망농장에서는 항생제를 사용하지 않는 민중복지 축산을 통해 회복탄력성이 높고 업무 집중도 및 수행능력이 우수한 피지배계급을 육성하고 있습니다 괜찮아.. 괜찮아.. 토닥토닥 이런 건강한 잉여가치라면 안심하고 착취할 수 있죠 사회에 좋은 건강한 민중 희망농장","en":"Can the ruled be organic, too? Raising the masses organically here at home is a fresh challenge every day. Factory farming made the conventional subject class highly antisocial and prone to disease, causing considerable harm to the ruling class. I wanna kill everyone, then die. Here at Hope Farm we practice antibiotic-free husbandry with the welfare of the masses in mind. We raise a resilient subject class with excellent focus and outstanding performance on the job. It’s okay.. It’s okay.. Pat pat With surplus value this healthy, you can exploit it with peace of mind. Healthy masses. Good for society. Hope Farm","ja":"支配される側も有機で育てられる？ 国内で有機栽培の民衆を育てるのは毎日が挑戦の連続です 従来の被支配階級は工場式畜産の過程で反社会性が高まり、病気への抵抗力が低下し、支配階級に多大な被害を与えてきましたが、 みんな殺して死にたい 私たち希望農場では抗生物質を使わない民衆福祉に配慮した畜産で、回復力が高く、仕事への集中力と業務遂行能力に優れた被支配階級を育てています 大丈夫…大丈夫… トントン こんなに健全な剰余価値なら安心して搾取できますね 社会にいい健康な民衆 希望農場","zh-Hans":"被统治阶级也能有机养殖吗？ 在国内培育有机民众，每天都要面对接连不断的挑战 以往的被统治阶级在工厂化养殖过程中染上了严重的反社会倾向，抗病能力低下，给统治阶级造成了很大的损失。 想把所有人都杀了再死 而我们希望农场实行不使用抗生素的民众福利养殖，培育出恢复力强、工作专注度和执行力都很出色的被统治阶级 没事的……没事的…… 拍拍 这么健康的剩余价值，剥削起来也放心 有益社会的健康民众 希望农场","zh-Hant":"被統治階級也能有機飼養嗎？ 在國內培育有機民眾，每天都要面對接連不斷的挑戰 以往的被統治階級在工廠化飼養過程中染上了嚴重的反社會傾向，抗病能力低下，給統治階級造成了很大的損失。 想把所有人都殺了再死 而我們希望農場採用不使用抗生素的民眾福利飼養法，培育出恢復力強、工作專注度和執行力都很出色的被統治階級 沒事的……沒事的…… 拍拍 這麼健康的剩餘價值，剝削起來也放心 有益社會的健康民眾 希望農場"},
    "mask": "masks/1185.png",
    "lines": [
      {"x":162,"y":186,"width":220,"size":30,"align":"middle","weight":700,"en":"Can the ruled","ja":"支配される側も","zh-Hans":"被统治阶级","zh-Hant":"被統治階級"},
      {"x":277,"y":235,"width":279,"size":30,"align":"middle","weight":700,"en":"be organic, too?","ja":"有機で育てられる？","zh-Hans":"也能有机养殖吗？","zh-Hant":"也能有機飼養嗎？"},
      {"x":26,"y":400,"width":410,"size":25,"en":"Raising the masses organically here at home\nis a fresh challenge every day.","ja":"国内で有機栽培の民衆を育てるのは\n毎日が挑戦の連続です","zh-Hans":"在国内培育有机民众，\n每天都要面对接连不断的挑战","zh-Hant":"在國內培育有機民眾，\n每天都要面對接連不斷的挑戰"},
      {"x":465,"y":174,"width":411,"size":22,"en":"Factory farming made the conventional subject\nclass highly antisocial and prone to disease,\ncausing considerable harm to the ruling class.","ja":"従来の被支配階級は工場式畜産の過程で\n反社会性が高まり、病気への抵抗力が低下し、\n支配階級に多大な被害を与えてきましたが、","zh-Hans":"以往的被统治阶级在工厂化养殖过程中\n染上了严重的反社会倾向，抗病能力低下，\n给统治阶级造成了很大的损失。","zh-Hant":"以往的被統治階級在工廠化飼養過程中\n染上了嚴重的反社會傾向，抗病能力低下，\n給統治階級造成了很大的損失。"},
      {"x":816,"y":301,"width":103,"size":18,"align":"middle","en":"I wanna kill\neveryone,\nthen die.","ja":"みんな殺して\n死にたい","zh-Hans":"想把所有人\n都杀了再死","zh-Hant":"想把所有人\n都殺了再死"},
      {"x":27,"y":485,"width":410,"size":23,"en":"Here at Hope Farm we practice antibiotic-free\nhusbandry with the welfare of the masses in\nmind. We raise a resilient subject class with\nexcellent focus and outstanding performance\non the job.","ja":"私たち希望農場では抗生物質を使わない\n民衆福祉に配慮した畜産で、回復力が高く、\n仕事への集中力と業務遂行能力に優れた\n被支配階級を育てています","zh-Hans":"而我们希望农场实行不使用抗生素的\n民众福利养殖，培育出恢复力强、\n工作专注度和执行力都很出色的\n被统治阶级","zh-Hant":"而我們希望農場採用不使用抗生素的\n民眾福利飼養法，培育出恢復力強、\n工作專注度和執行力都很出色的\n被統治階級"},
      {"x":370,"y":652,"width":93,"size":22,"align":"middle","en":"It’s okay..\nIt’s okay..","ja":"大丈夫…\n大丈夫…","zh-Hans":"没事的……\n没事的……","zh-Hant":"沒事的……\n沒事的……"},
      {"x":98,"y":731,"width":75,"size":18,"angle":-24,"en":"Pat pat","ja":"トントン","zh-Hans":"拍拍","zh-Hant":"拍拍"},
      {"x":466,"y":485,"width":408,"size":24,"en":"With surplus value this healthy,\nyou can exploit it with peace of mind.","ja":"こんなに健全な剰余価値なら\n安心して搾取できますね","zh-Hans":"这么健康的剩余价值，\n剥削起来也放心","zh-Hant":"這麼健康的剩餘價值，\n剝削起來也放心"},
      {"x":787,"y":653,"width":167,"size":24,"align":"middle","en":"Healthy masses.\nGood for society.","ja":"社会にいい\n健康な民衆","zh-Hans":"有益社会的\n健康民众","zh-Hant":"有益社會的\n健康民眾"},
      {"x":814,"y":736,"width":119,"size":25,"align":"middle","weight":700,"en":"Hope Farm","ja":"希望農場","zh-Hans":"希望农场","zh-Hant":"希望農場"}
    ]
  },
  "0595": {
    "height": 900,
    "original": "제가 그리는 만화를 부정적으로 보시는 분들이 많습니다 하지만 사실 제 거의 모든 만화에는 생략된 마지막컷이 있다는 걸 아실까요 전 비록 우울하고 폭력적이지만 그럼에도 마지막엔 꿈과 희망을 얘기하고 싶었습니다... 하지만 힘내자...! But let's work hard. #감성 #공감 #힐링 #그림 #글 #낙서 #만화 #일러스트 #일상 #웹툰 #cartoon #다섯컷만화 #5컷만화 #art #sketch #doodle #drawing 앞으로 모든 만화의 마지막에선 이 컷을 떠올려주세요 <<생략된 마지막컷>>",
    "transcript": {"ko":"제가 그리는 만화를 부정적으로 보시는 분들이 많습니다 하지만 사실 제 거의 모든 만화에는 생략된 마지막컷이 있다는 걸 아실까요 전 비록 우울하고 폭력적이지만 그럼에도 마지막엔 꿈과 희망을 얘기하고 싶었습니다... 하지만 힘내자...! But let's work hard. #감성 #공감 #힐링 #그림 #글 #낙서 #만화 #일러스트 #일상 #웹툰 #cartoon #다섯컷만화 #5컷만화 #art #sketch #doodle #drawing 앞으로 모든 만화의 마지막에선 이 컷을 떠올려주세요 <<생략된 마지막컷>>","en":"A lot of people take a dim view of my comics. But did you know that in almost every comic I draw, I leave out the last panel? Depressed and violent as I am, I still wanted to talk about hopes and dreams at the end… But hang in there…! But let's work hard. #feels #relatable #healing #pictures #writing #scribbles #comics #illustration #dailylife #webtoon #cartoon #fivepanelcomic #5panelcomic #art #sketch #doodle #drawing From now on, picture this panel at the end of every comic. <<The Missing Last Panel>>","ja":"私のマンガを否定的に見る方は大勢いらっしゃいます。でも 実は私のマンガのほとんどに、省略された最後の一コマがあるのをご存じですか 私は陰気で暴力的ですが、それでも最後には夢と希望を語りたかったのです… でも頑張ろう…！ But let's work hard. #感性 #共感 #癒し #絵 #文章 #落書き #マンガ#イラスト #日常 #ウェブトゥーン #cartoon #五コマ漫画#5コマ漫画 #art #sketch #doodle #drawing これからはどのマンガの最後にもこのコマを思い浮かべてください <<省略された最後のコマ>>","zh-Hans":"很多人对我画的漫画持负面看法。可是 你们知道吗？其实我几乎每一篇漫画都省略了最后一格 我虽然消沉又暴力，但即便如此，最后还是想谈谈梦想和希望…… 但还是要加油…！ But let's work hard. #感性 #共鸣 #治愈 #画 #文字 #涂鸦 #漫画#插画 #日常 #网漫 #cartoon #五格漫画#5格漫画 #art #sketch #doodle #drawing 今后每篇漫画的结尾，请大家都想象一下这一格 <<被省略的最后一格>>","zh-Hant":"很多人對我畫的漫畫持負面看法。可是 你們知道嗎？其實我幾乎每一篇漫畫都省略了最後一格 我雖然消沉又暴力，但即便如此，最後還是想談談夢想和希望…… 但還是要加油…！ But let's work hard. #感性 #共鳴 #療癒 #畫 #文字 #塗鴉 #漫畫#插畫 #日常 #網漫 #cartoon #五格漫畫#5格漫畫 #art #sketch #doodle #drawing 今後每篇漫畫的結尾，請大家都想像一下這一格 <<被省略的最後一格>>"},
    "mask": "masks/0595.png",
    "lines": [
      {"x":26,"y":177,"width":409,"size":25,"en":"A lot of people take a dim view of\nmy comics. But","ja":"私のマンガを否定的に見る方は\n大勢いらっしゃいます。でも","zh-Hans":"很多人对我画的漫画持负面看法。可是","zh-Hant":"很多人對我畫的漫畫持負面看法。可是"},
      {"x":465,"y":177,"width":410,"size":24,"en":"did you know that in almost every comic\nI draw, I leave out the last panel?","ja":"実は私のマンガのほとんどに、省略された\n最後の一コマがあるのをご存じですか","zh-Hans":"你们知道吗？其实我几乎每一篇漫画\n都省略了最后一格","zh-Hant":"你們知道嗎？其實我幾乎每一篇漫畫\n都省略了最後一格"},
      {"x":27,"y":482,"width":409,"size":22,"en":"Depressed and violent as I am, I still wanted\nto talk about hopes and dreams at the end…","ja":"私は陰気で暴力的ですが、それでも最後には\n夢と希望を語りたかったのです…","zh-Hans":"我虽然消沉又暴力，但即便如此，\n最后还是想谈谈梦想和希望……","zh-Hant":"我雖然消沉又暴力，但即便如此，\n最後還是想談談夢想和希望……"},
      {"x":670,"y":506,"width":409,"size":45,"weight":700,"align":"middle","en":"But hang in there…!","ja":"でも頑張ろう…！","zh-Hans":"但还是要加油…！","zh-Hant":"但還是要加油…！"},
      {"x":464,"y":688,"width":413,"size":20,"en":"#feels #relatable #healing #pictures #writing #scribbles\n#comics #illustration #dailylife #webtoon #cartoon\n#fivepanelcomic #5panelcomic #art #sketch #doodle #drawing","ja":"#感性 #共感 #癒し #絵 #文章 #落書き #マンガ\n#イラスト #日常 #ウェブトゥーン #cartoon #五コマ漫画\n#5コマ漫画 #art #sketch #doodle #drawing","zh-Hans":"#感性 #共鸣 #治愈 #画 #文字 #涂鸦 #漫画\n#插画 #日常 #网漫 #cartoon #五格漫画\n#5格漫画 #art #sketch #doodle #drawing","zh-Hant":"#感性 #共鳴 #療癒 #畫 #文字 #塗鴉 #漫畫\n#插畫 #日常 #網漫 #cartoon #五格漫畫\n#5格漫畫 #art #sketch #doodle #drawing"},
      {"x":147,"y":775,"width":261,"size":19,"en":"From now on, picture this panel\nat the end of every comic.","ja":"これからはどのマンガの最後にも\nこのコマを思い浮かべてください","zh-Hans":"今后每篇漫画的结尾，\n请大家都想象一下这一格","zh-Hant":"今後每篇漫畫的結尾，\n請大家都想像一下這一格"},
      {"x":525,"y":794,"width":344,"size":29,"weight":700,"en":"<<The Missing Last Panel>>","ja":"<<省略された最後のコマ>>","zh-Hans":"<<被省略的最后一格>>","zh-Hant":"<<被省略的最後一格>>"}
    ]
  },
  "0395": {
    "height": 1611,
    "original": "물렁한 망치 이건 물렁한 망치야 이 망치는 기능을 상실함으로써 무언가의 목적을 위한 도구가 아닌 망치 그 자체로서 존재하게 되었지 그렇게 이 망치는 작품이 된 거야 글쎄 여전히 망치는 너의 창작을 위한 도구로 사용됐잖아 쓸모를 잃고 불구가 되어야 비로소 그 자체로서 존재하게 된다라... 빵— 깩 봐, 뇌가 없는 몸이야 뇌를 파괴함으로써 몸은 더 이상 뇌의 도구가 아니라 몸 그 자체로서 존재하게 되었어 알았다!! 인간이 도구로 취급을 당하는 현대사회의 병폐를 지적하기 위한 의도구나! 빵— 깩",
    "transcript": {"ko":"물렁한 망치 이건 물렁한 망치야 이 망치는 기능을 상실함으로써 무언가의 목적을 위한 도구가 아닌 망치 그 자체로서 존재하게 되었지 그렇게 이 망치는 작품이 된 거야 글쎄 여전히 망치는 너의 창작을 위한 도구로 사용됐잖아 쓸모를 잃고 불구가 되어야 비로소 그 자체로서 존재하게 된다라... 빵— 깩 봐, 뇌가 없는 몸이야 뇌를 파괴함으로써 몸은 더 이상 뇌의 도구가 아니라 몸 그 자체로서 존재하게 되었어 알았다!! 인간이 도구로 취급을 당하는 현대사회의 병폐를 지적하기 위한 의도구나! 빵— 깩","en":"The Squishy Hammer This is a squishy hammer. By losing its function, this hammer ceased to be a tool for some purpose and came to exist as a hammer in its own right. That’s how it became a work of art. I dunno. You still used the hammer as a tool to make your art. So only once you’re useless and crippled can you exist in your own right… BANG— Ack Look. A body without a brain. Now that I’ve destroyed the brain, the body is no longer its tool. It exists as a body in its own right. I get it!! You’re pointing out what’s wrong with modern society, the way it treats people as tools! BANG— Ack","ja":"ふにゃふにゃのハンマー これはふにゃふにゃのハンマーだ 機能を失うことで、このハンマーは何かのための道具ではなく、ハンマーそのものとして存在するようになった こうしてこれは芸術作品になったんだ でも君はやっぱりそのハンマーを創作の道具に使ったじゃないか 役に立たなくなって、かたわになって初めて、それ自体として存在できるのか… バンッ ギャッ ほら、脳のない体だよ 脳を壊すことで、体はもう脳の道具ではなく、体そのものとして存在するようになったんだ わかったぞ！！ 人間が道具扱いされる現代社会の病弊を指摘するのが狙いなんだな！ バンッ ギャッ","zh-Hans":"软绵绵的锤子 这是一把软绵绵的锤子 失去了功能，这把锤子就不再是为了某种目的而使用的工具，而是作为锤子本身而存在了 就这样，这把锤子成了一件艺术品 是吗？你不还是把这锤子当成了创作的工具吗 得先没了用处，成了残废，才能作为自身而存在啊…… 砰—— 呃 看，是一具没有大脑的身体 大脑被破坏了，身体就不再是大脑的工具，而是作为身体本身而存在了 我懂了！！你是想指出现代社会把人当工具使的弊病吧！ 砰—— 呃","zh-Hant":"軟綿綿的錘子 這是一把軟綿綿的錘子 失去了功能，這把錘子就不再是為了某種目的而使用的工具，而是作為錘子本身而存在了 就這樣，這把錘子成了一件藝術品 是嗎？你不還是把這錘子當成了創作的工具嗎 得先沒了用處，成了殘廢，才能作為自身而存在啊…… 砰—— 呃 看，是一具沒有大腦的身體 大腦被破壞了，身體就不再是大腦的工具，而是作為身體本身而存在了 我懂了！！你是想指出現代社會把人當工具使的弊病吧！ 砰—— 呃"},
    "mask": "masks/0395.png",
    "lines": [
      {"x":855,"y":40,"width":625,"size":40,"align":"end","weight":700,"en":"The Squishy Hammer","ja":"ふにゃふにゃのハンマー","zh-Hans":"软绵绵的锤子","zh-Hant":"軟綿綿的錘子"},
      {"x":22,"y":80,"width":365,"size":26,"en":"This is a squishy hammer.","ja":"これはふにゃふにゃのハンマーだ","zh-Hans":"这是一把软绵绵的锤子","zh-Hant":"這是一把軟綿綿的錘子"},
      {"x":464,"y":79,"width":411,"size":24,"en":"By losing its function, this hammer ceased\nto be a tool for some purpose and came to\nexist as a hammer in its own right.","ja":"機能を失うことで、このハンマーは\n何かのための道具ではなく、ハンマー\nそのものとして存在するようになった","zh-Hans":"失去了功能，这把锤子就不再是\n为了某种目的而使用的工具，\n而是作为锤子本身而存在了","zh-Hant":"失去了功能，這把錘子就不再是\n為了某種目的而使用的工具，\n而是作為錘子本身而存在了"},
      {"x":22,"y":392,"width":180,"size":23,"en":"That’s how it\nbecame a work\nof art.","ja":"こうしてこれは\n芸術作品に\nなったんだ","zh-Hans":"就这样，这把\n锤子成了一件\n艺术品","zh-Hant":"就這樣，這把\n錘子成了一件\n藝術品"},
      {"x":465,"y":393,"width":410,"size":24,"en":"I dunno. You still used the hammer\nas a tool to make your art.","ja":"でも君はやっぱりそのハンマーを\n創作の道具に使ったじゃないか","zh-Hans":"是吗？你不还是把这锤子\n当成了创作的工具吗","zh-Hant":"是嗎？你不還是把這錘子\n當成了創作的工具嗎"},
      {"x":25,"y":702,"width":411,"size":23,"en":"So only once you’re useless and crippled\ncan you exist in your own right…","ja":"役に立たなくなって、かたわになって\n初めて、それ自体として存在できるのか…","zh-Hans":"得先没了用处，成了残废，\n才能作为自身而存在啊……","zh-Hant":"得先沒了用處，成了殘廢，\n才能作為自身而存在啊……"},
      {"x":546,"y":757,"width":152,"size":44,"weight":700,"angle":-19,"en":"BANG—","ja":"バンッ","zh-Hans":"砰——","zh-Hant":"砰——"},
      {"x":578,"y":906,"width":75,"size":32,"align":"end","weight":700,"en":"Ack","ja":"ギャッ","zh-Hans":"呃","zh-Hant":"呃"},
      {"x":24,"y":1021,"width":410,"size":26,"en":"Look. A body without a brain.","ja":"ほら、脳のない体だよ","zh-Hans":"看，是一具没有大脑的身体","zh-Hant":"看，是一具沒有大腦的身體"},
      {"x":464,"y":1017,"width":411,"size":24,"en":"Now that I’ve destroyed the brain, the body\nis no longer its tool. It exists as a body\nin its own right.","ja":"脳を壊すことで、体はもう脳の道具では\nなく、体そのものとして存在するように\nなったんだ","zh-Hans":"大脑被破坏了，身体就不再是\n大脑的工具，而是作为身体本身\n而存在了","zh-Hant":"大腦被破壞了，身體就不再是\n大腦的工具，而是作為身體本身\n而存在了"},
      {"x":21,"y":1321,"width":413,"size":22,"en":"I get it!! You’re pointing out what’s wrong\nwith modern society, the way it treats people\nas tools!","ja":"わかったぞ！！ 人間が道具扱いされる\n現代社会の病弊を指摘するのが狙い\nなんだな！","zh-Hans":"我懂了！！你是想指出现代社会\n把人当工具使的弊病吧！","zh-Hant":"我懂了！！你是想指出現代社會\n把人當工具使的弊病吧！"},
      {"x":546,"y":1378,"width":152,"size":44,"weight":700,"angle":-19,"en":"BANG—","ja":"バンッ","zh-Hans":"砰——","zh-Hant":"砰——"},
      {"x":578,"y":1527,"width":75,"size":32,"align":"end","weight":700,"en":"Ack","ja":"ギャッ","zh-Hans":"呃","zh-Hant":"呃"}
    ]
  },
  "0485": {
    "height": 900,
    "original": "바흐친의 카니발 이론을 통해서 본 한국의 불행배틀 문화 불행배틀은 거꾸로 된 삶이다. 싸움 공간에서는 뒤집힌 논리가 상식을 제압한다. VS 순탄한 인생은 패배하고 망한 사람이 승리한다. 화목한 가정은 조롱당하고 파탄난 가정이 존경 받는다. 여기서 일관적으로 강조되는 것은 경계 위를 살아가고, 경계를 교란하는 탈규정적 힘이다. 민중은 “개념과 범주를 끊임없이 이탈하는 원심적 운동을 통해 의미화되는 것”이다. 씨발아 니가 더 부럽다고! 뭐 씨발 좆까지마 니가 더 부러워!!!!",
    "transcript": {"ko":"바흐친의 카니발 이론을 통해서 본 한국의 불행배틀 문화 불행배틀은 거꾸로 된 삶이다. 싸움 공간에서는 뒤집힌 논리가 상식을 제압한다. VS 순탄한 인생은 패배하고 망한 사람이 승리한다. 화목한 가정은 조롱당하고 파탄난 가정이 존경 받는다. 여기서 일관적으로 강조되는 것은 경계 위를 살아가고, 경계를 교란하는 탈규정적 힘이다. 민중은 “개념과 범주를 끊임없이 이탈하는 원심적 운동을 통해 의미화되는 것”이다. 씨발아 니가 더 부럽다고! 뭐 씨발 좆까지마 니가 더 부러워!!!!","en":"Korea’s Misery Battles Through the Lens of Bakhtin’s Theory of Carnival A misery battle is life turned upside down. In the arena, inverted logic overpowers common sense. VS An easy life loses. A ruined one wins. Happy families are mocked. Broken homes command respect. The constant emphasis here is on a force that defies definition, living on boundaries and disrupting them. “The people” take on meaning “through a centrifugal motion that continually escapes concepts and categories.” I envy YOU more, you fuck! The fuck? Bullshit! I envy YOU more!!!!","ja":"バフチンのカーニバル論から見た韓国の不幸バトル文化 不幸バトルとは逆さまの生だ。闘いの場では逆転した論理が常識をねじ伏せる。 VS 順風満帆な人生は負け、破滅した者が勝つ。円満な家庭は嘲笑され、崩壊した家庭は尊敬を集める。 ここで一貫して強調されるのは、境界の上を生き、境界をかき乱す、規定を逃れる力である。 民衆とは「概念や範疇から絶えず逸脱する遠心的な運動を通じて意味を与えられるもの」である。 バカ野郎、俺こそお前が羨ましい！ は？ ざけんな、俺こそお前が羨ましいわ！！！！","zh-Hans":"从巴赫金的狂欢化理论看韩国的比惨文化 比惨，就是颠倒过来的生活。在赛场上，倒置的逻辑压倒了常识。 VS 人生顺遂的落败，过得一塌糊涂的获胜。和睦的家庭被嘲笑，破碎的家庭受人尊敬。 这里始终强调的是一种摆脱界定的力量，它活在边界上，又扰乱边界。 民众是“通过不断脱离概念和范畴的离心运动而获得意义的存在”。 妈的，我才更羡慕你呢！ 放你妈的屁！我才更羡慕你！！！！","zh-Hant":"從巴赫汀的狂歡化理論看韓國的比慘文化 比慘，就是顛倒過來的生活。在賽場上，倒置的邏輯壓倒了常識。 VS 人生順遂的落敗，過得一塌糊塗的獲勝。和睦的家庭被嘲笑，破碎的家庭受人尊敬。 這裡始終強調的是一種擺脫界定的力量，它活在邊界上，又擾亂邊界。 民眾是「透過不斷脫離概念和範疇的離心運動而獲得意義的存在」。 幹，我才更羨慕你啦！ 放你媽的屁！我才更羨慕你！！！！"},
    "mask": "masks/0485.png",
    "lines": [
      {"x":20,"y":144,"width":860,"size":34,"weight":700,"en":"Korea’s Misery Battles Through the Lens of Bakhtin’s Theory of Carnival","ja":"バフチンのカーニバル論から見た韓国の不幸バトル文化","zh-Hans":"从巴赫金的狂欢化理论看韩国的比惨文化","zh-Hant":"從巴赫汀的狂歡化理論看韓國的比慘文化"},
      {"x":26,"y":183,"width":410,"size":22,"en":"A misery battle is life turned upside down.\nIn the arena, inverted logic overpowers\ncommon sense.","ja":"不幸バトルとは逆さまの生だ。\n闘いの場では逆転した論理が常識を\nねじ伏せる。","zh-Hans":"比惨，就是颠倒过来的生活。\n在赛场上，倒置的逻辑压倒了常识。","zh-Hant":"比慘，就是顛倒過來的生活。\n在賽場上，倒置的邏輯壓倒了常識。"},
      {"x":464,"y":183,"width":412,"size":22,"en":"An easy life loses. A ruined one wins.\nHappy families are mocked. Broken homes\ncommand respect.","ja":"順風満帆な人生は負け、破滅した者が勝つ。\n円満な家庭は嘲笑され、崩壊した家庭は\n尊敬を集める。","zh-Hans":"人生顺遂的落败，过得一塌糊涂的获胜。\n和睦的家庭被嘲笑，破碎的家庭受人尊敬。","zh-Hant":"人生順遂的落敗，過得一塌糊塗的獲勝。\n和睦的家庭被嘲笑，破碎的家庭受人尊敬。"},
      {"x":26,"y":494,"width":398,"size":22,"en":"The constant emphasis here is on a force\nthat defies definition, living on boundaries\nand disrupting them.","ja":"ここで一貫して強調されるのは、境界の上を\n生き、境界をかき乱す、規定を逃れる\n力である。","zh-Hans":"这里始终强调的是一种摆脱界定的力量，\n它活在边界上，又扰乱边界。","zh-Hant":"這裡始終強調的是一種擺脫界定的力量，\n它活在邊界上，又擾亂邊界。"},
      {"x":465,"y":490,"width":411,"size":21,"en":"“The people” take on meaning “through a\ncentrifugal motion that continually escapes\nconcepts and categories.”","ja":"民衆とは「概念や範疇から絶えず逸脱する\n遠心的な運動を通じて意味を与えられる\nもの」である。","zh-Hans":"民众是“通过不断脱离概念和范畴的\n离心运动而获得意义的存在”。","zh-Hant":"民眾是「透過不斷脫離概念和範疇的\n離心運動而獲得意義的存在」。"},
      {"x":587,"y":575,"width":118,"size":17,"en":"I envy YOU more,\nyou fuck!","ja":"バカ野郎、俺こそ\nお前が羨ましい！","zh-Hans":"妈的，我才更\n羡慕你呢！","zh-Hant":"幹，我才更\n羨慕你啦！"},
      {"x":877,"y":575,"width":151,"size":17,"align":"end","en":"The fuck? Bullshit!\nI envy YOU more!!!!","ja":"は？ ざけんな、俺こそ\nお前が羨ましいわ！！！！","zh-Hans":"放你妈的屁！\n我才更羡慕你！！！！","zh-Hant":"放你媽的屁！\n我才更羨慕你！！！！"}
    ]
  },
  "1144": {
    "height": 900,
    "original": "미니멀리즘(minimalism) 성장기 가정 내에서 건강한 관계를 맺는 법을 배우지 못하고 망가진 애착구조와 함께 성장한 사람은 산업사회 이후 상품들의 홍수 속에서 자신을 둘러싼 물건들과의 관계 맺기에도 실패하기 마련이다 이때 건강한 관계 구축을 위한 노력을 포기하고 차라리 그냥 몽땅 버려서 회피하기를 택하는 라이프스타일을 뜻하는 말로, 인류 정신건강의 암흑기라 불리는 21세기 초 유행했다 문제를 마주했을 때 외면하고 회피하는 이런 태도는 삶에 전반적인 영향을 끼쳐 지구생태계 파괴에도 상당 부분 일조한 것으로 평가된다",
    "transcript": {"ko":"미니멀리즘(minimalism) 성장기 가정 내에서 건강한 관계를 맺는 법을 배우지 못하고 망가진 애착구조와 함께 성장한 사람은 산업사회 이후 상품들의 홍수 속에서 자신을 둘러싼 물건들과의 관계 맺기에도 실패하기 마련이다 이때 건강한 관계 구축을 위한 노력을 포기하고 차라리 그냥 몽땅 버려서 회피하기를 택하는 라이프스타일을 뜻하는 말로, 인류 정신건강의 암흑기라 불리는 21세기 초 유행했다 문제를 마주했을 때 외면하고 회피하는 이런 태도는 삶에 전반적인 영향을 끼쳐 지구생태계 파괴에도 상당 부분 일조한 것으로 평가된다","en":"Minimalism People who grow up with damaged attachment patterns, never having learned at home how to form healthy relationships, inevitably fail to bond with the things around them, too, amid the flood of goods that came with industrial society. The term describes a lifestyle of giving up on building healthy relationships and opting to dodge the issue by simply throwing it all out. It caught on in the early 21st century, known as the dark ages of human mental health. This habit of looking away and dodging problems is thought to have spread to all areas of life and contributed significantly to the destruction of Earth’s ecosystems.","ja":"ミニマリズム（minimalism） 家庭で健全な関係の結び方を学べず、愛着の構造が壊れたまま育った人は、 産業社会の到来以来、商品の洪水の中で身の回りの物とも関係を結ぶことに失敗しがちだ。 そこで健全な関係を築く努力を諦め、いっそ全部捨てて逃げる生き方を指す言葉。人類の精神衛生の暗黒時代と呼ばれる21世紀初頭に流行した。 問題に直面すると目をそらして逃げるこの態度は、生活全般に影響を及ぼし、地球の生態系の破壊にも大いに貢献したと評価されている。","zh-Hans":"极简主义（minimalism） 在家里没能学会如何建立健康的关系，带着受损的依恋模式长大的人， 在工业社会以来的商品洪流中，往往也无法和身边的物品建立关系。 这个词指的就是一种放弃建立健康关系的努力，干脆把东西全扔了来逃避的生活方式。它曾风靡21世纪初，那是公认的人类心理健康的黑暗时代。 据评价，这种遇到问题就视而不见、一味逃避的态度影响了生活的方方面面，也为破坏地球生态系统作出了不小的贡献。","zh-Hant":"極簡主義（minimalism） 在家裡沒能學會如何建立健康的關係，帶著受損的依附模式長大的人， 在工業社會以來的商品洪流中，往往也無法和身邊的物品建立關係。 這個詞指的就是一種放棄建立健康關係的努力，乾脆把東西全丟了來逃避的生活方式。它曾風靡21世紀初，那是公認的人類心理健康的黑暗時代。 據評估，這種遇到問題就視而不見、一味逃避的態度影響了生活的方方面面，也為破壞地球生態系作出了不小的貢獻。"},
    "mask": "masks/1144.png",
    "lines": [
      {"x":18,"y":121,"width":710,"size":37,"weight":700,"en":"Minimalism","ja":"ミニマリズム（minimalism）","zh-Hans":"极简主义（minimalism）","zh-Hant":"極簡主義（minimalism）"},
      {"x":26,"y":159,"width":408,"size":22,"en":"People who grow up with damaged attachment\npatterns, never having learned at home how\nto form healthy relationships,","ja":"家庭で健全な関係の結び方を学べず、\n愛着の構造が壊れたまま育った人は、","zh-Hans":"在家里没能学会如何建立健康的关系，\n带着受损的依恋模式长大的人，","zh-Hant":"在家裡沒能學會如何建立健康的關係，\n帶著受損的依附模式長大的人，"},
      {"x":466,"y":158,"width":409,"size":21,"en":"inevitably fail to bond with the things\naround them, too, amid the flood of goods\nthat came with industrial society.","ja":"産業社会の到来以来、商品の洪水の中で\n身の回りの物とも関係を結ぶことに\n失敗しがちだ。","zh-Hans":"在工业社会以来的商品洪流中，\n往往也无法和身边的物品建立关系。","zh-Hant":"在工業社會以來的商品洪流中，\n往往也無法和身邊的物品建立關係。"},
      {"x":27,"y":468,"width":409,"size":21,"en":"The term describes a lifestyle of giving up on\nbuilding healthy relationships and opting to\ndodge the issue by simply throwing it all out.\nIt caught on in the early 21st century, known\nas the dark ages of human mental health.","ja":"そこで健全な関係を築く努力を諦め、いっそ\n全部捨てて逃げる生き方を指す言葉。\n人類の精神衛生の暗黒時代と呼ばれる\n21世紀初頭に流行した。","zh-Hans":"这个词指的就是一种放弃建立健康关系的\n努力，干脆把东西全扔了来逃避的生活方式。\n它曾风靡21世纪初，那是公认的\n人类心理健康的黑暗时代。","zh-Hant":"這個詞指的就是一種放棄建立健康關係的\n努力，乾脆把東西全丟了來逃避的生活方式。\n它曾風靡21世紀初，那是公認的\n人類心理健康的黑暗時代。"},
      {"x":464,"y":470,"width":410,"size":22,"en":"This habit of looking away and dodging\nproblems is thought to have spread to all\nareas of life and contributed significantly\nto the destruction of Earth’s ecosystems.","ja":"問題に直面すると目をそらして逃げるこの\n態度は、生活全般に影響を及ぼし、\n地球の生態系の破壊にも大いに貢献したと\n評価されている。","zh-Hans":"据评价，这种遇到问题就视而不见、\n一味逃避的态度影响了生活的方方面面，\n也为破坏地球生态系统作出了不小的贡献。","zh-Hant":"據評估，這種遇到問題就視而不見、\n一味逃避的態度影響了生活的方方面面，\n也為破壞地球生態系作出了不小的貢獻。"}
    ]
  },
  "1159": {
    "height": 900,
    "original": "지구에서 신이 내린 소중한 가치들을 마음에 보존하는 역할을 맡은 존재들을 \"머릿속이 꽃밭인 사람\"이라고 불렀는데 머릿속이 신성한 영역이었기 때문에 세상 물정에는 무지했지만 그들은 인간 사이에서 지내며 인류의 악함을 중화시켜주었어요 사람은 모두 소중해 인생은 아름다워 아니 근데 이 인간놈들은 그 은혜도 모르고 그들을 너무 증오해서 음해하고 조롱하기 일쑤였지 뭐예요 그런...! 썩을 놈들...!!! 그래서 우리 조상들이 그 희망이 없는 생명체들을 그냥 멸살해버렸답니다 짝짝짝 휘익~휙! 우리 조상 잘한다!",
    "transcript": {"ko":"지구에서 신이 내린 소중한 가치들을 마음에 보존하는 역할을 맡은 존재들을 \"머릿속이 꽃밭인 사람\"이라고 불렀는데 머릿속이 신성한 영역이었기 때문에 세상 물정에는 무지했지만 그들은 인간 사이에서 지내며 인류의 악함을 중화시켜주었어요 사람은 모두 소중해 인생은 아름다워 아니 근데 이 인간놈들은 그 은혜도 모르고 그들을 너무 증오해서 음해하고 조롱하기 일쑤였지 뭐예요 그런...! 썩을 놈들...!!! 그래서 우리 조상들이 그 희망이 없는 생명체들을 그냥 멸살해버렸답니다 짝짝짝 휘익~휙! 우리 조상 잘한다!","en":"On Earth, those entrusted with keeping God’s precious values safe in their hearts were called “people with flower gardens in their heads.” Their minds were sacred ground, so they knew nothing of the ways of the world. But living among humans, they neutralized the evil in humankind. Everyone matters. Life is beautiful. But wouldn’t you know it, those ungrateful human bastards hated them so much they’d slander and ridicule them all the time. Those…! Bastards…!!! So our ancestors simply wiped out those hopeless creatures. Clap clap clap Wheeet! Way to go, ancestors!","ja":"地球で神様が授けた大切な価値を心に守り続ける役目の者たちは「頭の中がお花畑の人」と呼ばれていました。 頭の中が神聖な領域なので世間知らずでしたが、人間に交じって暮らしながら人類の邪悪さを中和してくれていたのです。 誰もが大切な存在だよ 人生は美しい ところがこの人間どもときたら、恩も知らず彼らをひどく憎んでは、しょっちゅう中傷したり笑いものにしたりしたんですよ。 なんて…！クソ野郎ども…！！！ そこで私たちのご先祖様は、あの救いようのない生き物を皆殺しにしてしまいました。 パチパチパチ ヒューッ！ ご先祖様、やるじゃん！","zh-Hans":"在地球上，那些负责把神赐予的珍贵价值守护在心里的人，被称为“脑子里有座花园的人”。 因为脑子里是片圣地，他们不谙世事，却生活在人类当中，帮忙中和了人类的邪恶。 每个人都很宝贵 人生真美好 可你们猜怎么着？这帮人类不知感恩，还恨透了他们，动不动就诋毁、嘲笑他们。 这群……！混蛋……！！！ 于是，我们的祖先就干脆把那些无可救药的生物统统消灭了。 啪啪啪 咻～咻！ 咱们祖先干得好！","zh-Hant":"在地球上，那些負責把神賜予的珍貴價值守護在心裡的人，被稱為「腦子裡有座花園的人」。 因為腦子裡是片聖地，他們不諳世事，卻生活在人類當中，幫忙中和了人類的邪惡。 每個人都很寶貴 人生真美好 可你們猜怎麼著？這幫人類不知感恩，還恨透了他們，動不動就詆毀、嘲笑他們。 這群……！混蛋……！！！ 於是，我們的祖先就乾脆把那些無可救藥的生物統統消滅了。 啪啪啪 咻～咻！ 咱們祖先幹得好！"},
    "mask": "masks/1159.png",
    "lines": [
      {"x":28,"y":185,"width":408,"size":22,"en":"On Earth, those entrusted with keeping God’s\nprecious values safe in their hearts\nwere called “people with flower gardens\nin their heads.”","ja":"地球で神様が授けた大切な価値を心に\n守り続ける役目の者たちは「頭の中が\nお花畑の人」と呼ばれていました。","zh-Hans":"在地球上，那些负责把神赐予的珍贵价值\n守护在心里的人，被称为\n“脑子里有座花园的人”。","zh-Hant":"在地球上，那些負責把神賜予的珍貴價值\n守護在心裡的人，被稱為\n「腦子裡有座花園的人」。"},
      {"x":465,"y":186,"width":410,"size":22,"en":"Their minds were sacred ground, so they knew\nnothing of the ways of the world. But living\namong humans, they neutralized the evil\nin humankind.","ja":"頭の中が神聖な領域なので世間知らず\nでしたが、人間に交じって暮らしながら\n人類の邪悪さを中和してくれていたのです。","zh-Hans":"因为脑子里是片圣地，他们不谙世事，\n却生活在人类当中，帮忙中和了\n人类的邪恶。","zh-Hant":"因為腦子裡是片聖地，他們不諳世事，\n卻生活在人類當中，幫忙中和了\n人類的邪惡。"},
      {"x":594,"y":330,"width":102,"size":20,"align":"middle","en":"Everyone\nmatters.","ja":"誰もが大切な\n存在だよ","zh-Hans":"每个人都\n很宝贵","zh-Hant":"每個人都\n很寶貴"},
      {"x":769,"y":413,"width":86,"size":19,"align":"middle","en":"Life is\nbeautiful.","ja":"人生は\n美しい","zh-Hans":"人生真\n美好","zh-Hant":"人生真\n美好"},
      {"x":26,"y":496,"width":410,"size":22,"en":"But wouldn’t you know it, those ungrateful\nhuman bastards hated them so much they’d\nslander and ridicule them all the time.","ja":"ところがこの人間どもときたら、恩も知らず\n彼らをひどく憎んでは、しょっちゅう\n中傷したり笑いものにしたりしたんですよ。","zh-Hans":"可你们猜怎么着？这帮人类不知感恩，\n还恨透了他们，动不动就诋毁、嘲笑他们。","zh-Hant":"可你們猜怎麼著？這幫人類不知感恩，\n還恨透了他們，動不動就詆毀、嘲笑他們。"},
      {"x":367,"y":674,"width":130,"size":22,"align":"middle","en":"Those…!\nBastards…!!!","ja":"なんて…！\nクソ野郎ども…！！！","zh-Hans":"这群……！\n混蛋……！！！","zh-Hant":"這群……！\n混蛋……！！！"},
      {"x":465,"y":497,"width":409,"size":22,"en":"So our ancestors simply wiped out those\nhopeless creatures.","ja":"そこで私たちのご先祖様は、あの救いようの\nない生き物を皆殺しにしてしまいました。","zh-Hans":"于是，我们的祖先就干脆把那些无可救药的\n生物统统消灭了。","zh-Hant":"於是，我們的祖先就乾脆把那些無可救藥的\n生物統統消滅了。"},
      {"x":536,"y":573,"width":110,"size":18,"weight":700,"en":"Clap clap clap","ja":"パチパチパチ","zh-Hans":"啪啪啪","zh-Hant":"啪啪啪"},
      {"x":654,"y":578,"width":101,"size":20,"weight":700,"en":"Wheeet!","ja":"ヒューッ！","zh-Hans":"咻～咻！","zh-Hant":"咻～咻！"},
      {"x":754,"y":710,"width":116,"size":21,"weight":700,"en":"Way to go,\nancestors!","ja":"ご先祖様、\nやるじゃん！","zh-Hans":"咱们祖先\n干得好！","zh-Hant":"咱們祖先\n幹得好！"}
    ]
  },
  "0407": {
    "height": 900,
    "original": "자살(自殺)이란 단어는 그것이 의미하는 행위에 오직 부정적인 이미지만 부여함으로써 일반시민들을 지배 이데올로기 속으로 함몰시키는 작용을 합니다 우리가 가진 언어는 사실 위에서 우리 손에 쥐여준 곡괭이나 마찬가지고 그걸론 자연히 땅 파는 것 외에 다른 일을 생각하지 못하게 되죠 그래서 저는 자살 대신 돌아감이라는 표현을 사용할 것을 제안합니다 네 그러므로 기존의 돌아가셨다는 표현은 쫓겨나셨다는 말로 대체되어야겠죠. 불만있나요? 씨발새끼들아?",
    "transcript": {"ko":"자살(自殺)이란 단어는 그것이 의미하는 행위에 오직 부정적인 이미지만 부여함으로써 일반시민들을 지배 이데올로기 속으로 함몰시키는 작용을 합니다 우리가 가진 언어는 사실 위에서 우리 손에 쥐여준 곡괭이나 마찬가지고 그걸론 자연히 땅 파는 것 외에 다른 일을 생각하지 못하게 되죠 그래서 저는 자살 대신 돌아감이라는 표현을 사용할 것을 제안합니다 네 그러므로 기존의 돌아가셨다는 표현은 쫓겨나셨다는 말로 대체되어야겠죠. 불만있나요? 씨발새끼들아?","en":"By casting the act it names in an exclusively negative light, the word “suicide” serves to sink ordinary citizens into the dominant ideology. Language is really just a pickaxe thrust into our hands from above. Naturally, we can’t think of anything to do with it but dig. So instead of “suicide,” I propose we use the term “going home.” Yes, so where we used to say “They’ve gone home,” we’ll have to say “They got kicked out.” Any objections? You fucking pricks?","ja":"自殺という言葉は、その行為に否定的なイメージだけを与えることで、一般市民を支配的イデオロギーに埋没させる働きをします 私たちの言語はいわば上から手に握らされたつるはしで、当然それでは地面を掘る以外のことなど思いつかなくなるわけです そこで自殺の代わりに「帰る」という表現を提案します ええ、ですから従来の「天に帰られた」は「追い出された」に変えるべきでしょう。文句ありますか？ クソ野郎ども？","zh-Hans":"“自杀”这个词给它所指的行为赋予的全是负面形象，从而使普通市民深陷于占统治地位的意识形态中 我们手里的语言其实就跟上头塞给我们的一把镐一样。拿着它，自然就想不到除了挖地还能干什么 所以我提议把“自杀”改称“归去” 对，所以原来说的“他老人家归去了”就得改成“他老人家被赶出去了”。有意见吗？你们这帮狗日的？","zh-Hant":"「自殺」這個詞給它所指的行為賦予的全是負面形象，從而讓一般市民深陷於居主導地位的意識形態中 我們手裡的語言其實就跟上頭塞給我們的一把十字鎬一樣。拿著它，自然就想不到除了挖地還能做什麼 所以我提議把「自殺」改稱「歸去」 對，所以原本說的「他老人家歸去了」就得改成「他老人家被趕出去了」。有意見嗎？你們這群王八蛋？"},
    "mask": "masks/0407.png",
    "lines": [
      {"x":28,"y":187,"width":411,"size":25,"en":"By casting the act it names in an\nexclusively negative light, the word\n“suicide” serves to sink ordinary\ncitizens into the dominant ideology.","ja":"自殺という言葉は、その行為に\n否定的なイメージだけを与えることで、\n一般市民を支配的イデオロギーに\n埋没させる働きをします","zh-Hans":"“自杀”这个词给它所指的行为\n赋予的全是负面形象，从而使普通\n市民深陷于占统治地位的意识形态中","zh-Hant":"「自殺」這個詞給它所指的行為\n賦予的全是負面形象，從而讓一般\n市民深陷於居主導地位的意識形態中"},
      {"x":467,"y":187,"width":409,"size":24,"en":"Language is really just a pickaxe\nthrust into our hands from above.\nNaturally, we can’t think of anything\nto do with it but dig.","ja":"私たちの言語はいわば上から手に\n握らされたつるはしで、当然それでは\n地面を掘る以外のことなど\n思いつかなくなるわけです","zh-Hans":"我们手里的语言其实就跟上头\n塞给我们的一把镐一样。拿着它，\n自然就想不到除了挖地还能干什么","zh-Hant":"我們手裡的語言其實就跟上頭\n塞給我們的一把十字鎬一樣。拿著它，\n自然就想不到除了挖地還能做什麼"},
      {"x":27,"y":499,"width":408,"size":25,"en":"So instead of “suicide,” I propose\nwe use the term “going home.”","ja":"そこで自殺の代わりに「帰る」と\nいう表現を提案します","zh-Hans":"所以我提议把“自杀”\n改称“归去”","zh-Hant":"所以我提議把「自殺」\n改稱「歸去」"},
      {"x":465,"y":498,"width":413,"size":24,"en":"Yes, so where we used to say “They’ve gone\nhome,” we’ll have to say “They got kicked\nout.” Any objections? You fucking pricks?","ja":"ええ、ですから従来の「天に帰られた」は\n「追い出された」に変えるべきでしょう。\n文句ありますか？ クソ野郎ども？","zh-Hans":"对，所以原来说的“他老人家归去了”\n就得改成“他老人家被赶出去了”。\n有意见吗？你们这帮狗日的？","zh-Hant":"對，所以原本說的「他老人家歸去了」\n就得改成「他老人家被趕出去了」。\n有意見嗎？你們這群王八蛋？"}
    ]
  },
  "0403": {
    "height": 1001,
    "original": "자살도우미 같은 거 빨리 생겼으면 좋겠다 21세기에 자살이 옳냐 그르냐로 싸우는 건 존나 웃기는 거고 도와나 줘라 씹새들아 '자살'을 거꾸로 읽으면 \"살자\" 殺自 '자살 1위' 마포대교·· 난간 1m 더 높인다 그러나 <자살 ZONE> 조성으로 자살 1위 자리 뺏기지 않겠다는 의지 비춰·· 퀵자살 자살자는 확실하게 죽어서 좋고 공무원은 시체 수거 편리해서 좋아 외국인들도 자주 찾는 자살 명소로 거듭나 외화벌이에 효자노릇 살기 힘든 헬조선, 죽고 싶은 헬조선 : 위기를 기회로—",
    "transcript": {"ko":"자살도우미 같은 거 빨리 생겼으면 좋겠다 21세기에 자살이 옳냐 그르냐로 싸우는 건 존나 웃기는 거고 도와나 줘라 씹새들아 '자살'을 거꾸로 읽으면 \"살자\" 殺自 '자살 1위' 마포대교·· 난간 1m 더 높인다 그러나 <자살 ZONE> 조성으로 자살 1위 자리 뺏기지 않겠다는 의지 비춰·· 퀵자살 자살자는 확실하게 죽어서 좋고 공무원은 시체 수거 편리해서 좋아 외국인들도 자주 찾는 자살 명소로 거듭나 외화벌이에 효자노릇 살기 힘든 헬조선, 죽고 싶은 헬조선 : 위기를 기회로—","en":"Wish they’d hurry up and get suicide aides. It’s the 21st century. Debating the morality of suicide is fucking ridiculous. Just help me out, you assholes. Read 자살 (suicide) backwards… 살자 “Let’s live!” 殺自 Mapo Bridge, No. 1 for suicides, to raise railings by one meter… But plans for a “Suicide Zone” signal a determination to hold on to the top spot for suicides… Quick Suicide A sure death for the suicidal, easy body collection for city workers. Everybody wins. Reborn as a suicide hotspot for overseas visitors, raking in foreign currency Hell Joseon: Hard to live in. Makes you want to die. Turning crisis into opportunity—","ja":"自殺ヘルパーとか早くできないかな 21世紀にもなって自殺の是非を争うなんてクソ笑えるわ。いいから手伝えよ、クソども 自殺の「자살」を 逆に読むと 살자 「生きよう」 殺自 「自殺件数１位」麻浦大橋、欄干をさらに１ｍ高く… 一方で〈自殺ZONE〉の整備により自殺件数１位の座を譲らぬ構えも… クイック自殺 自殺する人は確実に死ねてよし、公務員は死体の回収が楽でよし 外国人もよく訪れる自殺の名所に生まれ変わり、外貨稼ぎの立役者に 生きづらいヘル朝鮮、死にたいヘル朝鮮危機をチャンスに――","zh-Hans":"真希望早点有个什么自杀助手 都21世纪了，还在争自杀是对是错，真他妈搞笑。倒是搭把手啊，傻逼们 “自杀”用韩语写作자살 倒过来读 살자 “活吧” 殺自 “自杀人数第一”的麻浦大桥将把栏杆再加高1米…… 然而又规划建设〈自杀专区〉，展现出誓要保住自杀人数第一的决心…… 快速自杀 自杀的人能死透，挺好，公务员收尸方便，也挺好 摇身一变成了老外也常来的自杀胜地，为赚取外汇立下汗马功劳 活着艰难的地狱朝鲜，想死的地狱朝鲜化危机为机遇——","zh-Hant":"真希望早點有個什麼自殺幫手 都21世紀了，還在吵自殺是對是錯，真他媽好笑。倒是幫個忙啊，混蛋們 「自殺」用韓語寫作자살 倒過來念 살자 「活吧」 殺自 「自殺人數第一」的麻浦大橋將把欄杆再加高1公尺…… 然而又規劃設置〈自殺專區〉，展現出誓要保住自殺人數第一的決心…… 快速自殺 自殺的人能死透，真好，公務員收屍方便，也好 搖身一變成了外國人也常來的自殺勝地，為賺取外匯立下汗馬功勞 活著艱難的地獄朝鮮，想死的地獄朝鮮化危機為轉機——"},
    "mask": "masks/0403.png",
    "lines": [
      {"x":27,"y":68,"width":410,"size":22,"en":"Wish they’d hurry up and get suicide aides.","ja":"自殺ヘルパーとか早くできないかな","zh-Hans":"真希望早点有个什么自杀助手","zh-Hant":"真希望早點有個什麼自殺幫手"},
      {"x":463,"y":69,"width":414,"size":22,"en":"It’s the 21st century. Debating the morality of suicide is\nfucking ridiculous. Just help me out, you assholes.","ja":"21世紀にもなって自殺の是非を争うなんて\nクソ笑えるわ。いいから手伝えよ、クソども","zh-Hans":"都21世纪了，还在争自杀是对是错，\n真他妈搞笑。倒是搭把手啊，傻逼们","zh-Hant":"都21世紀了，還在吵自殺是對是錯，\n真他媽好笑。倒是幫個忙啊，混蛋們"},
      {"x":522,"y":125,"width":148,"size":15,"en":"Read 자살 (suicide)","ja":"自殺の「자살」を","zh-Hans":"“自杀”用韩语写作자살","zh-Hant":"「自殺」用韓語寫作자살"},
      {"x":671,"y":148,"width":90,"size":14,"align":"end","en":"backwards…","ja":"逆に読むと","zh-Hans":"倒过来读","zh-Hant":"倒過來念"},
      {"x":682,"y":236,"width":88,"size":15,"weight":700,"en":"살자","ja":"살자","zh-Hans":"살자","zh-Hant":"살자"},
      {"x":682,"y":254,"width":84,"size":16,"weight":700,"en":"“Let’s live!”","ja":"「生きよう」","zh-Hans":"“活吧”","zh-Hant":"「活吧」"},
      {"x":26,"y":380,"width":410,"size":22,"en":"Mapo Bridge, No. 1 for suicides, to raise\nrailings by one meter…","ja":"「自殺件数１位」麻浦大橋、欄干を\nさらに１ｍ高く…","zh-Hans":"“自杀人数第一”的麻浦大桥\n将把栏杆再加高1米……","zh-Hant":"「自殺人數第一」的麻浦大橋\n將把欄杆再加高1公尺……"},
      {"x":464,"y":380,"width":410,"size":22,"en":"But plans for a “Suicide Zone” signal\na determination to hold on to the top\nspot for suicides…","ja":"一方で〈自殺ZONE〉の整備により\n自殺件数１位の座を譲らぬ構えも…","zh-Hans":"然而又规划建设〈自杀专区〉，\n展现出誓要保住自杀人数第一的决心……","zh-Hant":"然而又規劃設置〈自殺專區〉，\n展現出誓要保住自殺人數第一的決心……"},
      {"x":695,"y":555,"width":164,"size":25,"align":"middle","angle":-5,"en":"Quick Suicide","ja":"クイック自殺","zh-Hans":"快速自杀","zh-Hant":"快速自殺"},
      {"x":26,"y":690,"width":409,"size":24,"en":"A sure death for the suicidal,\neasy body collection for city workers.\nEverybody wins.","ja":"自殺する人は確実に死ねてよし、\n公務員は死体の回収が楽でよし","zh-Hans":"自杀的人能死透，挺好，\n公务员收尸方便，也挺好","zh-Hant":"自殺的人能死透，真好，\n公務員收屍方便，也好"},
      {"x":464,"y":688,"width":412,"size":21,"en":"Reborn as a suicide hotspot for overseas visitors,\nraking in\nforeign currency","ja":"外国人もよく訪れる自殺の名所に\n生まれ変わり、\n外貨稼ぎの立役者に","zh-Hans":"摇身一变成了老外也常来的自杀胜地，\n为赚取外汇\n立下汗马功劳","zh-Hant":"搖身一變成了外國人也常來的自殺勝地，\n為賺取外匯\n立下汗馬功勞"},
      {"x":466,"y":917,"width":409,"size":23,"weight":700,"en":"Hell Joseon: Hard to live in. Makes you want to die.\nTurning crisis into opportunity—","ja":"生きづらいヘル朝鮮、死にたいヘル朝鮮\n危機をチャンスに――","zh-Hans":"活着艰难的地狱朝鲜，想死的地狱朝鲜\n化危机为机遇——","zh-Hant":"活著艱難的地獄朝鮮，想死的地獄朝鮮\n化危機為轉機——"}
    ]
  },
  "0467": {
    "height": 900,
    "original": "'자존감이 높다'라는 표현 {자존감} 있는 그대로의 모습에 대한 긍정. 자신이 사랑받을 만한 가치가 있는 소중한 존재이고 어떤 성과를 이루어낼 만한 유능한 사람이라고 믿는 마음이다. 자아존중감이 있는 사람은 정체성을 제대로 확 이제는 '좆도 아닌데 개깝친다'는 의미로 쓰이고 있죠 이것이 바로 지배문화의 요소를 '탈가치화'와 '재가치화' 후 자본주의 체제를 공격하는 혁명적 실천의 도구로 전환시킨 사례입니다 \"지배적인 스펙타클 속에서 자신이 변형되지 않도록 줄기차게 투쟁해야만 한다.\"",
    "transcript": {"ko":"'자존감이 높다'라는 표현 {자존감} 있는 그대로의 모습에 대한 긍정. 자신이 사랑받을 만한 가치가 있는 소중한 존재이고 어떤 성과를 이루어낼 만한 유능한 사람이라고 믿는 마음이다. 자아존중감이 있는 사람은 정체성을 제대로 확 이제는 '좆도 아닌데 개깝친다'는 의미로 쓰이고 있죠 이것이 바로 지배문화의 요소를 '탈가치화'와 '재가치화' 후 자본주의 체제를 공격하는 혁명적 실천의 도구로 전환시킨 사례입니다 \"지배적인 스펙타클 속에서 자신이 변형되지 않도록 줄기차게 투쟁해야만 한다.\"","en":"The phrase “high self-esteem” {Self-esteem} Accepting yourself as you are. The belief that you matter, that you deserve love and are capable of achieving something. People with self-esteem have a firmly established sense of ident now means “acting like hot shit when you ain’t shit.” Here we see how an element of the dominant culture, once “devalued” and “revalued,” becomes a tool of revolutionary praxis aimed at the capitalist system. “One must struggle relentlessly to avoid being transformed within the dominant spectacle.”","ja":"「自己肯定感が高い」という表現 {自己肯定感}ありのままの自分を肯定すること。自分は愛される価値のある大切な存在であり、何かを成し遂げる能力があると信じる気持ち。自尊感情のある人は自分のアイデンティティーをしっかり確 今や「雑魚のくせにクソほどイキってる」という意味で使われていますね これこそ支配文化の一要素を「脱価値化」し「再価値化」した上で、資本主義体制を攻撃する革命的実践の道具に転換した例です 「支配的なスペクタクルの中で自分が変質しないよう、たゆまず闘わねばならない。」","zh-Hans":"“自尊水平高”这个说法 {自尊}对自己本来面貌的肯定。相信自己是珍贵的存在，值得被爱，也有能力取得一定的成就。有自尊的人能将自我认同牢牢确 现在用来表示“屁都不是，还他妈拽上天了” 这正是将主流文化的要素“去价值化”再“重新赋值”，进而转化为攻击资本主义制度的革命实践工具的实例 “必须坚持不懈地斗争，才不至于在占统治地位的景观中被改变。”","zh-Hant":"「自尊程度高」這種說法 {自尊}對自己本來面貌的肯定。相信自己是珍貴的存在，值得被愛，也有能力取得一定的成就。有自尊的人能將自我認同牢牢確 現在用來表示「屁都不是，還他媽跩上天了」 這正是將主流文化的要素「去價值化」再「重新賦值」，進而轉化為攻擊資本主義體制的革命實踐工具的實例 「必須堅持不懈地鬥爭，才不至於在居主導地位的景觀中被改變。」"},
    "mask": "masks/0467.png",
    "lines": [
      {"x":27,"y":179,"width":408,"size":26,"en":"The phrase “high self-esteem”","ja":"「自己肯定感が高い」という表現","zh-Hans":"“自尊水平高”这个说法","zh-Hant":"「自尊程度高」這種說法"},
      {"x":46,"y":253,"width":331,"size":22,"en":"{Self-esteem}\nAccepting yourself as you are.\nThe belief that you matter, that\nyou deserve love and are capable\nof achieving something. People\nwith self-esteem have a firmly\nestablished sense of ident","ja":"{自己肯定感}\nありのままの自分を肯定すること。\n自分は愛される価値のある大切な\n存在であり、何かを成し遂げる\n能力があると信じる気持ち。\n自尊感情のある人は自分の\nアイデンティティーをしっかり確","zh-Hans":"{自尊}\n对自己本来面貌的肯定。\n相信自己是珍贵的存在，\n值得被爱，也有能力\n取得一定的成就。\n有自尊的人能将自我认同\n牢牢确","zh-Hant":"{自尊}\n對自己本來面貌的肯定。\n相信自己是珍貴的存在，\n值得被愛，也有能力\n取得一定的成就。\n有自尊的人能將自我認同\n牢牢確"},
      {"x":466,"y":177,"width":410,"size":25,"en":"now means “acting like hot shit\nwhen you ain’t shit.”","ja":"今や「雑魚のくせにクソほどイキってる」\nという意味で使われていますね","zh-Hans":"现在用来表示“屁都不是，\n还他妈拽上天了”","zh-Hant":"現在用來表示「屁都不是，\n還他媽跩上天了」"},
      {"x":27,"y":489,"width":410,"size":23,"en":"Here we see how an element of the\ndominant culture, once “devalued” and\n“revalued,” becomes a tool of revolutionary\npraxis aimed at the capitalist system.","ja":"これこそ支配文化の一要素を「脱価値化」\nし「再価値化」した上で、資本主義体制を\n攻撃する革命的実践の道具に\n転換した例です","zh-Hans":"这正是将主流文化的要素“去价值化”\n再“重新赋值”，进而转化为攻击\n资本主义制度的革命实践工具的实例","zh-Hant":"這正是將主流文化的要素「去價值化」\n再「重新賦值」，進而轉化為攻擊\n資本主義體制的革命實踐工具的實例"},
      {"x":466,"y":488,"width":409,"size":23,"en":"“One must struggle relentlessly to avoid\nbeing transformed within the dominant\nspectacle.”","ja":"「支配的なスペクタクルの中で自分が\n変質しないよう、たゆまず闘わねば\nならない。」","zh-Hans":"“必须坚持不懈地斗争，才不至于在\n占统治地位的景观中被改变。”","zh-Hant":"「必須堅持不懈地鬥爭，才不至於在\n居主導地位的景觀中被改變。」"}
    ]
  },
  "1371": {
    "height": 900,
    "original": "트위터에서 삼만 알티 타고 있는 설치예술 우좌로 이중 굽은 도로 목표로 향하는 길은 선형이 아니다 근데 거기서 칼치기 행위예술까지 조져버림 운전 실력도 대단한데 담고 있는 의미가 미쳤다 진짜 👏👏👍👍👍 그러다 얼마 뒤에 다 철거하고 걍 문구를 A4에 인쇄해서 붙여버림 목표로 향하는 길은 선형이 아니다 와 그걸 한 문장으로 압축해버린다고? 미니멀리즘 미쳤냐고 제목 보기 전까지는 그냥 빨리 뒤지고 싶은 새끼인 줄 알았는데 목적지에 도착하는 거 보고 눈물 흘림 마치 인생 같아서 예술이 세상을 구한다",
    "transcript": {"ko":"트위터에서 삼만 알티 타고 있는 설치예술 우좌로 이중 굽은 도로 목표로 향하는 길은 선형이 아니다 근데 거기서 칼치기 행위예술까지 조져버림 운전 실력도 대단한데 담고 있는 의미가 미쳤다 진짜 👏👏👍👍👍 그러다 얼마 뒤에 다 철거하고 걍 문구를 A4에 인쇄해서 붙여버림 목표로 향하는 길은 선형이 아니다 와 그걸 한 문장으로 압축해버린다고? 미니멀리즘 미쳤냐고 제목 보기 전까지는 그냥 빨리 뒤지고 싶은 새끼인 줄 알았는데 목적지에 도착하는 거 보고 눈물 흘림 마치 인생 같아서 예술이 세상을 구한다","en":"This art installation’s got 30K retweets on Twitter Double bend: right, left The Path to Your Goal Is Not Linear Then they went and turned cutting people off in traffic into performance art Crazy driving skills, even crazier meaning. Damn. 👏👏👍👍👍 A bit later they took it all down and just stuck the words up on a sheet of A4. The Path to Your Goal Is Not Linear Wow, all that in one sentence? That’s some insane minimalism Before I saw the title I thought it was just some asshole in a hurry to die. Then I saw them get there and cried. It was so much like life. Art saves the world","ja":"ツイッターで３万ＲＴのインスタレーション 右左屈曲あり 目標への道は直線ではない しかもそこで強引な割り込みのパフォーマンスアートまでかましやがった 運転の腕もすごいけど込めた意味がヤバいマジで 👏👏👍👍👍 しばらくしたら全部撤去して、文だけＡ４に印刷して貼りやがった 目標への道は直線ではない うわ、一文に凝縮ってミニマリズムヤバすぎだろ タイトルを見るまではさっさと死にたいだけのクソ野郎かと思ってたのに、目的地に着くのを見て泣いた。人生みたいで 芸術は世界を救う","zh-Hans":"推特上被转了三万次的装置艺术 先右后左反向弯路 通往目标的路不是直线 结果还在那儿整了出强行加塞的行为艺术 车技够牛了，背后的含义更是绝了真的 👏👏👍👍👍 过了一阵全拆了，直接把那句话印在一张A4纸上贴了出来 通往目标的路不是直线 哇，竟然浓缩成一句话？这极简主义也太疯了吧 看标题前还以为就是个急着去死的傻逼，结果看到他抵达目的地，我哭了。简直就像人生一样 艺术拯救世界","zh-Hant":"推特上被轉推三萬次的裝置藝術 先右後左連續彎路 通往目標的路不是直線 結果還在那裡搞了齣硬切插隊的行為藝術 車技夠猛了，背後的含義更是扯爆真的 👏👏👍👍👍 過了一陣子全拆了，直接把那句話印在一張A4紙上貼了出來 通往目標的路不是直線 哇，竟然濃縮成一句話？這極簡主義也太狂了吧 看標題前還以為只是個急著去死的白痴，結果看到他抵達目的地，我哭了。簡直就像人生一樣 藝術拯救世界"},
    "mask": "masks/1371.png",
    "lines": [
      {"x":35,"y":191,"width":403,"size":24,"en":"This art installation’s got 30K retweets\non Twitter","ja":"ツイッターで３万ＲＴのインスタレーション","zh-Hans":"推特上被转了三万次的装置艺术","zh-Hant":"推特上被轉推三萬次的裝置藝術"},
      {"x":235,"y":233,"width":164,"size":19,"align":"middle","en":"Double bend: right, left","ja":"右左屈曲あり","zh-Hans":"先右后左反向弯路","zh-Hant":"先右後左連續彎路"},
      {"x":35,"y":443,"width":404,"size":24,"weight":700,"en":"The Path to Your Goal Is Not Linear","ja":"目標への道は直線ではない","zh-Hans":"通往目标的路不是直线","zh-Hant":"通往目標的路不是直線"},
      {"x":464,"y":187,"width":406,"size":21,"en":"Then they went and turned cutting people\noff in traffic into performance art","ja":"しかもそこで強引な割り込みの\nパフォーマンスアートまでかましやがった","zh-Hans":"结果还在那儿整了出\n强行加塞的行为艺术","zh-Hant":"結果還在那裡搞了齣\n硬切插隊的行為藝術"},
      {"x":472,"y":253,"width":165,"size":17,"en":"Crazy driving skills,\neven crazier meaning.\nDamn.","ja":"運転の腕もすごいけど\n込めた意味がヤバい\nマジで","zh-Hans":"车技够牛了，背后的\n含义更是绝了\n真的","zh-Hant":"車技夠猛了，背後的\n含義更是扯爆\n真的"},
      {"x":34,"y":496,"width":404,"size":23,"en":"A bit later they took it all down and just\nstuck the words up on a sheet of A4.","ja":"しばらくしたら全部撤去して、文だけ\nＡ４に印刷して貼りやがった","zh-Hans":"过了一阵全拆了，直接把那句话\n印在一张A4纸上贴了出来","zh-Hant":"過了一陣子全拆了，直接把那句話\n印在一張A4紙上貼了出來"},
      {"x":164,"y":585,"width":94,"size":26,"weight":700,"clip":"M159 560H273V667H254V711H159Z","en":"The Path\nto Your\nGoal Is\nNot Linear","ja":"目標への\n道は\n直線で\nはない","zh-Hans":"通往\n目标的路\n不是\n直线","zh-Hant":"通往\n目標的路\n不是\n直線"},
      {"x":261,"y":690,"width":173,"size":18,"en":"Wow, all that in one\nsentence? That’s some\ninsane minimalism","ja":"うわ、一文に凝縮って\nミニマリズム\nヤバすぎだろ","zh-Hans":"哇，竟然浓缩成一句话？\n这极简主义也\n太疯了吧","zh-Hant":"哇，竟然濃縮成一句話？\n這極簡主義也\n太狂了吧"},
      {"x":462,"y":495,"width":408,"size":23,"en":"Before I saw the title I thought it was just\nsome asshole in a hurry to die. Then I saw\nthem get there and cried. It was so much\nlike life.","ja":"タイトルを見るまではさっさと死にたい\nだけのクソ野郎かと思ってたのに、\n目的地に着くのを見て泣いた。\n人生みたいで","zh-Hans":"看标题前还以为就是个急着去死的\n傻逼，结果看到他抵达目的地，\n我哭了。简直就像人生一样","zh-Hant":"看標題前還以為只是個急著去死的\n白痴，結果看到他抵達目的地，\n我哭了。簡直就像人生一樣"},
      {"x":866,"y":747,"width":178,"size":20,"align":"end","en":"Art saves the world","ja":"芸術は世界を救う","zh-Hans":"艺术拯救世界","zh-Hant":"藝術拯救世界"}
    ]
  },
  "0572": {
    "height": 900,
    "original": "사실 베이컨의 회화가 나타내는 것은, 개인이란 사회구조로부터 형상화된 개체이고 이 개체는 다시 사회구조로 돌아가려 한다는 것과, 이러한 움직임들은 공존한다는 것이다 그러므로 재현을 붕괴하고 감각 자체를 그리고자 했다는 말은 우리의 감각 자체가 사회구조나 다름없는 억압 기제라는 사실을 의미한다 베이컨 회화의 형상들이 종종 나타내는 히스테릭한 표정과 제스처, 비명을 지르는 입 등을 봤을 때 결론적으로 베이컨에게서 아이스테시스는 사실 복권되지 않은 것이 아닌가 싶지만 어쨌거나 개인의 상충하는 충동과 고통 그것은 바로 리듬이다",
    "transcript": {"ko":"사실 베이컨의 회화가 나타내는 것은, 개인이란 사회구조로부터 형상화된 개체이고 이 개체는 다시 사회구조로 돌아가려 한다는 것과, 이러한 움직임들은 공존한다는 것이다 그러므로 재현을 붕괴하고 감각 자체를 그리고자 했다는 말은 우리의 감각 자체가 사회구조나 다름없는 억압 기제라는 사실을 의미한다 베이컨 회화의 형상들이 종종 나타내는 히스테릭한 표정과 제스처, 비명을 지르는 입 등을 봤을 때 결론적으로 베이컨에게서 아이스테시스는 사실 복권되지 않은 것이 아닌가 싶지만 어쨌거나 개인의 상충하는 충동과 고통 그것은 바로 리듬이다","en":"What Bacon’s paintings actually show is that the individual takes shape out of the social structure and seeks to return to it, and that these two movements coexist. So to say he sought to dismantle representation and paint sensation itself is to say that our very sensations are a mechanism of repression no different from the social structure. Judging by the hysterical expressions and gestures, the screaming mouths so often seen in Bacon’s figures, I do wonder if, in the end, aisthesis was ever really restored in his work… At any rate, the individual’s conflicting impulses and pain—that’s rhythm.","ja":"実のところ、ベーコンの絵画が示すのは、個人とは社会構造から形を得た個体で、再び社会構造に戻ろうとすること、そしてこの二つの動きが共存するということだ だから、再現を崩壊させ、感覚そのものを描こうとしたということは、私たちの感覚自体が社会構造と変わらない抑圧の仕組みだということになる ベーコンの描く人物がしばしば見せるヒステリックな表情や身振り、絶叫する口などを見ると、結局、ベーコンにおいてアイステーシスは実は復権しなかったのではとも思うが ともあれ、個人の相反する衝動と苦痛、それこそがリズムだ","zh-Hans":"其实，培根的绘画所表现的是，个人是由社会结构塑造的个体，这个个体又试图回归社会结构，而这两种运动是并存的 所以，说他试图瓦解再现，画出感觉本身，就意味着我们的感觉本身就是一种与社会结构无异的压抑机制 看培根画中的人物常有的歇斯底里的表情和姿态，还有那尖叫的嘴，我倒怀疑，到头来，感性知觉在培根那里其实并未复权，不过 不管怎样，个人相互冲突的冲动和痛苦，那正是节奏","zh-Hant":"其實，培根的繪畫所表現的是，個人是由社會結構塑造的個體，這個個體又試圖回歸社會結構，而這兩種運動是並存的 所以，說他試圖瓦解再現，畫出感覺本身，就意味著我們的感覺本身就是一種與社會結構無異的壓抑機制 看培根畫中的人物常有的歇斯底里的表情和姿態，還有那尖叫的嘴，我倒懷疑，到頭來，感性知覺在培根那裡其實並未復權，不過 不管怎樣，個人相互衝突的衝動和痛苦，那正是節奏"},
    "mask": "masks/0572.png",
    "lines": [
      {"x":28,"y":176,"width":410,"size":24,"en":"What Bacon’s paintings actually show\nis that the individual takes shape out of\nthe social structure and seeks to return\nto it, and that these two movements\ncoexist.","ja":"実のところ、ベーコンの絵画が示すのは、\n個人とは社会構造から形を得た個体で、\n再び社会構造に戻ろうとすること、\nそしてこの二つの動きが\n共存するということだ","zh-Hans":"其实，培根的绘画所表现的是，\n个人是由社会结构塑造的个体，\n这个个体又试图回归社会结构，\n而这两种运动是并存的","zh-Hant":"其實，培根的繪畫所表現的是，\n個人是由社會結構塑造的個體，\n這個個體又試圖回歸社會結構，\n而這兩種運動是並存的"},
      {"x":465,"y":173,"width":409,"size":21,"en":"So to say he sought to dismantle\nrepresentation and paint sensation itself\nis to say that our very sensations are a\nmechanism of repression no different\nfrom the social structure.","ja":"だから、再現を崩壊させ、感覚そのものを\n描こうとしたということは、私たちの\n感覚自体が社会構造と変わらない\n抑圧の仕組みだということになる","zh-Hans":"所以，说他试图瓦解再现，\n画出感觉本身，就意味着我们的\n感觉本身就是一种与社会结构\n无异的压抑机制","zh-Hant":"所以，說他試圖瓦解再現，\n畫出感覺本身，就意味著我們的\n感覺本身就是一種與社會結構\n無異的壓抑機制"},
      {"x":27,"y":486,"width":410,"size":25,"en":"Judging by the hysterical expressions\nand gestures, the screaming mouths\nso often seen in Bacon’s figures,\nI do wonder if, in the end, aisthesis\nwas ever really restored in his work…","ja":"ベーコンの描く人物がしばしば見せる\nヒステリックな表情や身振り、\n絶叫する口などを見ると、結局、\nベーコンにおいてアイステーシスは実は\n復権しなかったのではとも思うが","zh-Hans":"看培根画中的人物常有的歇斯底里的\n表情和姿态，还有那尖叫的嘴，\n我倒怀疑，到头来，感性知觉\n在培根那里其实并未复权，不过","zh-Hant":"看培根畫中的人物常有的歇斯底里的\n表情和姿態，還有那尖叫的嘴，\n我倒懷疑，到頭來，感性知覺\n在培根那裡其實並未復權，不過"},
      {"x":465,"y":488,"width":409,"size":26,"en":"At any rate, the individual’s conflicting\nimpulses and pain—that’s rhythm.","ja":"ともあれ、個人の相反する衝動と苦痛、\nそれこそがリズムだ","zh-Hans":"不管怎样，个人相互冲突的冲动\n和痛苦，那正是节奏","zh-Hant":"不管怎樣，個人相互衝突的衝動\n和痛苦，那正是節奏"}
    ]
  },
  "0583": {
    "height": 900,
    "original": "자본주의 하에서 사람들의 창조성은 엉뚱한 곳에 소모되고 억압받으며, 사회는 배우-구경꾼, 생산자-소비자로 분할된다 상황주의자들은 예술의 폐지로써, 분리된 활동으로서의 예술이라는 범주를 대체하여 그것들을 일상적 삶의 부분들로 변형시키고 싶어했다 그들은 모든 이들이 예술을 창작하기를 원했다 이에 대응하여 체제는 예술가 지원 프로그램 등으로 예술은 예술가의 일이라는 인식을 주입하고 예술과 노동자들을 분리시켜 창작활동을 통한 ‘자신이 자신의 생산물을 향유하는 경험’으로부터 격리하고 노동 소외를 강화해 상품의 소비에만 집중하도록 만들었다",
    "transcript": {"ko":"자본주의 하에서 사람들의 창조성은 엉뚱한 곳에 소모되고 억압받으며, 사회는 배우-구경꾼, 생산자-소비자로 분할된다 상황주의자들은 예술의 폐지로써, 분리된 활동으로서의 예술이라는 범주를 대체하여 그것들을 일상적 삶의 부분들로 변형시키고 싶어했다 그들은 모든 이들이 예술을 창작하기를 원했다 이에 대응하여 체제는 예술가 지원 프로그램 등으로 예술은 예술가의 일이라는 인식을 주입하고 예술과 노동자들을 분리시켜 창작활동을 통한 ‘자신이 자신의 생산물을 향유하는 경험’으로부터 격리하고 노동 소외를 강화해 상품의 소비에만 집중하도록 만들었다","en":"Under capitalism, people’s creativity is misdirected, squandered and stifled. Society splits into actors and spectators, producers and consumers. By abolishing art, the Situationists wanted to do away with the category of art as a separate activity and make its various practices part of everyday life. They wanted everyone to make art. In response, the system used programs like grants for artists to drill into people that art was the artist’s job, cutting workers off from art and from the experience of “enjoying the fruits of one’s own labor” through creative work. It deepened the alienation of labor and got workers to focus solely on consuming goods.","ja":"資本主義の下で、人々の創造性は見当違いのところで浪費され、抑圧され、社会は役者と観客、生産者と消費者に二分される 状況主義者たちは、芸術の廃止によって、独立した活動としての芸術という枠を取り払い、そうした活動を日常生活の一部に変えようとした。彼らは誰もが芸術を創作することを望んでいた これに対し、体制は芸術家支援事業などで芸術は芸術家の仕事だという考えを植えつけ、芸術と労働者を切り離し、 創作を通して「自分の生産物を自分で享受する経験」から労働者を遠ざけ、労働の疎外を強め、商品の消費だけに専念させた","zh-Hans":"在资本主义下，人们的创造力被浪费在不相干的地方，受到压抑，社会被划分为演员和观众、生产者和消费者 情境主义者想通过废除艺术，取消艺术作为一种独立活动的范畴，把这些活动变成日常生活的一部分。他们希望人人都能创作艺术 作为回应，体制通过艺术家资助计划等向人们灌输“艺术是艺术家的事”这一观念，把劳动者和艺术分开， 让他们无缘体验通过创作来“享用自己生产的东西”，加剧了劳动异化，使他们只专注于消费商品","zh-Hant":"在資本主義下，人們的創造力被浪費在不相干的地方，受到壓抑，社會被劃分為演員和觀眾、生產者和消費者 情境主義者想透過廢除藝術，取消藝術作為一種獨立活動的範疇，把這些活動變成日常生活的一部分。他們希望人人都能創作藝術 作為回應，體制透過藝術家補助計畫等向人們灌輸「藝術是藝術家的事」這一觀念，把勞動者和藝術分開， 讓他們無緣體驗透過創作來「享用自己生產的東西」，加劇了勞動異化，使他們只專注於消費商品"},
    "mask": "masks/0583.png",
    "lines": [
      {"x":29,"y":170,"width":405,"size":21,"en":"Under capitalism, people’s creativity\nis misdirected, squandered and stifled.\nSociety splits into actors and spectators,\nproducers and consumers.","ja":"資本主義の下で、人々の創造性は\n見当違いのところで浪費され、抑圧され、\n社会は役者と観客、生産者と消費者に\n二分される","zh-Hans":"在资本主义下，人们的创造力\n被浪费在不相干的地方，受到压抑，\n社会被划分为演员和观众、\n生产者和消费者","zh-Hant":"在資本主義下，人們的創造力\n被浪費在不相干的地方，受到壓抑，\n社會被劃分為演員和觀眾、\n生產者和消費者"},
      {"x":467,"y":175,"width":406,"size":25,"en":"By abolishing art, the Situationists\nwanted to do away with the category\nof art as a separate activity and make\nits various practices part of everyday\nlife. They wanted everyone to make art.","ja":"状況主義者たちは、芸術の廃止によって、\n独立した活動としての芸術という枠を\n取り払い、そうした活動を日常生活の\n一部に変えようとした。彼らは誰もが\n芸術を創作することを望んでいた","zh-Hans":"情境主义者想通过废除艺术，\n取消艺术作为一种独立活动的范畴，\n把这些活动变成日常生活的一部分。\n他们希望人人都能创作艺术","zh-Hant":"情境主義者想透過廢除藝術，\n取消藝術作為一種獨立活動的範疇，\n把這些活動變成日常生活的一部分。\n他們希望人人都能創作藝術"},
      {"x":27,"y":484,"width":409,"size":25,"en":"In response, the system used programs\nlike grants for artists to drill into people\nthat art was the artist’s job, cutting\nworkers off from art","ja":"これに対し、体制は芸術家支援事業などで\n芸術は芸術家の仕事だという考えを\n植えつけ、芸術と労働者を切り離し、","zh-Hans":"作为回应，体制通过艺术家资助计划等\n向人们灌输“艺术是艺术家的事”\n这一观念，把劳动者和艺术分开，","zh-Hant":"作為回應，體制透過藝術家補助計畫等\n向人們灌輸「藝術是藝術家的事」\n這一觀念，把勞動者和藝術分開，"},
      {"x":466,"y":480,"width":409,"size":21,"en":"and from the experience of “enjoying the\nfruits of one’s own labor” through creative\nwork. It deepened the alienation of labor\nand got workers to focus solely on\nconsuming goods.","ja":"創作を通して「自分の生産物を自分で\n享受する経験」から労働者を遠ざけ、\n労働の疎外を強め、商品の消費だけに\n専念させた","zh-Hans":"让他们无缘体验通过创作来\n“享用自己生产的东西”，\n加剧了劳动异化，使他们只专注于\n消费商品","zh-Hant":"讓他們無緣體驗透過創作來\n「享用自己生產的東西」，\n加劇了勞動異化，使他們只專注於\n消費商品"}
    ]
  },
  "0348": {
    "height": 1290,
    "original": "난 너라면 충분히 가능하다고 생각해 아무도 밟지 않은 길을 개척하는 게 정말 의미 있는 거 아닐까 그리고 개인적으로는 그 길을 걷는 너의 모습을 꼭 보고 싶다 그래 한번 해보자! 해보고 후회하는 게 해보지 않고 후회하는 것보다 낫지 내 말이! 넌 잘할 거야!! 널 믿어!! 쾅!! 꾸지지직 음 저쪽도 제외해야겠다 찍— \"훗날에 훗날에 나는 어디선가 한숨을 쉬며 이야기할 것입니다. 숲 속에 두 갈래 길이 있었다고, 나는 사람이 적게 간 길을 택하였다고, 그리고 그것 때문에 모든 것이 달라졌다고.\" -가지 않은 길 (프로스트)",
    "transcript": {"ko":"난 너라면 충분히 가능하다고 생각해 아무도 밟지 않은 길을 개척하는 게 정말 의미 있는 거 아닐까 그리고 개인적으로는 그 길을 걷는 너의 모습을 꼭 보고 싶다 그래 한번 해보자! 해보고 후회하는 게 해보지 않고 후회하는 것보다 낫지 내 말이! 넌 잘할 거야!! 널 믿어!! 쾅!! 꾸지지직 음 저쪽도 제외해야겠다 찍— \"훗날에 훗날에 나는 어디선가 한숨을 쉬며 이야기할 것입니다. 숲 속에 두 갈래 길이 있었다고, 나는 사람이 적게 간 길을 택하였다고, 그리고 그것 때문에 모든 것이 달라졌다고.\" -가지 않은 길 (프로스트)","en":"I know you can do it. Isn’t there something really meaningful about blazing a trail no one’s ever walked? And personally, I’d really love to see you walk down that road. Okay, I’ll do it! Better to regret trying than to regret never having tried. Exactly! You’ve got this!! I believe in you!! BAM!! CRRUNCH Hmm. Better rule that one out too. SKRIT “I shall be telling this with a sigh Somewhere ages and ages hence: Two roads diverged in a wood, and I— I took the one less traveled by, And that has made all the difference.” —The Road Not Taken (Frost)","ja":"君ならきっとできると思うよ。誰も踏み入れたことのない道を切り開くって本当に意味のあることじゃないかな それに個人的には、その道を歩く君の姿をぜひこの目で見たいんだ よし、やってみよう！ やらずに後悔するよりやって後悔するほうがいいよな だよね！ 君ならうまくいくよ!!信じてるよ!! ドン!! グシャッ うーん、あっちも候補から外そう ザッ 「いつかずっと、ずっと先のどこかで私はため息をついて語るだろう。森の中で道が二つに分かれていたと、私は人のあまり通らない道を選んだと、そしてそれですべてが変わったと。」 ―選ばなかった道（フロスト）","zh-Hans":"我觉得你肯定能行。开辟一条谁都没走过的路，不是件特别有意义的事吗？ 而且就我个人而言，我特别想亲眼看看你走上那条路的样子 好，那就试试！做了再后悔也比后悔没做强 就是！ 你一定行的！！我相信你！！ 砰！！ 嘎吱吱 嗯，那边也得排除掉 唰—— “许多年、许多年以后，我会在某处叹息着说，林中有两条岔路，我选了人走得较少的那条，而这让一切都变得不同了。” ——未选择的路（弗罗斯特）","zh-Hant":"我覺得你肯定能行。開闢一條誰都沒走過的路，不是件特別有意義的事嗎？ 而且就我個人而言，我特別想親眼看看你走上那條路的樣子 好，那就試試！做了再後悔也比後悔沒做強 就是！ 你一定行的！！我相信你！！ 砰！！ 嘎吱吱 嗯，那邊也得排除掉 唰—— 「許多年、許多年以後，我會在某處嘆息著說，林中有兩條岔路，我選了人走得較少的那條，而這讓一切都變得不同了。」 ——未選擇的路（佛洛斯特）"},
    "mask": "masks/0348.png",
    "lines": [
      {"x":28,"y":62,"width":409,"size":24,"en":"I know you can do it. Isn’t there\nsomething really meaningful about\nblazing a trail no one’s ever walked?","ja":"君ならきっとできると思うよ。\n誰も踏み入れたことのない道を切り開くって\n本当に意味のあることじゃないかな","zh-Hans":"我觉得你肯定能行。开辟一条\n谁都没走过的路，不是件特别\n有意义的事吗？","zh-Hant":"我覺得你肯定能行。開闢一條\n誰都沒走過的路，不是件特別\n有意義的事嗎？"},
      {"x":466,"y":66,"width":406,"size":26,"en":"And personally, I’d really love to see\nyou walk down that road.","ja":"それに個人的には、その道を歩く君の姿を\nぜひこの目で見たいんだ","zh-Hans":"而且就我个人而言，我特别想亲眼\n看看你走上那条路的样子","zh-Hant":"而且就我個人而言，我特別想親眼\n看看你走上那條路的樣子"},
      {"x":26,"y":373,"width":412,"size":24,"en":"Okay, I’ll do it! Better to regret trying\nthan to regret never having tried.","ja":"よし、やってみよう！ やらずに後悔するより\nやって後悔するほうがいいよな","zh-Hans":"好，那就试试！做了再后悔\n也比后悔没做强","zh-Hant":"好，那就試試！做了再後悔\n也比後悔沒做強"},
      {"x":325,"y":499,"width":91,"size":26,"angle":-16,"en":"Exactly!","ja":"だよね！","zh-Hans":"就是！","zh-Hant":"就是！"},
      {"x":874,"y":379,"width":345,"size":29,"align":"end","en":"You’ve got this!!\nI believe in you!!","ja":"君ならうまくいくよ!!\n信じてるよ!!","zh-Hans":"你一定行的！！\n我相信你！！","zh-Hant":"你一定行的！！\n我相信你！！"},
      {"x":230,"y":717,"width":191,"size":46,"angle":12,"weight":700,"en":"BAM!!","ja":"ドン!!","zh-Hans":"砰！！","zh-Hant":"砰！！"},
      {"x":100,"y":889,"width":148,"size":26,"angle":12,"en":"CRRUNCH","ja":"グシャッ","zh-Hans":"嘎吱吱","zh-Hant":"嘎吱吱"},
      {"x":438,"y":997,"width":405,"size":26,"align":"end","en":"Hmm. Better rule that one out too.","ja":"うーん、あっちも候補から外そう","zh-Hans":"嗯，那边也得排除掉","zh-Hant":"嗯，那邊也得排除掉"},
      {"x":331,"y":1168,"width":66,"size":22,"weight":700,"angle":-22,"en":"SKRIT","ja":"ザッ","zh-Hans":"唰——","zh-Hant":"唰——"},
      {"x":466,"y":986,"width":407,"size":19,"en":"“I shall be telling this with a sigh\nSomewhere ages and ages hence:\nTwo roads diverged in a wood, and I—\nI took the one less traveled by,\nAnd that has made all the difference.”","ja":"「いつかずっと、ずっと先のどこかで\n私はため息をついて語るだろう。\n森の中で道が二つに分かれていたと、\n私は人のあまり通らない道を選んだと、\nそしてそれですべてが変わったと。」","zh-Hans":"“许多年、许多年以后，我会在某处\n叹息着说，\n林中有两条岔路，\n我选了人走得较少的那条，\n而这让一切都变得不同了。”","zh-Hant":"「許多年、許多年以後，我會在某處\n嘆息著說，\n林中有兩條岔路，\n我選了人走得較少的那條，\n而這讓一切都變得不同了。」"},
      {"x":876,"y":1103,"width":218,"size":18,"align":"end","en":"—The Road Not Taken\n(Frost)","ja":"―選ばなかった道\n（フロスト）","zh-Hans":"——未选择的路\n（弗罗斯特）","zh-Hant":"——未選擇的路\n（佛洛斯特）"}
    ]
  },
  "1195": {
    "height": 900,
    "original": "창세기의 바벨탑 이야기를 보면 인류는 역사의 어느 시점에 의식구조(언어)를 공유하고 서로를 이해하며 공동의 목표를 가지고 있었고, 모든 인간이 국가와 민족 혹은 종교와 문화가 아닌, 인류라는 더 큰 관점에서 세상을 바라보고 있었던 것 같습니다 기후 환경 자원 감히요 이것은 사람들이 하려는 일의 시작에 지나지 않겠지 앞으로 하려고만 하면 못할 일이 없겠구나 현대세계의 사람들이 ‘세계’라고 말하는 대상에 관한 철학적 사유가 존재하지 않는다는 말을 거슬러올라가 보면 거기에 폐허가 된 바벨이 있는 것이죠 단지 폭력이 주도하는 세계일 뿐이다",
    "transcript": {"ko":"창세기의 바벨탑 이야기를 보면 인류는 역사의 어느 시점에 의식구조(언어)를 공유하고 서로를 이해하며 공동의 목표를 가지고 있었고, 모든 인간이 국가와 민족 혹은 종교와 문화가 아닌, 인류라는 더 큰 관점에서 세상을 바라보고 있었던 것 같습니다 기후 환경 자원 감히요 이것은 사람들이 하려는 일의 시작에 지나지 않겠지 앞으로 하려고만 하면 못할 일이 없겠구나 현대세계의 사람들이 ‘세계’라고 말하는 대상에 관한 철학적 사유가 존재하지 않는다는 말을 거슬러올라가 보면 거기에 폐허가 된 바벨이 있는 것이죠 단지 폭력이 주도하는 세계일 뿐이다","en":"The story of the Tower of Babel in Genesis suggests that at some point in history, humanity shared a structure of thought (language), understood one another and had a common goal, and that everyone saw the world from the broader perspective of humanity as a whole, beyond nation and ethnicity, religion and culture. Climate Environment Resources How dare they. This is only the beginning of what they’ll do. Now nothing they set their minds to will be beyond them. Trace back the claim that there’s no philosophical reflection on what people in the modern world refer to when they say “the world,” and there you’ll find Babel in ruins. It’s just a world ruled by violence.","ja":"創世記のバベルの塔の話を見ると、人類は歴史のある時点で意識の構造（言語）を共有し、互いに理解し合い、共通の目標を持っていて、 誰もが国家や民族、あるいは宗教や文化という枠を超えて、人類というもっと大きな視点から世界を見ていたようです 気候 環境 資源 小癪にも。 これは人間どもがやろうとすることの手始めにすぎまい。これからはその気になれば、できぬことなどあるまい 現代の人々が「世界」と呼ぶ対象について哲学的な思索が存在しないという話をさかのぼっていくと、そこには廃墟と化したバベルがあるわけです ただ暴力が支配する世界にすぎない","zh-Hans":"从《创世记》里巴别塔的故事来看，人类在历史上的某个时候，有着共同的意识结构（语言），彼此理解，有着共同的目标， 所有人似乎都超越了国家、民族、宗教和文化，从全人类这个更宏观的角度看待世界 气候 环境 资源 好大的胆子。 这不过是他们打算做的事的开端。往后，只要他们想做，就没有办不到的事了 有种说法是，没有人从哲学上思考过现代人所说的“世界”究竟指什么。顺着这话往回追溯，就会看到沦为废墟的巴别塔 不过是个由暴力主导的世界罢了","zh-Hant":"從《創世記》裡巴別塔的故事來看，人類在歷史上的某個時候，有著共同的意識結構（語言），彼此理解，有著共同的目標， 所有人似乎都超越了國家、民族、宗教和文化，從全人類這個更宏觀的角度看待世界 氣候 環境 資源 好大的膽子。 這不過是他們打算做的事的開端。往後，只要他們想做，就沒有辦不到的事了 有種說法是，沒有人從哲學上思考過現代人所說的「世界」究竟指什麼。順著這話往回追溯，就會看到淪為廢墟的巴別塔 不過是個由暴力主導的世界罷了"},
    "mask": "masks/1195.png",
    "lines": [
      {"x":26,"y":182,"width":413,"size":24,"en":"The story of the Tower of Babel in\nGenesis suggests that at some point\nin history, humanity shared a structure\nof thought (language), understood\none another and had a common goal,","ja":"創世記のバベルの塔の話を見ると、\n人類は歴史のある時点で意識の構造\n（言語）を共有し、互いに理解し合い、\n共通の目標を持っていて、","zh-Hans":"从《创世记》里巴别塔的故事来看，\n人类在历史上的某个时候，\n有着共同的意识结构（语言），\n彼此理解，有着共同的目标，","zh-Hant":"從《創世記》裡巴別塔的故事來看，\n人類在歷史上的某個時候，\n有著共同的意識結構（語言），\n彼此理解，有著共同的目標，"},
      {"x":466,"y":181,"width":409,"size":24,"en":"and that everyone saw the world\nfrom the broader perspective of humanity\nas a whole, beyond nation and ethnicity,\nreligion and culture.","ja":"誰もが国家や民族、あるいは宗教や文化\nという枠を超えて、人類というもっと\n大きな視点から世界を見ていたようです","zh-Hans":"所有人似乎都超越了国家、民族、\n宗教和文化，从全人类这个更宏观的\n角度看待世界","zh-Hant":"所有人似乎都超越了國家、民族、\n宗教和文化，從全人類這個更宏觀的\n角度看待世界"},
      {"x":557,"y":372,"width":56,"size":20,"align":"middle","en":"Climate","ja":"気候","zh-Hans":"气候","zh-Hant":"氣候"},
      {"x":723,"y":312,"width":56,"size":17,"align":"middle","en":"Environment","ja":"環境","zh-Hans":"环境","zh-Hant":"環境"},
      {"x":740,"y":394,"width":56,"size":18,"align":"middle","en":"Resources","ja":"資源","zh-Hans":"资源","zh-Hant":"資源"},
      {"x":26,"y":494,"width":183,"size":28,"en":"How dare they.","ja":"小癪にも。","zh-Hans":"好大的胆子。","zh-Hant":"好大的膽子。"},
      {"x":25,"y":591,"width":176,"size":22,"en":"This is only the\nbeginning of what\nthey’ll do. Now\nnothing they set\ntheir minds to will\nbe beyond them.","ja":"これは人間どもが\nやろうとすることの\n手始めにすぎまい。\nこれからはその気に\nなれば、できぬこと\nなどあるまい","zh-Hans":"这不过是他们\n打算做的事的\n开端。往后，\n只要他们想做，\n就没有办不到\n的事了","zh-Hant":"這不過是他們\n打算做的事的\n開端。往後，\n只要他們想做，\n就沒有辦不到\n的事了"},
      {"x":466,"y":489,"width":410,"size":23,"en":"Trace back the claim that there’s no\nphilosophical reflection on what people\nin the modern world refer to when they\nsay “the world,” and there you’ll find\nBabel in ruins.","ja":"現代の人々が「世界」と呼ぶ対象について\n哲学的な思索が存在しないという話を\nさかのぼっていくと、そこには廃墟と化した\nバベルがあるわけです","zh-Hans":"有种说法是，没有人从哲学上思考过\n现代人所说的“世界”究竟指什么。\n顺着这话往回追溯，就会看到\n沦为废墟的巴别塔","zh-Hant":"有種說法是，沒有人從哲學上思考過\n現代人所說的「世界」究竟指什麼。\n順著這話往回追溯，就會看到\n淪為廢墟的巴別塔"},
      {"x":809,"y":677,"width":135,"size":22,"align":"middle","en":"It’s just a\nworld ruled\nby violence.","ja":"ただ暴力が\n支配する世界に\nすぎない","zh-Hans":"不过是个\n由暴力主导的\n世界罢了","zh-Hant":"不過是個\n由暴力主導的\n世界罷了"}
    ]
  },
  "0586": {
    "height": 953,
    "original": "이 시대에는 예술이 살아가는 데에 쓸모가 없다는 말들을 하지만 쓸모가 없어서 쓸모가 있습니다 현재의 예술은 외면, 수긍, 피로감 등을 통해 민중의 저항 동력을 와해시킴으로써 계급재생산에 일조하는, 그 어느때보다 유용한 사회적 도구입니다 과잉에너지를 바로 그 쓸모없는 데에 소비시켜야 하니까요 바로 그런 의미에서 SNS예술가들은 이 유용성에 마비를 일으켜 지배계급의 가장 강력한 무기 중 하나를 무력화시키는 사실상 현재 유일하게 의미를 가지는 계급사회의 저항세력이라고 할 수 있습니다 그들에겐 정치와 단절된 예술이 뭘 할 수 있는지 물을 관용이 존재하지 않습니다 해체할 뿐입니다",
    "transcript": {"ko":"이 시대에는 예술이 살아가는 데에 쓸모가 없다는 말들을 하지만 쓸모가 없어서 쓸모가 있습니다 현재의 예술은 외면, 수긍, 피로감 등을 통해 민중의 저항 동력을 와해시킴으로써 계급재생산에 일조하는, 그 어느때보다 유용한 사회적 도구입니다 과잉에너지를 바로 그 쓸모없는 데에 소비시켜야 하니까요 바로 그런 의미에서 SNS예술가들은 이 유용성에 마비를 일으켜 지배계급의 가장 강력한 무기 중 하나를 무력화시키는 사실상 현재 유일하게 의미를 가지는 계급사회의 저항세력이라고 할 수 있습니다 그들에겐 정치와 단절된 예술이 뭘 할 수 있는지 물을 관용이 존재하지 않습니다 해체할 뿐입니다","en":"People say art is of no use in making a living these days, but… It’s useful precisely because it’s useless. Art today is a more useful social tool than ever. By inducing avoidance, acquiescence and fatigue, it saps the people’s will to resist and helps reproduce the class system. All that surplus energy has to be spent on something that useless. In that very sense, by crippling this function and thus neutralizing one of the ruling class’s most powerful weapons, artists on social media are arguably the only force of resistance that really matters in class society today. They have no patience for asking what art cut off from politics can do. They just dismantle it.","ja":"今の時代、芸術なんて生きていくのに何の役にも立たないと言いますが 役に立たないから役に立つのです 現代の芸術は、目をそらさせ、納得させ、疲れさせるなどして民衆の抵抗の原動力を削ぎ、階級の再生産に一役買う、かつてないほど有用な社会的道具です 余ったエネルギーはまさにその無駄な事に使わせないとね まさにそういう意味で、この有用性を麻痺させ、支配階級の最強の武器の一つを無力化するＳＮＳの芸術家たちは、 事実上、今の階級社会で唯一意味を持つ抵抗勢力だと言えるのです 彼らには、政治と切り離された芸術に何ができるかと問う寛容さはありません ただ解体するだけです","zh-Hans":"人们都说这年头要过日子，艺术派不上什么用场，可是 正因为没用，才有用啊 如今的艺术让民众回避、认同、疲惫，瓦解他们反抗的动力，助长阶级再生产，是比以往任何时候都有用的社会工具 得让他们把多余的精力都耗在那没用的事情上嘛 正是在这个意义上，社交媒体上的艺术家瘫痪了这种功用，让统治阶级最强大的武器之一失去了威力， 可以说是当今阶级社会中实际上唯一有意义的反抗力量 他们根本没那份雅量去问，脱离政治的艺术能做些什么 直接解构就是了","zh-Hant":"大家都說這年頭要過日子，藝術派不上什麼用場，可是 正因為沒用，才有用啊 如今的藝術讓民眾迴避、認同、疲憊，瓦解他們反抗的動力，助長階級再生產，是比以往任何時候都有用的社會工具 得讓他們把多餘的精力都耗在那沒用的事情上嘛 正是在這個意義上，社群媒體上的藝術家癱瘓了這種功用，讓統治階級最強大的武器之一失去了威力， 可以說是當今階級社會中實際上唯一有意義的反抗力量 他們根本沒那份雅量去問，脫離政治的藝術能做些什麼 直接解構就是了"},
    "mask": "masks/0586.png",
    "lines": [
      {"x":26,"y":49,"width":407,"size":26,"en":"People say art is of no use in making\na living these days, but…","ja":"今の時代、芸術なんて生きていくのに\n何の役にも立たないと言いますが","zh-Hans":"人们都说这年头要过日子，\n艺术派不上什么用场，可是","zh-Hant":"大家都說這年頭要過日子，\n藝術派不上什麼用場，可是"},
      {"x":294,"y":213,"width":177,"size":23,"align":"middle","en":"It’s useful precisely\nbecause it’s useless.","ja":"役に立たないから\n役に立つのです","zh-Hans":"正因为没用，\n才有用啊","zh-Hant":"正因為沒用，\n才有用啊"},
      {"x":464,"y":47,"width":412,"size":23,"en":"Art today is a more useful social tool than\never. By inducing avoidance, acquiescence\nand fatigue, it saps the people’s will to\nresist and helps reproduce the class system.","ja":"現代の芸術は、目をそらさせ、納得させ、\n疲れさせるなどして民衆の抵抗の原動力を\n削ぎ、階級の再生産に一役買う、かつてない\nほど有用な社会的道具です","zh-Hans":"如今的艺术让民众回避、认同、疲惫，\n瓦解他们反抗的动力，助长阶级再生产，\n是比以往任何时候都有用的社会工具","zh-Hant":"如今的藝術讓民眾迴避、認同、疲憊，\n瓦解他們反抗的動力，助長階級再生產，\n是比以往任何時候都有用的社會工具"},
      {"x":767,"y":245,"width":214,"size":22,"align":"middle","en":"All that surplus energy\nhas to be spent on\nsomething that useless.","ja":"余ったエネルギーは\nまさにその無駄な事に\n使わせないとね","zh-Hans":"得让他们把多余的\n精力都耗在那没用的\n事情上嘛","zh-Hant":"得讓他們把多餘的\n精力都耗在那沒用的\n事情上嘛"},
      {"x":26,"y":357,"width":413,"size":22,"en":"In that very sense, by crippling this function\nand thus neutralizing one of the ruling\nclass’s most powerful weapons, artists on\nsocial media","ja":"まさにそういう意味で、この有用性を麻痺させ、\n支配階級の最強の武器の一つを無力化する\nＳＮＳの芸術家たちは、","zh-Hans":"正是在这个意义上，社交媒体上的艺术家\n瘫痪了这种功用，让统治阶级最强大的\n武器之一失去了威力，","zh-Hant":"正是在這個意義上，社群媒體上的藝術家\n癱瘓了這種功用，讓統治階級最強大的\n武器之一失去了威力，"},
      {"x":465,"y":358,"width":412,"size":23,"en":"are arguably the only force of resistance\nthat really matters in class society today.","ja":"事実上、今の階級社会で唯一意味を持つ\n抵抗勢力だと言えるのです","zh-Hans":"可以说是当今阶级社会中实际上唯一\n有意义的反抗力量","zh-Hant":"可以說是當今階級社會中實際上唯一\n有意義的反抗力量"},
      {"x":28,"y":666,"width":406,"size":24,"en":"They have no patience for asking what art\ncut off from politics can do.","ja":"彼らには、政治と切り離された芸術に\n何ができるかと問う寛容さはありません","zh-Hans":"他们根本没那份雅量去问，脱离政治的\n艺术能做些什么","zh-Hant":"他們根本沒那份雅量去問，脫離政治的\n藝術能做些什麼"},
      {"x":466,"y":667,"width":330,"size":25,"en":"They just dismantle it.","ja":"ただ解体するだけです","zh-Hans":"直接解构就是了","zh-Hant":"直接解構就是了"}
    ]
  },
  "1202": {
    "height": 900,
    "original": "예술가를 격려해야 하는 이유 모두 예술인들을 격려하면 격려가 디폴트가 되고 본래 격려에게서 바라던 효과를 얻기 위해 점점 더 큰 격려가 필요해집니다 인플레이션이 발생하여 그림 한 장에 대한 적당한 격려가 온동네에 잔치를 열고 현수막 몇 개 걸어주는 정도는 돼야 하는 상황이 오는 것입니다 우리동네 화가 야 너 미대 가도 되겠다 결국 주변인들이 서서히 지쳐가고 비용과 에너지를 감당하지 못해 마침내 격려를 포기하게 되면 격려 때문에 예술을 하던 가짜들은 다 떠나 진짜들만 남을 것이고 이때 예술가들을 지원하여 예산을 크게 줄인다는 계획입니다 기억하라... ...예술가를 격려하는 비용을 ^^/",
    "transcript": {"ko":"예술가를 격려해야 하는 이유 모두 예술인들을 격려하면 격려가 디폴트가 되고 본래 격려에게서 바라던 효과를 얻기 위해 점점 더 큰 격려가 필요해집니다 인플레이션이 발생하여 그림 한 장에 대한 적당한 격려가 온동네에 잔치를 열고 현수막 몇 개 걸어주는 정도는 돼야 하는 상황이 오는 것입니다 우리동네 화가 야 너 미대 가도 되겠다 결국 주변인들이 서서히 지쳐가고 비용과 에너지를 감당하지 못해 마침내 격려를 포기하게 되면 격려 때문에 예술을 하던 가짜들은 다 떠나 진짜들만 남을 것이고 이때 예술가들을 지원하여 예산을 크게 줄인다는 계획입니다 기억하라... ...예술가를 격려하는 비용을 ^^/","en":"Why We Should Encourage Artists If everyone encourages artists, it becomes the default. It then takes more and more encouragement to get the effect we used to expect from it. Inflation sets in. Soon, a reasonable show of encouragement for a single drawing means throwing a block party and putting up a few banners. Our local artist Hey, you could go to art school! Eventually, those around them wear out. When they run out of money and energy and finally give up on encouragement, the fakes who only made art for the praise will leave. Only real artists will be left. That’s when we fund them and slash the budget. That’s the plan. Remember… …the cost of encouraging artists. ^^/","ja":"芸術家を励ますべき理由 みんなが芸術家を励ますと、励ましが当たり前になり、もともと期待していた効果を得るには、ますます大きな励ましが必要になります インフレが起き、絵一枚に見合う励ましが町内総出でお祭りを開いて横断幕を何枚か掲げるくらいでないといけない、という事態がやってくるのです 町内の画家 おっ、美大に行けそうじゃん やがて周囲の人たちが徐々に疲れ果て、お金も気力も続かず、ついに励ますのを諦めると、 励まし目当てで芸術をやっていた偽物はみんな去り、本物だけが残る。その時点で芸術家を支援して予算を大幅に削減するという計画です 忘れるな… …芸術家を励ます費用を ^^/","zh-Hans":"为什么要鼓励艺术家 如果人人都鼓励艺术家，鼓励就会成为常态。要想达到原先预期的效果，就得给他们越来越多的鼓励 通货膨胀就这么发生了。到时候，为了一幅画，得请全街坊吃顿大餐，再挂上几条横幅，才算是恰如其分的鼓励 咱们的画家 哎，你能上美院了！ 等到身边的人渐渐累了，负担不起这笔开销，也耗不起这份精力，终于放弃鼓励他们时， 那些冲着鼓励来搞艺术的冒牌货就会全部走光，只剩下真家伙。计划就是等到那时再资助艺术家，大幅削减预算 记住…… ……鼓励艺术家的代价 ^^/","zh-Hant":"為什麼要鼓勵藝術家 如果人人都鼓勵藝術家，鼓勵就會成為常態。要想達到原先預期的效果，就得給他們越來越多的鼓勵 通膨就這麼發生了。到時候，為了一幅畫，得請整個社區來辦桌，再掛上幾條布條，才算是恰如其分的鼓勵 社區的畫家 欸，你可以念美術系了！ 等到身邊的人漸漸累了，負擔不起這筆開銷，也耗不起這份心力，終於放棄鼓勵他們時， 那些衝著鼓勵來搞藝術的冒牌貨就會全部走光，只剩下真貨。計畫就是等到那時再補助藝術家，大幅刪減預算 記住…… ……鼓勵藝術家的代價 ^^/"},
    "mask": "masks/1202.png",
    "lines": [
      {"x":28,"y":135,"width":540,"size":27,"weight":700,"en":"Why We Should Encourage Artists","ja":"芸術家を励ますべき理由","zh-Hans":"为什么要鼓励艺术家","zh-Hant":"為什麼要鼓勵藝術家"},
      {"x":25,"y":174,"width":412,"size":21,"en":"If everyone encourages artists, it becomes\nthe default. It then takes more and more\nencouragement to get the effect we used\nto expect from it.","ja":"みんなが芸術家を励ますと、励ましが\n当たり前になり、もともと期待していた\n効果を得るには、ますます大きな励ましが\n必要になります","zh-Hans":"如果人人都鼓励艺术家，鼓励就会成为\n常态。要想达到原先预期的效果，\n就得给他们越来越多的鼓励","zh-Hant":"如果人人都鼓勵藝術家，鼓勵就會成為\n常態。要想達到原先預期的效果，\n就得給他們越來越多的鼓勵"},
      {"x":464,"y":178,"width":413,"size":24,"en":"Inflation sets in. Soon, a reasonable show\nof encouragement for a single drawing\nmeans throwing a block party and putting\nup a few banners.","ja":"インフレが起き、絵一枚に見合う励ましが\n町内総出でお祭りを開いて横断幕を\n何枚か掲げるくらいでないといけない、\nという事態がやってくるのです","zh-Hans":"通货膨胀就这么发生了。到时候，\n为了一幅画，得请全街坊吃顿大餐，\n再挂上几条横幅，才算是恰如其分的鼓励","zh-Hant":"通膨就這麼發生了。到時候，\n為了一幅畫，得請整個社區來辦桌，\n再掛上幾條布條，才算是恰如其分的鼓勵"},
      {"x":567,"y":348,"width":57,"size":17,"angle":5,"align":"middle","en":"Our local\nartist","ja":"町内の\n画家","zh-Hans":"咱们的\n画家","zh-Hant":"社區的\n畫家"},
      {"x":612,"y":361,"width":222,"size":22,"angle":5,"en":"Hey, you could go to art school!","ja":"おっ、美大に行けそうじゃん","zh-Hans":"哎，你能上美院了！","zh-Hant":"欸，你可以念美術系了！"},
      {"x":26,"y":482,"width":411,"size":21,"en":"Eventually, those around them wear out.\nWhen they run out of money and energy and\nfinally give up on encouragement,","ja":"やがて周囲の人たちが徐々に疲れ果て、\nお金も気力も続かず、ついに励ますのを\n諦めると、","zh-Hans":"等到身边的人渐渐累了，负担不起\n这笔开销，也耗不起这份精力，\n终于放弃鼓励他们时，","zh-Hant":"等到身邊的人漸漸累了，負擔不起\n這筆開銷，也耗不起這份心力，\n終於放棄鼓勵他們時，"},
      {"x":466,"y":482,"width":411,"size":20,"en":"the fakes who only made art for the praise\nwill leave. Only real artists will be left.\nThat’s when we fund them and slash the\nbudget. That’s the plan.","ja":"励まし目当てで芸術をやっていた偽物は\nみんな去り、本物だけが残る。その時点で\n芸術家を支援して予算を大幅に削減する\nという計画です","zh-Hans":"那些冲着鼓励来搞艺术的冒牌货就会\n全部走光，只剩下真家伙。计划就是\n等到那时再资助艺术家，大幅削减预算","zh-Hant":"那些衝著鼓勵來搞藝術的冒牌貨就會\n全部走光，只剩下真貨。計畫就是\n等到那時再補助藝術家，大幅刪減預算"},
      {"x":519,"y":659,"width":108,"size":20,"align":"middle","en":"Remember…","ja":"忘れるな…","zh-Hans":"记住……","zh-Hant":"記住……"},
      {"x":790,"y":714,"width":172,"size":22,"align":"middle","en":"…the cost of\nencouraging artists.","ja":"…芸術家を\n励ます費用を","zh-Hans":"……鼓励艺术家\n的代价","zh-Hant":"……鼓勵藝術家\n的代價"}
    ]
  },
  "1182": {
    "height": 952,
    "original": "작가님 창작지원금이 뭐예요? 그것은 옛날 어떤 용감한 예술가들이 자본주의에 맞서 싸운 결과예요 일상과 예술의 경계를 허물고 모든 사람을 예술가로 만들자 자신이 자신의 생산물을 향유하는 경험을 모두가 누리게 하고 노동소외를 극복하자 그러자 그 용기에 감명받은 자본주의 사회는 그들의 요구대로 예술을 일상의 일부분으로 만들어주었죠 그리고 이제 자본주의사회의 일부가 된 예술가들은 소비자지향 컨텐츠를 만들지 않으면 굶어죽게 되었어요 대신 자신이 앞으로 소비자지향 컨텐츠를 만들 것이라는 것을 증명하는 사람에게는 체제의 자비를 내려주었는데 그것이 바로 창작지원금이에요 아하 노동소외 떼려다 예술소외까지 얻은 것이네요",
    "transcript": {"ko":"작가님 창작지원금이 뭐예요? 그것은 옛날 어떤 용감한 예술가들이 자본주의에 맞서 싸운 결과예요 일상과 예술의 경계를 허물고 모든 사람을 예술가로 만들자 자신이 자신의 생산물을 향유하는 경험을 모두가 누리게 하고 노동소외를 극복하자 그러자 그 용기에 감명받은 자본주의 사회는 그들의 요구대로 예술을 일상의 일부분으로 만들어주었죠 그리고 이제 자본주의사회의 일부가 된 예술가들은 소비자지향 컨텐츠를 만들지 않으면 굶어죽게 되었어요 대신 자신이 앞으로 소비자지향 컨텐츠를 만들 것이라는 것을 증명하는 사람에게는 체제의 자비를 내려주었는데 그것이 바로 창작지원금이에요 아하 노동소외 떼려다 예술소외까지 얻은 것이네요","en":"What’s an arts grant, sir? It’s what came of some brave artists taking on capitalism long ago. Tear down the wall between art and daily life! Make everyone an artist! Let everyone enjoy the fruits of their own labor! Let’s overcome alienation from our labor! Moved by their courage, capitalist society did as they asked and made art a part of everyday life. And now that artists were part of capitalist society, they’d starve to death unless they made consumer-oriented content. But the system did bestow its mercy on those who could prove they’d be making consumer-oriented content in the future. That mercy is what we call an arts grant. Oh! To end alienation from labor, they got alienation from art too!","ja":"先生、創作助成金って何ですか？ 昔、勇敢な芸術家たちが資本主義に立ち向かって戦った結果ですよ 日常と芸術の垣根を壊し、すべての人を芸術家にしよう！自分が生み出したものを自分で享受する経験をすべての人に！労働の疎外を克服しよう！ すると、その勇気に感動した資本主義社会は、彼らの要求どおり芸術を日常の一部にしてくれました こうして資本主義社会の一部になった芸術家たちは、消費者本位のコンテンツを作らないと飢え死にするようになりました その代わり、今後は消費者本位のコンテンツを作ると証明した人には、体制の慈悲が施されました。それこそが創作助成金なんですよ なるほど、労働の疎外をなくすつもりが、芸術の疎外まで！","zh-Hans":"老师，什么是创作资助金？ 那是很久以前，一群勇敢的艺术家与资本主义抗争的成果呀 打破日常生活与艺术的界限，让人人都成为艺术家！让每个人都能体验亲自享用自己劳动成果的滋味，克服劳动异化！ 资本主义社会被他们的勇气打动，就按他们的要求，让艺术成了日常生活的一部分 而如今，成了资本主义社会一部分的艺术家们要是不创作以消费者为导向的内容，就得活活饿死 不过，谁能证明自己今后会创作以消费者为导向的内容，体制就会对谁大发慈悲。这份慈悲，就是创作资助金呀 原来如此，想摆脱劳动异化，又添了艺术异化啊","zh-Hant":"老師，什麼是創作補助金？ 那是很久以前，一群勇敢的藝術家對抗資本主義的成果呀 打破日常生活與藝術的界線，讓人人都成為藝術家！讓每個人都能體驗親自享用自己勞動成果的滋味，克服勞動異化！ 資本主義社會被他們的勇氣打動，就照他們的要求，讓藝術成了日常生活的一部分 而如今，成了資本主義社會一部分的藝術家們要是不創作以消費者為導向的內容，就得活活餓死 不過，誰能證明自己今後會創作以消費者為導向的內容，體制就會對誰大發慈悲。這份慈悲，就是創作補助金呀 原來如此，想擺脫勞動異化，又多了藝術異化啊"},
    "mask": "masks/1182.png",
    "lines": [
      {"x":114,"y":47,"width":177,"size":22,"align":"middle","en":"What’s an arts\ngrant, sir?","ja":"先生、創作助成金\nって何ですか？","zh-Hans":"老师，什么是\n创作资助金？","zh-Hant":"老師，什麼是\n創作補助金？"},
      {"x":341,"y":48,"width":197,"size":23,"align":"middle","en":"It’s what came of\nsome brave artists\ntaking on capitalism\nlong ago.","ja":"昔、勇敢な芸術家\nたちが資本主義に\n立ち向かって戦った\n結果ですよ","zh-Hans":"那是很久以前，\n一群勇敢的艺术家\n与资本主义抗争的\n成果呀","zh-Hant":"那是很久以前，\n一群勇敢的藝術家\n對抗資本主義的\n成果呀"},
      {"x":465,"y":46,"width":412,"size":23,"en":"Tear down the wall between art and daily life!\nMake everyone an artist! Let everyone enjoy\nthe fruits of their own labor! Let’s overcome\nalienation from our labor!","ja":"日常と芸術の垣根を壊し、すべての人を\n芸術家にしよう！自分が生み出したものを\n自分で享受する経験をすべての人に！\n労働の疎外を克服しよう！","zh-Hans":"打破日常生活与艺术的界限，让人人都\n成为艺术家！让每个人都能体验亲自\n享用自己劳动成果的滋味，\n克服劳动异化！","zh-Hant":"打破日常生活與藝術的界線，讓人人都\n成為藝術家！讓每個人都能體驗親自\n享用自己勞動成果的滋味，\n克服勞動異化！"},
      {"x":27,"y":356,"width":411,"size":22,"en":"Moved by their courage, capitalist society\ndid as they asked and made art a part of\neveryday life.","ja":"すると、その勇気に感動した資本主義社会は、\n彼らの要求どおり芸術を日常の一部に\nしてくれました","zh-Hans":"资本主义社会被他们的勇气打动，\n就按他们的要求，让艺术成了\n日常生活的一部分","zh-Hant":"資本主義社會被他們的勇氣打動，\n就照他們的要求，讓藝術成了\n日常生活的一部分"},
      {"x":466,"y":357,"width":410,"size":23,"en":"And now that artists were part of capitalist\nsociety, they’d starve to death unless they\nmade consumer-oriented content.","ja":"こうして資本主義社会の一部になった\n芸術家たちは、消費者本位のコンテンツを\n作らないと飢え死にするようになりました","zh-Hans":"而如今，成了资本主义社会一部分的\n艺术家们要是不创作以消费者为导向的\n内容，就得活活饿死","zh-Hant":"而如今，成了資本主義社會一部分的\n藝術家們要是不創作以消費者為導向的\n內容，就得活活餓死"},
      {"x":26,"y":667,"width":408,"size":23,"en":"But the system did bestow its mercy on\nthose who could prove they’d be making\nconsumer-oriented content in the future.\nThat mercy is what we call an arts grant.","ja":"その代わり、今後は消費者本位のコンテンツを\n作ると証明した人には、体制の慈悲が\n施されました。それこそが\n創作助成金なんですよ","zh-Hans":"不过，谁能证明自己今后会创作\n以消费者为导向的内容，体制就会\n对谁大发慈悲。这份慈悲，\n就是创作资助金呀","zh-Hant":"不過，誰能證明自己今後會創作\n以消費者為導向的內容，體制就會\n對誰大發慈悲。這份慈悲，\n就是創作補助金呀"},
      {"x":465,"y":660,"width":410,"size":19,"en":"Oh! To end alienation from labor, they got\nalienation from art too!","ja":"なるほど、労働の疎外をなくすつもりが、\n芸術の疎外まで！","zh-Hans":"原来如此，想摆脱劳动异化，\n又添了艺术异化啊","zh-Hant":"原來如此，想擺脫勞動異化，\n又多了藝術異化啊"}
    ]
  },
  "0611": {
    "height": 955,
    "original": "작업 좋다 아냐 이 정도는 누구나 하는걸 나보다 잘하는 사람이 얼마나 많은데  내가 너한테 존나 위대한 예술가라고 눈물이라도 흘렸냐? 너보다 잘하는 사람이 많은데 어쩌라고 좆도 관심 없어 니 맘 속에 떠오르는 변명들 존나 다 맞겠지만 내가 그딴 것까지 알아야 되는 건 아니잖아 왜 그렇게 심각하냐 오백원만 줄랬는데 오만원 받을 준비를 하냐고 그렇게 진지한 칭찬 아니니까 사람 민망하게 하지 말고 그냥 고맙다고 하고 끝내 씨발아 내가 니가 최고 나머지 다 좆밥이랬냐 아니 칭찬을 얼마나 안 받아봤으면 씨발 갖고 싶은 거 말하라고 하면 집 사달라고 할 새끼네 누가 칭찬 한번 해주면 혼자 과대해석해가지고 죽을 때까지 맘 속에 고이 간직할 새끼",
    "transcript": {"ko":"작업 좋다 아냐 이 정도는 누구나 하는걸 나보다 잘하는 사람이 얼마나 많은데  내가 너한테 존나 위대한 예술가라고 눈물이라도 흘렸냐? 너보다 잘하는 사람이 많은데 어쩌라고 좆도 관심 없어 니 맘 속에 떠오르는 변명들 존나 다 맞겠지만 내가 그딴 것까지 알아야 되는 건 아니잖아 왜 그렇게 심각하냐 오백원만 줄랬는데 오만원 받을 준비를 하냐고 그렇게 진지한 칭찬 아니니까 사람 민망하게 하지 말고 그냥 고맙다고 하고 끝내 씨발아 내가 니가 최고 나머지 다 좆밥이랬냐 아니 칭찬을 얼마나 안 받아봤으면 씨발 갖고 싶은 거 말하라고 하면 집 사달라고 할 새끼네 누가 칭찬 한번 해주면 혼자 과대해석해가지고 죽을 때까지 맘 속에 고이 간직할 새끼","en":"Nice work. Nah, anyone can do this. Tons of people are way better than me. Did I burst into tears and tell you what a fucking great artist you are? So lots of people are better than you. So what? I don’t give a shit. I’m sure every fucking excuse in your head is true, but do I need to hear it all? Why so serious? I was gonna give you 500 won. Why the hell are you expecting 50,000? It was a casual compliment. Quit making it weird, just say thanks and leave it at that, asshole. Did I say you’re the best and everyone else is shit? Christ, how fucking rarely do you get a compliment? Ask you what you want and you’d say, “Buy me a house.” Someone says one nice thing to you and you’d read way too much into it and treasure it till the day you die, you prick.","ja":"いい作品だね いや、このくらい誰でもできるよ。俺よりうまい人なんていくらでもいるし お前はクソ偉大な芸術家だって俺が涙でも流したか？お前よりうまい奴が大勢いるから何だよ。クソほども興味ねえよ 頭に浮かぶ言い訳はどれもクソ正しいんだろうが、俺がそこまで知る必要ねえだろ。何マジになってんだよ。５百ウォンやるつもりが、なんで５万ウォン受け取る準備してんだよ そんな大層な褒め言葉じゃねえんだから、こっちに恥かかせずに、ありがとで済ませろよ、クソ野郎。お前が一番であとは全員ザコだって俺が言ったか？ どんだけ褒められ慣れてねえんだよ、クソが。欲しいもん言えっつったら家買ってくれって言いそうな奴だな。誰かに一度褒められたら勝手に深読みして、死ぬまで大事に胸にしまっとくような野郎だよ","zh-Hans":"作品不错啊 哪有，这点东西谁都会啊。比我厉害的人多了去了 我他妈是感动得直掉泪，夸你是多伟大的艺术家了吗？比你强的人多了又怎样？关我屁事 你脑子里那些借口肯定他妈的全都对，可我有必要连这些都知道吗？干吗这么认真？我就想给你五百韩元，你他妈怎么都准备好收五万了？ 就随口夸你一句，别弄得我这么尴尬，说声谢谢就完了，傻逼。我说你天下第一，其他人全是废物了吗？ 你他妈是有多久没人夸了？让你说想要什么，你小子怕是能开口让人给你买套房。别人随口夸你一句，你他妈就能脑补出一堆意思，宝贝似的藏在心里直到死","zh-Hant":"作品不錯耶 哪有，這種程度誰都行啊。比我厲害的人多得是 我是他媽的感動到掉眼淚，說你是多偉大的藝術家了嗎？比你強的人一大堆又怎樣？干我屁事 你腦子裡那些藉口一定他媽的全都對，可我有必要連這些都知道嗎？幹嘛這麼認真？我才想給你五百韓元，你他媽怎麼都準備好收五萬了？ 就隨口誇你一句，別搞得我這麼尷尬，說聲謝謝就好，白痴。我有說你天下第一，其他人全是廢物嗎？ 你他媽是有多久沒人誇了？叫你說想要什麼，你這傢伙大概會開口叫人買棟房子給你。人家隨口誇你一句，你他媽就能腦補出一堆意思，當成寶貝藏在心裡直到死"},
    "mask": "masks/0611.png",
    "lines": [
      {"x":25,"y":47,"width":165,"size":24,"en":"Nice work.","ja":"いい作品だね","zh-Hans":"作品不错啊","zh-Hant":"作品不錯耶"},
      {"x":208,"y":48,"width":231,"size":22,"en":"Nah, anyone can do this.\nTons of people are way\nbetter than me.","ja":"いや、このくらい誰でも\nできるよ。俺よりうまい人\nなんていくらでもいるし","zh-Hans":"哪有，这点东西谁都会啊。\n比我厉害的人多了去了","zh-Hant":"哪有，這種程度誰都行啊。\n比我厲害的人多得是"},
      {"x":25,"y":358,"width":413,"size":21,"en":"Did I burst into tears and tell you what a fucking\ngreat artist you are? So lots of people are better\nthan you. So what? I don’t give a shit.","ja":"お前はクソ偉大な芸術家だって俺が涙でも\n流したか？お前よりうまい奴が大勢いるから\n何だよ。クソほども興味ねえよ","zh-Hans":"我他妈是感动得直掉泪，夸你是多伟大的\n艺术家了吗？比你强的人多了又怎样？\n关我屁事","zh-Hant":"我是他媽的感動到掉眼淚，說你是多偉大的\n藝術家了嗎？比你強的人一大堆又怎樣？\n干我屁事"},
      {"x":464,"y":355,"width":413,"size":20,"en":"I’m sure every fucking excuse in your head is true,\nbut do I need to hear it all? Why so serious?\nI was gonna give you 500 won. Why the hell","ja":"頭に浮かぶ言い訳はどれもクソ正しいんだろうが、\n俺がそこまで知る必要ねえだろ。何マジになってんだよ。\n５百ウォンやるつもりが、なんで５万ウォン","zh-Hans":"你脑子里那些借口肯定他妈的全都对，\n可我有必要连这些都知道吗？干吗这么认真？\n我就想给你五百韩元，你他妈怎么都准备好","zh-Hant":"你腦子裡那些藉口一定他媽的全都對，\n可我有必要連這些都知道嗎？幹嘛這麼認真？\n我才想給你五百韓元，你他媽怎麼都準備好"},
      {"x":611,"y":427,"width":265,"size":20,"en":"are you expecting 50,000?","ja":"受け取る準備してんだよ","zh-Hans":"收五万了？","zh-Hant":"收五萬了？"},
      {"x":24,"y":667,"width":416,"size":21,"en":"It was a casual compliment. Quit making it weird,\njust say thanks and leave it at that, asshole.\nDid I say you’re the best and everyone else is shit?","ja":"そんな大層な褒め言葉じゃねえんだから、\nこっちに恥かかせずに、ありがとで済ませろよ、クソ野郎。\nお前が一番であとは全員ザコだって俺が言ったか？","zh-Hans":"就随口夸你一句，别弄得我这么尴尬，\n说声谢谢就完了，傻逼。我说你天下第一，\n其他人全是废物了吗？","zh-Hant":"就隨口誇你一句，別搞得我這麼尷尬，\n說聲謝謝就好，白痴。我有說你天下第一，\n其他人全是廢物嗎？"},
      {"x":462,"y":668,"width":415,"size":21,"en":"Christ, how fucking rarely do you get a compliment?\nAsk you what you want and you’d say, “Buy me a\nhouse.” Someone says one nice thing to you and\nyou’d read way too much into it and treasure it\ntill the day you die, you prick.","ja":"どんだけ褒められ慣れてねえんだよ、クソが。\n欲しいもん言えっつったら家買ってくれって\n言いそうな奴だな。誰かに一度褒められたら\n勝手に深読みして、死ぬまで大事に胸に\nしまっとくような野郎だよ","zh-Hans":"你他妈是有多久没人夸了？让你说想要什么，\n你小子怕是能开口让人给你买套房。\n别人随口夸你一句，你他妈就能脑补出一堆\n意思，宝贝似的藏在心里直到死","zh-Hant":"你他媽是有多久沒人誇了？叫你說想要什麼，\n你這傢伙大概會開口叫人買棟房子給你。\n人家隨口誇你一句，你他媽就能腦補出一堆\n意思，當成寶貝藏在心裡直到死"}
    ]
  },
  "0070": {
    "height": 1350,
    "original": "난 사람들이 날 떠나갈까 두려워 항상 착하고 재밌어야 한다는 강박에 시달렸는데 어느날 우연히 읽은 어느 한 구절이 그런 나의 찌질한 마음가짐을 바꿔놓았다 어차피 나는 누군가에게 쌍년이니까 착하게 살려고 노력하지마세요. 하고싶은거 하면서 삽시다. 그렇게 살아도 내가 어떤사람인지 알아줄 사람은 다 알아주고 좋아할 사람은 좋아해줍니다 그래 씨발 내 좆대로 살자 그러자 놀라운 일이 일어났다 사람들이 어느새 오히려 내 눈치를 보고 있었고 나를 제일 스트레스 받게 하던 사람들은 하나둘 내 눈앞에서 알아서 사라지더니 결국 내 주위엔 아무도 남아있지 않았다 휘-우!",
    "transcript": {"ko":"난 사람들이 날 떠나갈까 두려워 항상 착하고 재밌어야 한다는 강박에 시달렸는데 어느날 우연히 읽은 어느 한 구절이 그런 나의 찌질한 마음가짐을 바꿔놓았다 어차피 나는 누군가에게 쌍년이니까 착하게 살려고 노력하지마세요. 하고싶은거 하면서 삽시다. 그렇게 살아도 내가 어떤사람인지 알아줄 사람은 다 알아주고 좋아할 사람은 좋아해줍니다 그래 씨발 내 좆대로 살자 그러자 놀라운 일이 일어났다 사람들이 어느새 오히려 내 눈치를 보고 있었고 나를 제일 스트레스 받게 하던 사람들은 하나둘 내 눈앞에서 알아서 사라지더니 결국 내 주위엔 아무도 남아있지 않았다 휘-우!","en":"I was so scared people would leave me that I felt I had to be nice and funny all the time. Then one day I happened to read a passage that changed that pathetic mindset of mine. I’m a bitch to somebody anyway, so don’t try so hard to be nice. Let’s do what we want. Even then, the people who get me will get me, and those who like me will like me. Fuck it. I’ll do whatever I want. Then something amazing happened. Before I knew it, they were the ones walking on eggshells around me. The people who stressed me out the most started disappearing all on their own, one by one. In the end, there was nobody left around me. Phew!","ja":"人が離れていくのが怖くて、いつもいい奴で面白い奴でいなきゃっていう強迫観念に苦しんでたけど ある日たまたま読んだ一節が、そんな俺の情けない考え方を変えた どうせ私は誰かにとってはクソ女。いい人でいようと頑張らないで。やりたいことをして生きましょう。それでも私がどんな人か、わかる人はわかるし、好きな人は好きでいてくれます よし、クソ、好き勝手に生きてやる すると驚くべきことが起きた いつの間にか逆にみんなが俺の顔色をうかがうようになってた 一番ストレスの元だった連中が一人また一人と勝手に目の前から消えていって 結局、俺の周りには誰も残らなかった ふーっ！","zh-Hans":"我怕别人离开我，总觉得自己非得时时刻刻都既友善又有趣，被这念头折磨得够呛 直到有一天，我偶然读到一段话，改变了我这种窝囊的心态 反正在某些人眼里我就是个贱人，别再费劲当好人了。想做什么就做什么吧。就算这样，懂我的人自然会懂我是个什么样的人，喜欢我的人还是会喜欢我 操，老子就他妈随心所欲地活！ 然后，神奇的事发生了 不知不觉间，反倒是别人开始看我的脸色了 最让我心累的那些人一个接一个，自己从我眼前消失了 最后，我身边一个人都没剩下 呼——！","zh-Hant":"我怕別人離開我，總覺得自己非得隨時都既親切又有趣，被這念頭折磨得夠嗆 直到有一天，我偶然讀到一段話，改變了我這種窩囊的心態 反正在某些人眼裡我就是個賤人，別再費力當好人了。想做什麼就做什麼吧。就算這樣，懂我的人自然會懂我是個什麼樣的人，喜歡我的人還是會喜歡我 幹，老子他媽的想怎麼活就怎麼活！ 然後，神奇的事發生了 不知不覺間，反倒是別人開始看我的臉色了 最讓我心累的那些人一個接一個，自己從我眼前消失了 最後，我身邊一個人都沒留下 呼——！"},
    "mask": "masks/0070.png",
    "lines": [
      {"x":24,"y":80,"width":412,"size":26,"en":"I was so scared people would leave me\nthat I felt I had to be nice and funny\nall the time.","ja":"人が離れていくのが怖くて、いつも\nいい奴で面白い奴でいなきゃっていう\n強迫観念に苦しんでたけど","zh-Hans":"我怕别人离开我，总觉得自己\n非得时时刻刻都既友善又有趣，\n被这念头折磨得够呛","zh-Hant":"我怕別人離開我，總覺得自己\n非得隨時都既親切又有趣，\n被這念頭折磨得夠嗆"},
      {"x":467,"y":78,"width":406,"size":23,"en":"Then one day I happened to read a passage\nthat changed that pathetic mindset of mine.","ja":"ある日たまたま読んだ一節が、\nそんな俺の情けない考え方を変えた","zh-Hans":"直到有一天，我偶然读到一段话，\n改变了我这种窝囊的心态","zh-Hant":"直到有一天，我偶然讀到一段話，\n改變了我這種窩囊的心態"},
      {"x":136,"y":392,"width":301,"size":18,"en":"I’m a bitch to somebody anyway,\nso don’t try so hard to be nice.\nLet’s do what we want. Even then,\nthe people who get me will get me,\nand those who like me will like me.","ja":"どうせ私は誰かにとってはクソ女。\nいい人でいようと頑張らないで。\nやりたいことをして生きましょう。\nそれでも私がどんな人か、わかる人は\nわかるし、好きな人は好きでいてくれます","zh-Hans":"反正在某些人眼里我就是个贱人，\n别再费劲当好人了。想做什么\n就做什么吧。就算这样，懂我的人\n自然会懂我是个什么样的人，\n喜欢我的人还是会喜欢我","zh-Hant":"反正在某些人眼裡我就是個賤人，\n別再費力當好人了。想做什麼\n就做什麼吧。就算這樣，懂我的人\n自然會懂我是個什麼樣的人，\n喜歡我的人還是會喜歡我"},
      {"x":470,"y":394,"width":403,"size":28,"en":"Fuck it. I’ll do whatever I want.","ja":"よし、クソ、好き勝手に生きてやる","zh-Hans":"操，老子就他妈随心所欲地活！","zh-Hant":"幹，老子他媽的想怎麼活就怎麼活！"},
      {"x":877,"y":646,"width":368,"size":23,"align":"end","en":"Then something amazing happened.","ja":"すると驚くべきことが起きた","zh-Hans":"然后，神奇的事发生了","zh-Hant":"然後，神奇的事發生了"},
      {"x":25,"y":705,"width":410,"size":24,"en":"Before I knew it, they were the ones\nwalking on eggshells around me.","ja":"いつの間にか逆にみんなが\n俺の顔色をうかがうようになってた","zh-Hans":"不知不觉间，反倒是别人开始\n看我的脸色了","zh-Hant":"不知不覺間，反倒是別人開始\n看我的臉色了"},
      {"x":463,"y":702,"width":416,"size":23,"en":"The people who stressed me out the most\nstarted disappearing all on their own, one by one.","ja":"一番ストレスの元だった連中が\n一人また一人と勝手に目の前から消えていって","zh-Hans":"最让我心累的那些人一个接一个，\n自己从我眼前消失了","zh-Hant":"最讓我心累的那些人一個接一個，\n自己從我眼前消失了"},
      {"x":23,"y":1015,"width":395,"size":25,"en":"In the end, there was nobody\nleft around me.","ja":"結局、俺の周りには\n誰も残らなかった","zh-Hans":"最后，我身边一个人\n都没剩下","zh-Hant":"最後，我身邊一個人\n都沒留下"},
      {"x":793,"y":1046,"width":165,"size":48,"align":"middle","en":"Phew!","ja":"ふーっ！","zh-Hans":"呼——！","zh-Hant":"呼——！"}
    ]
  },
  "0352": {
    "height": 1611,
    "original": "왜 날 싫어하지? 난 그냥 나대로 있었을 뿐인걸...☆ 내 있는 그대로 있을 수 없는 걸까? 하지만 미움 받는 건 무서웡.. 있는 그대로니까 싫어하지 멍청아 인간이 무리를 지은 순간부터 너는 너인 채로 있을 수 없어 사실 니가 너인 그대로라고 생각하는 상태도 너가 아니란다 그건 존나 착각이지 넌 이미 존나 깎이고 패인 상태야 오랜 교육과 세뇌를 통해 진짜 너는 지워버렸다고 너는 너인 채로 있을 수 없어 고삐 한번 풀리면 끝이 없단다 모두 자기 좆대로 살 수 있었으면 그 많은 사회운동들도 안 일어났겠지 정말 있는 그대로이고 싶니? 그럼 문명세계에서 꺼져",
    "transcript": {"ko":"왜 날 싫어하지? 난 그냥 나대로 있었을 뿐인걸...☆ 내 있는 그대로 있을 수 없는 걸까? 하지만 미움 받는 건 무서웡.. 있는 그대로니까 싫어하지 멍청아 인간이 무리를 지은 순간부터 너는 너인 채로 있을 수 없어 사실 니가 너인 그대로라고 생각하는 상태도 너가 아니란다 그건 존나 착각이지 넌 이미 존나 깎이고 패인 상태야 오랜 교육과 세뇌를 통해 진짜 너는 지워버렸다고 너는 너인 채로 있을 수 없어 고삐 한번 풀리면 끝이 없단다 모두 자기 좆대로 살 수 있었으면 그 많은 사회운동들도 안 일어났겠지 정말 있는 그대로이고 싶니? 그럼 문명세계에서 꺼져","en":"Why don’t they like me? I was just being myself…☆ Can’t I just be myself? But being hated is scawy… That’s WHY they hate you, dumbass. Once humans started living in groups, you couldn’t just be yourself. In fact, even what you think is the real you isn’t you. You’ve got it so fucking wrong. You’ve already been whittled and gouged to hell. Years of schooling and brainwashing have erased the real you. You can’t just be yourself. Let go of the reins once and there’s no stopping you. If everyone could live however the fuck they liked, we wouldn’t have had all those social movements. Really wanna be yourself? Then get the hell out of civilization.","ja":"なんで嫌われるんだろう？ただありのままでいただけなのに…☆ ありのままじゃダメなのかな？でも嫌われるのはこわいよぉ… ありのままだから嫌われんだよ、バカ。人間が群れを作った瞬間から、お前はお前のままじゃいられないんだよ そもそもお前が素の自分だと思ってるのもお前じゃないんだよ。とんでもねえ勘違いだ もう散々削られてえぐられてんだよ。長年の教育と洗脳で本当のお前なんて消しちまったんだ お前はお前のままじゃいられない。一度たがが外れたらキリがないんだ 誰もが好き勝手に生きられたなら、あんなにたくさんの社会運動も起きなかっただろうよ 本当にありのままでいたいか？ なら文明社会から消えろ","zh-Hans":"为什么讨厌我？我只是做我自己而已啊…☆ 我就不能做自己吗？可被人讨厌好可怕怕哦… 就是因为你做自己才讨人嫌啊，蠢货。从人类开始群居的那一刻起，你就没法做你自己了 其实连你以为的那个真实的你也不是你。你他妈想得也太离谱了 你早他妈被削得坑坑洼洼了。这么多年的教育和洗脑，早把真正的你抹掉了 你没法做你自己。缰绳一松就再也收不住了 要是人人都他妈想怎么活就怎么活，哪还会有那么多社会运动 真想做自己吗？ 那就滚出文明社会","zh-Hant":"為什麼討厭我？我只是做我自己而已啊…☆ 我就不能做自己嗎？可是被討厭好可怕怕喔… 就是因為你做自己才惹人厭啊，蠢蛋。從人類開始群居的那一刻起，你就沒辦法做你自己了 其實連你以為的那個真實的你也不是你。你他媽也誤會得太離譜了 你早他媽被削得坑坑疤疤了。這麼多年的教育和洗腦，早把真正的你抹掉了 你沒辦法做你自己。韁繩一鬆就再也收不住了 要是人人都他媽想怎麼活就怎麼活，哪還會有那麼多社會運動 真想做自己嗎？ 那就滾出文明社會"},
    "mask": "masks/0352.png",
    "lines": [
      {"x":26,"y":87,"width":408,"size":26,"en":"Why don’t they like me?\nI was just being myself…☆","ja":"なんで嫌われるんだろう？\nただありのままでいただけなのに…☆","zh-Hans":"为什么讨厌我？\n我只是做我自己而已啊…☆","zh-Hant":"為什麼討厭我？\n我只是做我自己而已啊…☆"},
      {"x":466,"y":86,"width":409,"size":26,"en":"Can’t I just be myself?\nBut being hated is scawy…","ja":"ありのままじゃダメなのかな？\nでも嫌われるのはこわいよぉ…","zh-Hans":"我就不能做自己吗？\n可被人讨厌好可怕怕哦…","zh-Hant":"我就不能做自己嗎？\n可是被討厭好可怕怕喔…"},
      {"x":24,"y":397,"width":373,"size":23,"en":"That’s WHY they hate you, dumbass.\nOnce humans started living in groups,\nyou couldn’t just be yourself.","ja":"ありのままだから嫌われんだよ、バカ。\n人間が群れを作った瞬間から、お前は\nお前のままじゃいられないんだよ","zh-Hans":"就是因为你做自己才讨人嫌啊，蠢货。\n从人类开始群居的那一刻起，\n你就没法做你自己了","zh-Hant":"就是因為你做自己才惹人厭啊，蠢蛋。\n從人類開始群居的那一刻起，\n你就沒辦法做你自己了"},
      {"x":465,"y":395,"width":407,"size":23,"en":"In fact, even what you think is the real you\nisn’t you. You’ve got it so fucking wrong.","ja":"そもそもお前が素の自分だと思ってるのも\nお前じゃないんだよ。とんでもねえ勘違いだ","zh-Hans":"其实连你以为的那个真实的你也不是你。\n你他妈想得也太离谱了","zh-Hant":"其實連你以為的那個真實的你也不是你。\n你他媽也誤會得太離譜了"},
      {"x":25,"y":704,"width":410,"size":22,"en":"You’ve already been whittled and gouged to hell.\nYears of schooling and brainwashing have\nerased the real you.","ja":"もう散々削られてえぐられてんだよ。\n長年の教育と洗脳で本当のお前なんて\n消しちまったんだ","zh-Hans":"你早他妈被削得坑坑洼洼了。\n这么多年的教育和洗脑，早把真正的你\n抹掉了","zh-Hant":"你早他媽被削得坑坑疤疤了。\n這麼多年的教育和洗腦，早把真正的你\n抹掉了"},
      {"x":466,"y":705,"width":357,"size":23,"en":"You can’t just be yourself. Let go of\nthe reins once and there’s no stopping you.","ja":"お前はお前のままじゃいられない。\n一度たがが外れたらキリがないんだ","zh-Hans":"你没法做你自己。\n缰绳一松就再也收不住了","zh-Hant":"你沒辦法做你自己。\n韁繩一鬆就再也收不住了"},
      {"x":23,"y":1019,"width":414,"size":23,"en":"If everyone could live however the fuck they liked,\nwe wouldn’t have had all those social movements.","ja":"誰もが好き勝手に生きられたなら、あんなに\nたくさんの社会運動も起きなかっただろうよ","zh-Hans":"要是人人都他妈想怎么活就怎么活，\n哪还会有那么多社会运动","zh-Hant":"要是人人都他媽想怎麼活就怎麼活，\n哪還會有那麼多社會運動"},
      {"x":467,"y":1019,"width":310,"size":23,"en":"Really wanna be yourself?","ja":"本当にありのままでいたいか？","zh-Hans":"真想做自己吗？","zh-Hant":"真想做自己嗎？"},
      {"x":111,"y":1334,"width":319,"size":25,"en":"Then get the hell out of civilization.","ja":"なら文明社会から消えろ","zh-Hans":"那就滚出文明社会","zh-Hant":"那就滾出文明社會"}
    ]
  },
  "0131": {
    "height": 900,
    "original": "멘탈이 강한 사람은 자기를 잘 파악하고 있는 사람이래 자신에 대해 잘 알수록 난 더 망가질 거 같은데... 오히려 애써 외면하는 중인걸 아니 주제파악을 하면 정신력이 강해진다는 소리가 아니고 씨발아 그럼 이미 내가 A4 열 장 분량은 뽑아줬지 너 존나 하나도 못 하고 있거든? 주제파악을 해도 주눅이 안 드는 위치니까 멘탈이 강한 거라고 새끼야 안 그럼 걍 평생 아슬아슬한 자기암시나 하다가 뒤지겠지 그러니까 넌 좋은 생각만 하고 살라고 늘 하던 대로. 넌 아니라고 생각했겠지만 넌 니가 자신에 대해 부정적이라고 생각하지만 남들이 볼 땐 그 정도도 존나 긍정적인 수준이라는 거 알아?",
    "transcript": {"ko":"멘탈이 강한 사람은 자기를 잘 파악하고 있는 사람이래 자신에 대해 잘 알수록 난 더 망가질 거 같은데... 오히려 애써 외면하는 중인걸 아니 주제파악을 하면 정신력이 강해진다는 소리가 아니고 씨발아 그럼 이미 내가 A4 열 장 분량은 뽑아줬지 너 존나 하나도 못 하고 있거든? 주제파악을 해도 주눅이 안 드는 위치니까 멘탈이 강한 거라고 새끼야 안 그럼 걍 평생 아슬아슬한 자기암시나 하다가 뒤지겠지 그러니까 넌 좋은 생각만 하고 살라고 늘 하던 대로. 넌 아니라고 생각했겠지만 넌 니가 자신에 대해 부정적이라고 생각하지만 남들이 볼 땐 그 정도도 존나 긍정적인 수준이라는 거 알아?","en":"They say mentally tough people know themselves well. I think the better I know myself, the more I’ll fall apart… I actually try hard to look the other way. I didn’t say knowing your place makes you mentally tough, asshole. If it did, I’d have printed out ten A4 pages for you by now. You’ve got no fucking clue where you stand. They’re tough because they’re in a position to know their place and still hold their heads up, dipshit. Otherwise they’d spend their whole lives barely holding it together by fooling themselves till they drop dead. So just think happy thoughts like you always do. Bet you didn’t think you did. You think you’re hard on yourself, but did you know that to everyone else, even that looks pretty fucking optimistic?","ja":"メンタルが強い人って、自分のことをよくわかってる人なんだって 自分のことを知れば知るほど壊れそうだけどな…むしろ必死で目をそらしてるよ 身の程を知ればメンタルが強くなるって話じゃねえよ、クソが。それならとっくにＡ４で１０枚は印刷して渡してるわ。お前、まるで身の程わかってねえぞ？ 身の程を知ってもひるまずに済む立場だからメンタルが強いんだよ、ボケ。じゃなきゃ一生危なっかしい自己暗示でどうにか持ちこたえてくたばるだけだろ。だからお前はいいことだけ考えて生きろって。いつもどおりにな。自分じゃ違うと思ってたろうけど。お前は自分に否定的なつもりだろうが、他人からすりゃそれでもクソ前向きな方だって知ってたか？","zh-Hans":"听说内心强大的人都很了解自己 我怎么觉得越了解自己就越会崩溃呢……我还拼命躲着不去看呢 我他妈没说有自知之明就能让内心变强，傻逼。要是能，我早给你打印十张A4纸了。你他妈可是一点儿自知之明都没有啊？ 人家是因为就算看清自己几斤几两也有底气，内心才强大啊，混蛋。不然就得一辈子靠着摇摇欲坠的自我暗示撑到死了。所以你啊，就像平时一样，光往好处想就行了。你大概还以为自己不是这样吧。你觉得你对自己的评价挺负面的，可你知道吗？在别人眼里，连这都已经算他妈的乐观至极了。","zh-Hant":"聽說內心強大的人都很了解自己 我怎麼覺得越了解自己就越會崩潰呢……我還拚命躲著不去看呢 我他媽沒說有自知之明就能讓內心變強，白痴。真能的話，我早就印十張A4紙給你了。你他媽可是一點自知之明都沒有耶？ 人家是因為就算看清自己有幾兩重也有底氣，內心才強大啊，混蛋。不然就得一輩子靠著搖搖欲墜的自我暗示撐到死了。所以你啊，就跟平常一樣，光往好處想就好。你大概還以為自己不是這樣吧。你覺得你對自己的評價很負面，可你知道嗎？在別人眼裡，連這樣都已經算他媽的樂觀到不行了。"},
    "mask": "masks/0131.png",
    "lines": [
      {"x":26,"y":181,"width":412,"size":22,"en":"They say mentally tough people\nknow themselves well.","ja":"メンタルが強い人って、自分のことを\nよくわかってる人なんだって","zh-Hans":"听说内心强大的人都很了解自己","zh-Hant":"聽說內心強大的人都很了解自己"},
      {"x":466,"y":178,"width":410,"size":21,"en":"I think the better I know myself, the more\nI’ll fall apart… I actually try hard\nto look the other way.","ja":"自分のことを知れば知るほど壊れそうだけどな…\nむしろ必死で目をそらしてるよ","zh-Hans":"我怎么觉得越了解自己就越会崩溃呢……\n我还拼命躲着不去看呢","zh-Hant":"我怎麼覺得越了解自己就越會崩潰呢……\n我還拚命躲著不去看呢"},
      {"x":26,"y":489,"width":412,"size":21,"en":"I didn’t say knowing your place makes you\nmentally tough, asshole. If it did, I’d have\nprinted out ten A4 pages for you by now.\nYou’ve got no fucking clue where you stand.","ja":"身の程を知ればメンタルが強くなるって\n話じゃねえよ、クソが。それならとっくに\nＡ４で１０枚は印刷して渡してるわ。\nお前、まるで身の程わかってねえぞ？","zh-Hans":"我他妈没说有自知之明就能让内心变强，\n傻逼。要是能，我早给你打印十张A4纸了。\n你他妈可是一点儿自知之明都没有啊？","zh-Hant":"我他媽沒說有自知之明就能讓內心變強，\n白痴。真能的話，我早就印十張A4紙給你了。\n你他媽可是一點自知之明都沒有耶？"},
      {"x":465,"y":488,"width":409,"size":21,"en":"They’re tough because they’re in a position to\nknow their place and still hold their heads up,\ndipshit. Otherwise they’d spend their whole lives\nbarely holding it together by fooling themselves till they\ndrop dead. So just think happy thoughts like you\nalways do. Bet you didn’t think you did. You think\nyou’re hard on yourself, but did you know that\nto everyone else, even that looks pretty fucking\noptimistic?","ja":"身の程を知ってもひるまずに済む立場だから\nメンタルが強いんだよ、ボケ。じゃなきゃ一生\n危なっかしい自己暗示でどうにか持ちこたえて\nくたばるだけだろ。だからお前はいいことだけ\n考えて生きろって。いつもどおりにな。\n自分じゃ違うと思ってたろうけど。お前は\n自分に否定的なつもりだろうが、他人からすりゃ\nそれでもクソ前向きな方だって知ってたか？","zh-Hans":"人家是因为就算看清自己几斤几两也有底气，\n内心才强大啊，混蛋。不然就得一辈子靠着\n摇摇欲坠的自我暗示撑到死了。所以你啊，\n就像平时一样，光往好处想就行了。\n你大概还以为自己不是这样吧。\n你觉得你对自己的评价挺负面的，可你知道吗？\n在别人眼里，连这都已经算他妈的\n乐观至极了。","zh-Hant":"人家是因為就算看清自己有幾兩重也有底氣，\n內心才強大啊，混蛋。不然就得一輩子靠著\n搖搖欲墜的自我暗示撐到死了。所以你啊，\n就跟平常一樣，光往好處想就好。\n你大概還以為自己不是這樣吧。\n你覺得你對自己的評價很負面，可你知道嗎？\n在別人眼裡，連這樣都已經算他媽的\n樂觀到不行了。"}
    ]
  },
  "0235": {
    "height": 1278,
    "original": "가끔씩 지친다. 자기혐오와 자기합리화 사이에서 균형 잡기 계속 이런 위태로움을 견뎌야 하나? 당연하지 난 안 그런 사람들을 너무 혐오하는 만큼 그럴 수밖에 없다고 시간이 지나면 자전거 타기처럼 익숙해질 수 있을까? 그래도 아슬아슬한 균형을 잡고 있다는 사실은 변함이 없겠지만... 언젠가 갑자기 균형을 잃고 넘어져도 놀랄 게 없는 거야 이제껏 머리 위에 쌓아왔던 게 다 무너져도 뭐 뭐... 근데 아마 평생 익숙해질 수 없겠지 시간이 지나면 항상 전과는 다른 새로운 무게중심이 생기니까 짠~ 사실 지금 내가 균형을 잡고 있는 게 맞는 건지도 알 수 없다고",
    "transcript": {"ko":"가끔씩 지친다. 자기혐오와 자기합리화 사이에서 균형 잡기 계속 이런 위태로움을 견뎌야 하나? 당연하지 난 안 그런 사람들을 너무 혐오하는 만큼 그럴 수밖에 없다고 시간이 지나면 자전거 타기처럼 익숙해질 수 있을까? 그래도 아슬아슬한 균형을 잡고 있다는 사실은 변함이 없겠지만... 언젠가 갑자기 균형을 잃고 넘어져도 놀랄 게 없는 거야 이제껏 머리 위에 쌓아왔던 게 다 무너져도 뭐 뭐... 근데 아마 평생 익숙해질 수 없겠지 시간이 지나면 항상 전과는 다른 새로운 무게중심이 생기니까 짠~ 사실 지금 내가 균형을 잡고 있는 게 맞는 건지도 알 수 없다고","en":"Sometimes it wears me out, balancing self-loathing against self-justification. Do I have to keep living on the brink like this? Of course. I loathe people who don’t do it so much that I don’t really have a choice. Will I get used to it in time, like riding a bike? I guess that still wouldn’t change the fact that I’m only just keeping my balance… It’d be no surprise if one day I suddenly lost my balance and fell. Even if everything I’ve piled on my head came crashing down, well, well… But I’ll probably never get used to it. As time goes by, the center of gravity keeps shifting to a new spot. Ta-da! In fact, I can’t even tell if I’m keeping my balance right now.","ja":"時々疲れる。自己嫌悪と自己正当化の間でバランスを取るのに ずっとこの危なっかしさに耐えなきゃダメ？ 当然だろ そうしない奴をこれだけ嫌ってるんだから、そうするしかないだろ そのうち自転車みたいに慣れるかな？それでも、ぎりぎりのところでバランスを取ってることに変わりはないだろうけど… ある日急にバランスを崩して転んでも驚くことじゃないんだ。今まで頭の上に積み上げてきたものが全部崩れたって、まあ まあ… でもたぶん一生慣れないだろうな 時間が経つといつも、それまでとは違う新しい重心ができるから じゃーん そもそも今だって、本当にバランスが取れてるのかどうかさえわからないんだ","zh-Hans":"有时真累啊。在自我厌恶和自我辩解之间找平衡 非得一直这么提心吊胆地撑下去吗？ 那当然 我那么厌恶不这样做的人，自己就只能这样啊 时间久了，能像骑自行车一样习惯吗？就算习惯了，我也还是在勉强维持平衡，这一点倒是不会变…… 哪天突然失去平衡摔倒了也没什么好奇怪的。就算一直以来堆在头顶上的东西全塌了，那也就， 就…… 可我大概一辈子都习惯不了吧 因为时间一长，总会出现一个跟以前不同的新重心 锵锵～ 其实我连自己现在到底有没有保持平衡都不知道","zh-Hant":"有時真的好累。在自我厭惡和自我辯解之間找平衡 非得一直這樣提心吊膽地撐下去嗎？ 當然啊 我那麼厭惡不這麼做的人，自己也只能這樣啊 時間久了，能像騎腳踏車一樣習慣嗎？就算習慣了，我也還是在勉強維持平衡，這一點倒是不會變…… 哪天突然失去平衡摔倒了也沒什麼好奇怪的。就算一直以來堆在頭頂上的東西全垮了，那也就， 就…… 可是我大概一輩子都習慣不了吧 因為時間一久，總會出現一個跟以前不一樣的新重心 鏘鏘～ 其實我連自己現在到底有沒有保持平衡都不知道"},
    "mask": "masks/0235.png",
    "lines": [
      {"x":22,"y":54,"width":416,"size":23,"en":"Sometimes it wears me out, balancing\nself-loathing against self-justification.","ja":"時々疲れる。自己嫌悪と自己正当化の間で\nバランスを取るのに","zh-Hans":"有时真累啊。在自我厌恶和\n自我辩解之间找平衡","zh-Hant":"有時真的好累。在自我厭惡和\n自我辯解之間找平衡"},
      {"x":467,"y":54,"width":403,"size":23,"en":"Do I have to keep living on the brink like this?","ja":"ずっとこの危なっかしさに耐えなきゃダメ？","zh-Hans":"非得一直这么提心吊胆地撑下去吗？","zh-Hant":"非得一直這樣提心吊膽地撐下去嗎？"},
      {"x":876,"y":312,"width":135,"size":25,"align":"end","en":"Of course.","ja":"当然だろ","zh-Hans":"那当然","zh-Hant":"當然啊"},
      {"x":23,"y":368,"width":410,"size":23,"en":"I loathe people who don’t do it so much\nthat I don’t really have a choice.","ja":"そうしない奴をこれだけ嫌ってるんだから、\nそうするしかないだろ","zh-Hans":"我那么厌恶不这样做的人，\n自己就只能这样啊","zh-Hant":"我那麼厭惡不這麼做的人，\n自己也只能這樣啊"},
      {"x":466,"y":365,"width":409,"size":22,"en":"Will I get used to it in time, like riding a bike?\nI guess that still wouldn’t change the fact\nthat I’m only just keeping my balance…","ja":"そのうち自転車みたいに慣れるかな？\nそれでも、ぎりぎりのところでバランスを\n取ってることに変わりはないだろうけど…","zh-Hans":"时间久了，能像骑自行车一样习惯吗？\n就算习惯了，我也还是在勉强维持平衡，\n这一点倒是不会变……","zh-Hant":"時間久了，能像騎腳踏車一樣習慣嗎？\n就算習慣了，我也還是在勉強維持平衡，\n這一點倒是不會變……"},
      {"x":22,"y":675,"width":414,"size":22,"en":"It’d be no surprise if one day I suddenly lost\nmy balance and fell. Even if everything I’ve\npiled on my head came crashing down,\nwell,","ja":"ある日急にバランスを崩して転んでも\n驚くことじゃないんだ。今まで頭の上に\n積み上げてきたものが全部崩れたって、\nまあ","zh-Hans":"哪天突然失去平衡摔倒了也没什么好奇怪的。\n就算一直以来堆在头顶上的东西全塌了，\n那也就，","zh-Hant":"哪天突然失去平衡摔倒了也沒什麼好奇怪的。\n就算一直以來堆在頭頂上的東西全垮了，\n那也就，"},
      {"x":437,"y":815,"width":91,"size":27,"align":"end","en":"well…","ja":"まあ…","zh-Hans":"就……","zh-Hant":"就……"},
      {"x":465,"y":676,"width":410,"size":23,"en":"But I’ll probably never get used to it.","ja":"でもたぶん一生慣れないだろうな","zh-Hans":"可我大概一辈子都习惯不了吧","zh-Hant":"可是我大概一輩子都習慣不了吧"},
      {"x":22,"y":990,"width":410,"size":23,"en":"As time goes by, the center of gravity\nkeeps shifting to a new spot.","ja":"時間が経つといつも、それまでとは違う\n新しい重心ができるから","zh-Hans":"因为时间一长，总会出现一个\n跟以前不同的新重心","zh-Hant":"因為時間一久，總會出現一個\n跟以前不一樣的新重心"},
      {"x":273,"y":1131,"width":107,"size":32,"en":"Ta-da!","ja":"じゃーん","zh-Hans":"锵锵～","zh-Hant":"鏘鏘～"},
      {"x":467,"y":989,"width":408,"size":23,"en":"In fact, I can’t even tell if I’m keeping\nmy balance right now.","ja":"そもそも今だって、本当にバランスが\n取れてるのかどうかさえわからないんだ","zh-Hans":"其实我连自己现在到底有没有\n保持平衡都不知道","zh-Hant":"其實我連自己現在到底有沒有\n保持平衡都不知道"}
    ]
  },
  "1251": {
    "height": 946,
    "original": "\"위로의 글을 읽는다.\" 위로꾼은 몹시 침울한 얼굴로 대답했다. \"위로의 글은 왜 읽어요?\" \"잊어버리려고 읽는다.\" 어린왕자 어린왕자 \"무엇을 잊어버려요?\" 어린 왕자는 그 위로꾼이 안쓰러웠다. \"부끄러운 걸 잊어버리려고 그러지.\" 위로꾼은 고개를 숙이며 대답했다. \"부끄러운 것이 뭔데요?\" 어린 왕자는 그를 돕고 싶은 마음에 물었다. \"위로의 글을 읽는 게 부끄럽지!\" 위로꾼은 이렇게 말하고 다시는 입을 열지 않았다. 어린 왕자는 머리를 갸웃거리며 그 별을 떠났다. 어린 왕자는 길을 가며 생각했다. ‘어른들은 정말이지 참 이상해.’",
    "transcript": {"ko":"\"위로의 글을 읽는다.\" 위로꾼은 몹시 침울한 얼굴로 대답했다. \"위로의 글은 왜 읽어요?\" \"잊어버리려고 읽는다.\" 어린왕자 어린왕자 \"무엇을 잊어버려요?\" 어린 왕자는 그 위로꾼이 안쓰러웠다. \"부끄러운 걸 잊어버리려고 그러지.\" 위로꾼은 고개를 숙이며 대답했다. \"부끄러운 것이 뭔데요?\" 어린 왕자는 그를 돕고 싶은 마음에 물었다. \"위로의 글을 읽는 게 부끄럽지!\" 위로꾼은 이렇게 말하고 다시는 입을 열지 않았다. 어린 왕자는 머리를 갸웃거리며 그 별을 떠났다. 어린 왕자는 길을 가며 생각했다. ‘어른들은 정말이지 참 이상해.’","en":"“I read words of comfort,” replied the comfort seeker, looking terribly gloomy. “Why do you read words of comfort?” “I read to forget.” The Little Prince The Little Prince “Forget what?” The little prince felt sorry for the comfort seeker. “To forget that I’m ashamed,” replied the comfort seeker, hanging his head. “Ashamed of what?” asked the little prince, who wanted to help him. “Of reading words of comfort!” said the comfort seeker, and spoke no more. Puzzled, the little prince tilted his head and left the planet. As he went on his way, he thought, “Grown-ups really are very strange.”","ja":"「慰めの言葉を読んでいるんだよ」慰め屋はひどく沈んだ顔で答えた。 「どうして慰めの言葉を読むの？」 「忘れるためだよ」 星の王子さま 星の王子さま 「何を忘れるの？」王子さまは慰め屋が気の毒になった。 「恥ずかしいのを忘れるためさ」慰め屋はうつむいて答えた。 「何が恥ずかしいの？」王子さまは力になりたくて、そう尋ねた。 「慰めの言葉を読んでることさ！」慰め屋はそう言うと、二度と口を開かなかった。 王子さまは首をかしげながらその星を去った。歩きながら、王子さまは思った。「大人って、ほんとうにへんだなあ」","zh-Hans":"“我在读安慰人的话。”寻求安慰的人一脸沮丧地回答。 “你为什么要读安慰人的话呢？” “为了忘记。” 小王子 小王子 “忘记什么呢？”小王子很同情这个寻求安慰的人。 “忘记我有多羞愧呀。”寻求安慰的人低头回答。 “有什么好羞愧的呢？”小王子想帮他，便问道。 “读安慰人的话让我羞愧！”寻求安慰的人说完，再也没开口。 小王子歪着脑袋，离开了那颗星球。他一边走一边想：“大人可真是奇怪啊。”","zh-Hant":"「我在讀安慰人的話。」尋求安慰的人一臉沮喪地回答。 「你為什麼要讀安慰人的話呢？」 「為了忘記。」 小王子 小王子 「忘記什麼呢？」小王子很同情這個尋求安慰的人。 「忘記我有多羞愧呀。」尋求安慰的人低頭回答。 「有什麼好羞愧的呢？」小王子想幫他，便問道。 「讀安慰人的話讓我羞愧！」尋求安慰的人說完，再也沒開口。 小王子歪著腦袋，離開了那顆星球。他一邊走一邊想：「大人可真是奇怪啊。」"},
    "mask": "masks/1251.png",
    "lines": [
      {"x":33,"y":53,"width":404,"size":22,"en":"“I read words of comfort,” replied the\ncomfort seeker, looking terribly gloomy.","ja":"「慰めの言葉を読んでいるんだよ」\n慰め屋はひどく沈んだ顔で答えた。","zh-Hans":"“我在读安慰人的话。”\n寻求安慰的人一脸沮丧地回答。","zh-Hant":"「我在讀安慰人的話。」\n尋求安慰的人一臉沮喪地回答。"},
      {"x":439,"y":306,"width":280,"size":22,"align":"end","en":"“Why do you read words of comfort?”","ja":"「どうして慰めの言葉を読むの？」","zh-Hans":"“你为什么要读安慰人的话呢？”","zh-Hant":"「你為什麼要讀安慰人的話呢？」"},
      {"x":464,"y":52,"width":261,"size":23,"en":"“I read to forget.”","ja":"「忘れるためだよ」","zh-Hans":"“为了忘记。”","zh-Hant":"「為了忘記。」"},
      {"x":603,"y":204,"width":45,"size":10,"align":"middle","angle":-134,"en":"The Little Prince","ja":"星の王子さま","zh-Hans":"小王子","zh-Hant":"小王子"},
      {"x":556,"y":162,"width":45,"size":10,"align":"middle","angle":-134,"en":"The Little Prince","ja":"星の王子さま","zh-Hans":"小王子","zh-Hant":"小王子"},
      {"x":464,"y":272,"width":396,"size":22,"en":"“Forget what?” The little prince\nfelt sorry for the comfort seeker.","ja":"「何を忘れるの？」王子さまは\n慰め屋が気の毒になった。","zh-Hans":"“忘记什么呢？”小王子很同情\n这个寻求安慰的人。","zh-Hant":"「忘記什麼呢？」小王子很同情\n這個尋求安慰的人。"},
      {"x":33,"y":356,"width":407,"size":22,"en":"“To forget that I’m ashamed,” replied\nthe comfort seeker, hanging his head.","ja":"「恥ずかしいのを忘れるためさ」\n慰め屋はうつむいて答えた。","zh-Hans":"“忘记我有多羞愧呀。”\n寻求安慰的人低头回答。","zh-Hant":"「忘記我有多羞愧呀。」\n尋求安慰的人低頭回答。"},
      {"x":464,"y":356,"width":405,"size":22,"en":"“Ashamed of what?” asked the little prince,\nwho wanted to help him.","ja":"「何が恥ずかしいの？」王子さまは\n力になりたくて、そう尋ねた。","zh-Hans":"“有什么好羞愧的呢？”\n小王子想帮他，便问道。","zh-Hant":"「有什麼好羞愧的呢？」\n小王子想幫他，便問道。"},
      {"x":32,"y":658,"width":405,"size":22,"en":"“Of reading words of comfort!” said the\ncomfort seeker, and spoke no more.","ja":"「慰めの言葉を読んでることさ！」\n慰め屋はそう言うと、二度と口を開かなかった。","zh-Hans":"“读安慰人的话让我羞愧！”\n寻求安慰的人说完，再也没开口。","zh-Hant":"「讀安慰人的話讓我羞愧！」\n尋求安慰的人說完，再也沒開口。"},
      {"x":464,"y":658,"width":404,"size":22,"en":"Puzzled, the little prince tilted his head and left\nthe planet. As he went on his way, he thought,\n“Grown-ups really are very strange.”","ja":"王子さまは首をかしげながらその星を去った。\n歩きながら、王子さまは思った。\n「大人って、ほんとうにへんだなあ」","zh-Hans":"小王子歪着脑袋，离开了那颗星球。\n他一边走一边想：\n“大人可真是奇怪啊。”","zh-Hant":"小王子歪著腦袋，離開了那顆星球。\n他一邊走一邊想：\n「大人可真是奇怪啊。」"}
    ]
  },
  "0146": {
    "height": 1611,
    "original": "하... 자살하고 싶다... 헉, 무슨 힘든 일 있어? 자살은 안 돼... 개똥밭을 굴러도 이승이 좋다잖아. 자살을 거꾸로 하면 살자래 (어휴... 촌스럽긴. 그런 같잖은 위로는 오히려 상대를 짜증나게만 할 뿐이지) (그렇게 유난떨면서 반응을 해대니까 니들 앞에서는 그냥 닥치고 있게 되는 거라고 바보들아) (이럴 때는 말야 상대방이 동질감을 느끼도록, 혼자가 아니라는 느낌을 가질 수 있게 해줘야 하는 거라고) (가볍게 위트도 섞어서 이렇게) 저기요? 같이 자살하실래요? 네? 제가 왜요... 혼자 죽으세요... 아, 네! 탕-! (알겠냐)",
    "transcript": {"ko":"하... 자살하고 싶다... 헉, 무슨 힘든 일 있어? 자살은 안 돼... 개똥밭을 굴러도 이승이 좋다잖아. 자살을 거꾸로 하면 살자래 (어휴... 촌스럽긴. 그런 같잖은 위로는 오히려 상대를 짜증나게만 할 뿐이지) (그렇게 유난떨면서 반응을 해대니까 니들 앞에서는 그냥 닥치고 있게 되는 거라고 바보들아) (이럴 때는 말야 상대방이 동질감을 느끼도록, 혼자가 아니라는 느낌을 가질 수 있게 해줘야 하는 거라고) (가볍게 위트도 섞어서 이렇게) 저기요? 같이 자살하실래요? 네? 제가 왜요... 혼자 죽으세요... 아, 네! 탕-! (알겠냐)","en":"Sigh… I wanna kill myself… Oh no, is something wrong? Don’t kill yourself… Even rolling in dog shit beats being dead, they say. Flip “suicide” in Korean and you get “let’s live.” (Ugh… How corny. That kind of lame-ass comfort just pisses people off.) (It’s because you make such a big deal of it that people end up keeping their mouths shut around you, you idiots.) (At times like this, you’ve got to make them feel you’re in the same boat, so they know they’re not alone.) (Throw in a little wit, like so.) Excuse me? Would you like to kill yourself with me? Huh? Why would I… Go die on your own… Oh, okay! BANG! (Get it?)","ja":"はぁ…自殺したい… えっ、何かつらいことでも？自殺なんてダメだよ… 犬のフンまみれでも生きてる方がマシって言うじゃん 韓国語で「自殺」を逆に読むと「生きよう」だって （やれやれ…ベタだな。そんなしょうもない慰め、かえって相手をイラつかせるだけだぞ） （そうやっていちいち大げさに騒ぐからお前らの前じゃ黙ってるしかなくなるんだよ、バカども） （こういう時はさ、仲間意識を持たせて自分はひとりじゃないんだって思わせてやらなきゃいけないんだよ） （ちょっとウィットも利かせて、こう） あのう？ 一緒に自殺しませんか？ え？ なんで私が… 一人で死んでください… あ、はい！ パンッ！ （わかったか）","zh-Hans":"唉……好想自杀…… 啊，你遇到什么难事了？可不能自杀啊…… 俗话说，就算在狗屎里打滚，也比死了好啊 听说韩语里“自杀”倒过来念就是“活下去吧” （唉……真老土。这种蹩脚的安慰只会让对方更烦躁。） （就因为你们反应这么夸张，人家才会在你们面前干脆闭嘴不说，一群笨蛋。） （这种时候啊，得让对方有种同病相怜的感觉，让人家知道自己并不是孤单一人。） （再加点幽默，就像这样。） 那个？ 要不要一起自杀？ 啊？我为什么要啊……您自己去死吧…… 啊，好的！ 砰——！ （懂了吗）","zh-Hant":"唉……好想自殺…… 啊，你碰到什麼難事了？可不能自殺啊…… 俗話說，就算在狗屎裡打滾，也比死了好啊 聽說韓文裡「自殺」倒過來唸就是「活下去吧」 （唉……真老套。這種爛安慰只會讓對方更煩而已。） （就是因為你們反應這麼誇張，人家才會在你們面前乾脆閉嘴不說，一群笨蛋。） （這種時候啊，得讓對方有種同病相憐的感覺，讓人家知道自己並不是孤單一人。） （再加點幽默，就像這樣。） 那個？ 要不要一起自殺？ 蛤？我幹嘛要啊……您自己去死吧…… 啊，好！ 砰——！ （懂了嗎）"},
    "mask": "masks/0146.png",
    "lines": [
      {"x":25,"y":79,"width":406,"size":27,"en":"Sigh… I wanna kill myself…","ja":"はぁ…自殺したい…","zh-Hans":"唉……好想自杀……","zh-Hant":"唉……好想自殺……"},
      {"x":463,"y":74,"width":239,"size":23,"en":"Oh no, is something wrong?\nDon’t kill yourself…","ja":"えっ、何かつらいことでも？\n自殺なんてダメだよ…","zh-Hans":"啊，你遇到什么难事了？\n可不能自杀啊……","zh-Hant":"啊，你碰到什麼難事了？\n可不能自殺啊……"},
      {"x":705,"y":104,"width":175,"size":20,"en":"Even rolling in dog shit\nbeats being dead,\nthey say.","ja":"犬のフンまみれでも\n生きてる方がマシって\n言うじゃん","zh-Hans":"俗话说，就算在狗屎里\n打滚，也比死了好啊","zh-Hant":"俗話說，就算在狗屎裡\n打滾，也比死了好啊"},
      {"x":466,"y":332,"width":409,"size":21,"en":"Flip “suicide” in Korean and you get “let’s live.”","ja":"韓国語で「自殺」を逆に読むと「生きよう」だって","zh-Hans":"听说韩语里“自杀”倒过来念就是“活下去吧”","zh-Hant":"聽說韓文裡「自殺」倒過來唸就是「活下去吧」"},
      {"x":20,"y":386,"width":420,"size":22,"en":"(Ugh… How corny. That kind of lame-ass\ncomfort just pisses people off.)","ja":"（やれやれ…ベタだな。そんなしょうもない\n慰め、かえって相手をイラつかせるだけだぞ）","zh-Hans":"（唉……真老土。这种蹩脚的安慰\n只会让对方更烦躁。）","zh-Hant":"（唉……真老套。這種爛安慰\n只會讓對方更煩而已。）"},
      {"x":462,"y":387,"width":411,"size":23,"en":"(It’s because you make such a big deal of it\nthat people end up keeping their mouths shut\naround you, you idiots.)","ja":"（そうやっていちいち大げさに騒ぐから\nお前らの前じゃ黙ってるしか\nなくなるんだよ、バカども）","zh-Hans":"（就因为你们反应这么夸张，\n人家才会在你们面前干脆闭嘴不说，\n一群笨蛋。）","zh-Hant":"（就是因為你們反應這麼誇張，\n人家才會在你們面前乾脆閉嘴不說，\n一群笨蛋。）"},
      {"x":20,"y":699,"width":419,"size":23,"en":"(At times like this, you’ve got to make them\nfeel you’re in the same boat, so they know\nthey’re not alone.)","ja":"（こういう時はさ、仲間意識を持たせて\n自分はひとりじゃないんだって\n思わせてやらなきゃいけないんだよ）","zh-Hans":"（这种时候啊，得让对方有种\n同病相怜的感觉，让人家知道\n自己并不是孤单一人。）","zh-Hant":"（這種時候啊，得讓對方有種\n同病相憐的感覺，讓人家知道\n自己並不是孤單一人。）"},
      {"x":462,"y":704,"width":412,"size":24,"en":"(Throw in a little wit, like so.)","ja":"（ちょっとウィットも利かせて、こう）","zh-Hans":"（再加点幽默，就像这样。）","zh-Hant":"（再加點幽默，就像這樣。）"},
      {"x":769,"y":778,"width":106,"size":25,"en":"Excuse me?","ja":"あのう？","zh-Hans":"那个？","zh-Hant":"那個？"},
      {"x":21,"y":1011,"width":387,"size":24,"en":"Would you like to kill yourself with me?","ja":"一緒に自殺しませんか？","zh-Hans":"要不要一起自杀？","zh-Hant":"要不要一起自殺？"},
      {"x":466,"y":1014,"width":412,"size":24,"en":"Huh? Why would I… Go die on your own…","ja":"え？ なんで私が… 一人で死んでください…","zh-Hans":"啊？我为什么要啊……您自己去死吧……","zh-Hant":"蛤？我幹嘛要啊……您自己去死吧……"},
      {"x":25,"y":1342,"width":209,"size":44,"en":"Oh, okay!","ja":"あ、はい！","zh-Hans":"啊，好的！","zh-Hant":"啊，好！"},
      {"x":734,"y":1382,"width":143,"size":48,"angle":-14,"weight":700,"en":"BANG!","ja":"パンッ！","zh-Hans":"砰——！","zh-Hant":"砰——！"},
      {"x":879,"y":1578,"width":130,"size":25,"align":"end","en":"(Get it?)","ja":"（わかったか）","zh-Hans":"（懂了吗）","zh-Hant":"（懂了嗎）"}
    ]
  },
  "0440": {
    "height": 954.17,
    "masks": ["M23.33 25.83H442.5V161.67H23.33Z","M460.83 25.0H879.17V160.83H460.83Z","M23.33 336.67H442.5V469.17H23.33Z","M461.67 336.67H878.33V433.33H461.67Z","M461.67 433.33H768.33V469.17H461.67Z","M23.33 645.83H442.5V810.83H23.33Z","M460.83 645.83H875.83V709.17H460.83Z"],
    "original": "인간의 몸에 사랑니와 같은 흔적기관이 있듯이 마음에는 흔적감정이 존재하는데요. 대표적으로 외로움이 있습니다 인류의 선조들에게 고립은 곧 죽음을 의미했기 때문에 영양소가 부족할 때 허기를 느끼는 것처럼 무리에서 멀어지면 외로움을 느꼈습니다 하지만 무리의 일원이 아닌 개인으로서 존재할 수 있게 된 현대에 이르러서 외로움이란 사랑니처럼 쓸모없이 걸리적거리기만 하는 감정이 되었고 현대인이 외로움을 느낄 때는 그것이 아직 원시시대를 사는 뇌의 단순한 착각이라는 것을 인지하고 적당히 굶어줄 필요만 있을 뿐입니다 우리가 외로움에 이끌려 타인의 관심을 구하는 행동에 부끄러움을 느끼는 것도 지금 우린 원시적 충동으로 삶을 구성하기에는 너무나 진보된 사회를 살아가고 있기 때문이고 개인이라는 너무나 중요한 현대적 가치를 더럽히는 행위이기 때문입니다",
    "transcript": {"ko":"인간의 몸에 사랑니와 같은 흔적기관이 있듯이 마음에는 흔적감정이 존재하는데요. 대표적으로 외로움이 있습니다 인류의 선조들에게 고립은 곧 죽음을 의미했기 때문에 영양소가 부족할 때 허기를 느끼는 것처럼 무리에서 멀어지면 외로움을 느꼈습니다 하지만 무리의 일원이 아닌 개인으로서 존재할 수 있게 된 현대에 이르러서 외로움이란 사랑니처럼 쓸모없이 걸리적거리기만 하는 감정이 되었고 현대인이 외로움을 느낄 때는 그것이 아직 원시시대를 사는 뇌의 단순한 착각이라는 것을 인지하고 적당히 굶어줄 필요만 있을 뿐입니다 우리가 외로움에 이끌려 타인의 관심을 구하는 행동에 부끄러움을 느끼는 것도 지금 우린 원시적 충동으로 삶을 구성하기에는 너무나 진보된 사회를 살아가고 있기 때문이고 개인이라는 너무나 중요한 현대적 가치를 더럽히는 행위이기 때문입니다","en":"Just as the body has vestigial organs like wisdom teeth, the mind has vestigial emotions. Loneliness is a prime example. For our ancestors, isolation meant death. They felt lonely when they strayed from the group, just as they felt hungry when they lacked nutrients. But now we can exist as individuals rather than members of a group. Like wisdom teeth, loneliness is useless and just gets in the way. So when we feel lonely today, we need only recognize it as a simple error by a brain still living in the Stone Age, and go a little hungry. The reason we feel ashamed when loneliness drives us to seek attention is that the society we live in today is far too advanced for us to build our lives around primitive urges, and that doing so defiles that most precious modern value, the individual.","ja":"体に親知らずのような痕跡器官があるように、心にも痕跡感情があります。その代表例が孤独感です。 祖先にとって孤立は死を意味したので、栄養が足りないと空腹を感じるように、群れから離れると孤独を感じました。 でも群れの一員ではなく個人として生きられる現代では、孤独感は親知らずのように何の役にも立たず、ただ邪魔なだけの感情になりました。 現代人が孤独を感じたら、まだ原始時代を生きている脳の単なる勘違いだと認識して、適度に空腹を我慢すればいいだけです。 孤独に駆られて人の関心を求めることを恥ずかしく思うのも、今の私たちが、原始的な衝動で人生を組み立てるにはあまりにも進んだ社会に生きているからであり、 そして「個人」という極めて大切な現代の価値を汚す行為だからです。","zh-Hans":"就像人体有智齿这样的退化器官，人的内心也有退化情绪。孤独感就是典型的例子。 对我们的祖先来说，孤立就意味着死亡。所以，就像缺乏营养会感到饥饿一样，一离开群体，他们就会感到孤独。 可到了现代，人能以个体的身份存在，不必再是群体的一员。孤独感也就成了和智齿一样毫无用处、只会碍事的情绪。 所以现代人感到孤独时，只需认识到这不过是还活在原始时代的大脑产生的错觉，适当饿一饿就行了。 我们因孤独而寻求别人关注时，之所以会为这种行为感到羞耻，也是因为我们如今生活的社会太过先进，早已不容我们再靠原始冲动来构建人生， 也因为这种行为玷污了「个体」这一无比重要的现代价值。","zh-Hant":"就像人體有智齒這樣的退化器官，人的內心也有退化情緒。孤獨感就是典型的例子。 對我們的祖先來說，孤立就意味著死亡。所以，就像缺乏營養會感到飢餓一樣，一離開群體，他們就會感到孤獨。 可到了現代，人能以個體的身分存在，不必再是群體的一員。孤獨感也就成了和智齒一樣毫無用處、只會礙事的情緒。 所以現代人感到孤獨時，只需認識到這不過是還活在原始時代的大腦產生的錯覺，適當餓一餓就行了。 我們因孤獨而尋求別人關注時，之所以會為這種行為感到羞恥，也是因為我們如今生活的社會太過先進，早已不容我們再靠原始衝動來構築人生， 也因為這種行為玷污了「個體」這一無比重要的現代價值。"},
    "lines": [
      {"x":27,"y":51,"width":412,"size":22.7,"en":"Just as the body has vestigial organs\nlike wisdom teeth, the mind has\nvestigial emotions. Loneliness\nis a prime example.","ja":"体に親知らずのような痕跡器官が\nあるように、心にも痕跡感情が\nあります。その代表例が孤独感です。","zh-Hans":"就像人体有智齿这样的退化器官，\n人的内心也有退化情绪。\n孤独感就是典型的例子。","zh-Hant":"就像人體有智齒這樣的退化器官，\n人的內心也有退化情緒。\n孤獨感就是典型的例子。"},
      {"x":465,"y":51,"width":412,"size":22.7,"en":"For our ancestors, isolation meant death.\nThey felt lonely when they strayed\nfrom the group, just as they felt hungry\nwhen they lacked nutrients.","ja":"祖先にとって孤立は死を意味したので、\n栄養が足りないと空腹を感じるように、\n群れから離れると孤独を感じました。","zh-Hans":"对我们的祖先来说，孤立就意味着死亡。\n所以，就像缺乏营养会感到饥饿一样，\n一离开群体，他们就会感到孤独。","zh-Hant":"對我們的祖先來說，孤立就意味著死亡。\n所以，就像缺乏營養會感到飢餓一樣，\n一離開群體，他們就會感到孤獨。"},
      {"x":27,"y":360,"width":411,"size":22.7,"en":"But now we can exist as individuals\nrather than members of a group.\nLike wisdom teeth, loneliness is useless\nand just gets in the way.","ja":"でも群れの一員ではなく個人として\n生きられる現代では、孤独感は\n親知らずのように何の役にも立たず、\nただ邪魔なだけの感情になりました。","zh-Hans":"可到了现代，人能以个体的身份存在，\n不必再是群体的一员。孤独感也就\n成了和智齿一样毫无用处、\n只会碍事的情绪。","zh-Hant":"可到了現代，人能以個體的身分存在，\n不必再是群體的一員。孤獨感也就\n成了和智齒一樣毫無用處、\n只會礙事的情緒。"},
      {"x":465,"y":360,"width":410,"size":22.7,"en":"So when we feel lonely today, we need\nonly recognize it as a simple error by\na brain still living in the Stone Age,\nand go a little hungry.","ja":"現代人が孤独を感じたら、まだ原始時代を\n生きている脳の単なる勘違いだと\n認識して、適度に空腹を我慢すれば\nいいだけです。","zh-Hans":"所以现代人感到孤独时，只需认识到\n这不过是还活在原始时代的大脑\n产生的错觉，适当饿一饿\n就行了。","zh-Hant":"所以現代人感到孤獨時，只需認識到\n這不過是還活在原始時代的大腦\n產生的錯覺，適當餓一餓\n就行了。"},
      {"x":27,"y":670,"width":410,"size":23,"en":"The reason we feel ashamed when\nloneliness drives us to seek attention\nis that the society we live in today\nis far too advanced for us to build\nour lives around primitive urges,","ja":"孤独に駆られて人の関心を求めることを\n恥ずかしく思うのも、今の私たちが、\n原始的な衝動で人生を組み立てるには\nあまりにも進んだ社会に\n生きているからであり、","zh-Hans":"我们因孤独而寻求别人关注时，\n之所以会为这种行为感到羞耻，\n也是因为我们如今生活的社会\n太过先进，早已不容我们再靠\n原始冲动来构建人生，","zh-Hant":"我們因孤獨而尋求別人關注時，\n之所以會為這種行為感到羞恥，\n也是因為我們如今生活的社會\n太過先進，早已不容我們再靠\n原始衝動來構築人生，"},
      {"x":465,"y":670,"width":411,"size":22.6,"en":"and that doing so defiles that most\nprecious modern value, the individual.","ja":"そして「個人」という極めて大切な\n現代の価値を汚す行為だからです。","zh-Hans":"也因为这种行为玷污了「个体」这一\n无比重要的现代价值。","zh-Hant":"也因為這種行為玷污了「個體」這一\n無比重要的現代價值。"}
    ]
  },
  "1139": {
    "height": 958.33,
    "original": "회피애착유형의 삶은 단순하다. 자신에게 필요 없는 관계는 가차 없이 버리고, 꼭 필요한 관계로 자신의 퍼스널스페이스를 채우는 것이다 놀라운 건 버림으로써 삶의 에너지를 얻는다는 사실이다. 회피애착유형들은 하나같이 관계를 버리고 ‘더 행복해졌다’ 말한다 그러나 회피애착유형을 단순히 ‘사람을 버리는 사람’이라고 정의하기는 어렵다. ‘버리는 행위’는 그저 ‘수단’일 뿐, ‘목표’가 아니기 때문이다. 엔트로피의 법칙에 따르면 모든 관계는 시간이 지남에 따라 무너지기 마련이다. 그리고 관계 회복을 위해서는 ‘에너지’가 필요하다 관계가 다양할수록 그것들을 회복하는 데 더 많은 에너지가 들지만 회피애착유형들은 자신에게 꼭 필요한 관계만 남겨두었으니, 더 적은 에너지를 들여 관계를 유지할 수 있다 그렇게 남는 에너지는 오롯이 자신을 위해 쓸 수 있으니 사람을 버림으로써 에너지를 얻는 듯한 착각이 드는 건 아닐까?",
    "transcript": {"ko":"회피애착유형의 삶은 단순하다. 자신에게 필요 없는 관계는 가차 없이 버리고, 꼭 필요한 관계로 자신의 퍼스널스페이스를 채우는 것이다 놀라운 건 버림으로써 삶의 에너지를 얻는다는 사실이다. 회피애착유형들은 하나같이 관계를 버리고 ‘더 행복해졌다’ 말한다 그러나 회피애착유형을 단순히 ‘사람을 버리는 사람’이라고 정의하기는 어렵다. ‘버리는 행위’는 그저 ‘수단’일 뿐, ‘목표’가 아니기 때문이다. 엔트로피의 법칙에 따르면 모든 관계는 시간이 지남에 따라 무너지기 마련이다. 그리고 관계 회복을 위해서는 ‘에너지’가 필요하다 관계가 다양할수록 그것들을 회복하는 데 더 많은 에너지가 들지만 회피애착유형들은 자신에게 꼭 필요한 관계만 남겨두었으니, 더 적은 에너지를 들여 관계를 유지할 수 있다 그렇게 남는 에너지는 오롯이 자신을 위해 쓸 수 있으니 사람을 버림으로써 에너지를 얻는 듯한 착각이 드는 건 아닐까?","en":"Life is simple for the avoidantly attached. Ruthlessly discard relationships you don’t need and fill your personal space with the ones you can’t do without. What’s surprising is that discarding ties gives them energy to live. Every last one says that since cutting ties, “I’m happier.” Yet it’s hard to define avoidant types simply as “people who discard people.” The act of “discarding” is just a “means,” not the “end.” According to the law of entropy, all relationships inevitably fall apart over time. And putting them back together takes “energy.” The more varied your relationships, the more energy it takes to repair them. But avoidant types keep only the ones they truly need, so it takes less energy to maintain them. All that leftover energy is theirs alone. Could that be why discarding people gives the illusion of gaining energy?","ja":"回避型愛着の人の暮らしはシンプルだ。不要な人間関係は容赦なく捨て、必要不可欠な関係で自分のパーソナルスペースを満たす。 驚くのは、捨てることで生きる力を得ることだ。回避型の人は口を揃えて人間関係を捨てて「前より幸せになった」と言う。 だが回避型を単に「人を捨てる人」と定義するのは難しい。「捨てる行為」はあくまで「手段」であって、「目的」ではないからだ。 エントロピーの法則によれば、どんな関係も時とともに必ず崩れる。そして関係の修復には「エネルギー」が必要だ。 関係が多様なほど修復に多くのエネルギーが要る。だが回避型の人は自分に必要不可欠な関係しか残していないので、より少ないエネルギーで関係を維持できる。 余ったエネルギーを全部自分のために使えるから、人を捨てることで力を得たように錯覚するのではないか？","zh-Hans":"回避型依恋者的生活很简单。毫不留情地扔掉不需要的关系，用必不可少的关系填满自己的私人空间。 惊人的是，扔掉关系反而能获得生活的能量。回避型依恋者无一例外都说，扔掉关系后自己「更幸福了」。 但很难把回避型依恋者简单定义为「扔掉别人的人」。因为「扔掉」这个行为只是「手段」，并非「目的」。 根据熵定律，一切关系都会随着时间的推移而瓦解。而修复关系需要「能量」。 关系越多样，修复它们就越费能量。但回避型依恋者只留下了自己必不可少的关系，所以用更少的能量就能维持这些关系。 剩下的能量全都能用在自己身上，这才让他们产生了扔掉别人就能获得能量的错觉吧？","zh-Hant":"逃避型依附者的生活很簡單。毫不留情地丟掉不需要的關係，用不可或缺的關係填滿自己的私人空間。 驚人的是，丟掉關係反而能獲得生活的能量。逃避型依附者無一例外都說，丟掉關係後自己「更幸福了」。 但很難把逃避型依附者簡單定義為「丟掉別人的人」。因為「丟掉」這個行為只是「手段」，並非「目的」。 根據熵定律，一切關係都會隨著時間的推移而瓦解。而修復關係需要「能量」。 關係越多樣，修復它們就越費能量。但逃避型依附者只留下了自己不可或缺的關係，所以用更少的能量就能維持這些關係。 剩下的能量全都能用在自己身上，這才讓他們產生了丟掉別人就能獲得能量的錯覺吧？"},
    "mask": "masks/1139-proof.png",
    "lines": [
      {"x":28,"y":47,"width":411,"size":22,"en":"Life is simple for the avoidantly attached.\nRuthlessly discard relationships you don’t\nneed and fill your personal space with\nthe ones you can’t do without.","ja":"回避型愛着の人の暮らしはシンプルだ。\n不要な人間関係は容赦なく捨て、\n必要不可欠な関係で自分の\nパーソナルスペースを満たす。","zh-Hans":"回避型依恋者的生活很简单。\n毫不留情地扔掉不需要的关系，\n用必不可少的关系填满\n自己的私人空间。","zh-Hant":"逃避型依附者的生活很簡單。\n毫不留情地丟掉不需要的關係，\n用不可或缺的關係填滿\n自己的私人空間。"},
      {"x":465,"y":46,"width":407,"size":21.5,"en":"What’s surprising is that discarding ties\ngives them energy to live. Every last one\nsays that since cutting ties,\n“I’m happier.”","ja":"驚くのは、捨てることで生きる力を\n得ることだ。回避型の人は口を揃えて\n人間関係を捨てて「前より\n幸せになった」と言う。","zh-Hans":"惊人的是，扔掉关系反而能获得生活的能量。\n回避型依恋者无一例外都说，\n扔掉关系后自己「更幸福了」。","zh-Hant":"驚人的是，丟掉關係反而能獲得生活的能量。\n逃避型依附者無一例外都說，\n丟掉關係後自己「更幸福了」。"},
      {"x":28,"y":358,"width":411,"size":23,"en":"Yet it’s hard to define avoidant types\nsimply as “people who discard people.”\nThe act of “discarding” is just a “means,”\nnot the “end.”","ja":"だが回避型を単に「人を捨てる人」と\n定義するのは難しい。「捨てる行為」は\nあくまで「手段」であって、\n「目的」ではないからだ。","zh-Hans":"但很难把回避型依恋者简单定义为\n「扔掉别人的人」。因为「扔掉」\n这个行为只是「手段」，\n并非「目的」。","zh-Hant":"但很難把逃避型依附者簡單定義為\n「丟掉別人的人」。因為「丟掉」\n這個行為只是「手段」，\n並非「目的」。"},
      {"x":465,"y":358,"width":410,"size":23,"en":"According to the law of entropy,\nall relationships inevitably fall apart\nover time. And putting them back\ntogether takes “energy.”","ja":"エントロピーの法則によれば、\nどんな関係も時とともに必ず崩れる。\nそして関係の修復には\n「エネルギー」が必要だ。","zh-Hans":"根据熵定律，一切关系都会\n随着时间的推移而瓦解。\n而修复关系需要「能量」。","zh-Hant":"根據熵定律，一切關係都會\n隨著時間的推移而瓦解。\n而修復關係需要「能量」。"},
      {"x":28,"y":668,"width":410,"size":23,"en":"The more varied your relationships,\nthe more energy it takes to repair them.\nBut avoidant types keep only the ones\nthey truly need, so it takes less energy\nto maintain them.","ja":"関係が多様なほど修復に多くの\nエネルギーが要る。だが回避型の人は\n自分に必要不可欠な関係しか\n残していないので、より少ない\nエネルギーで関係を維持できる。","zh-Hans":"关系越多样，修复它们就越费能量。\n但回避型依恋者只留下了\n自己必不可少的关系，\n所以用更少的能量\n就能维持这些关系。","zh-Hant":"關係越多樣，修復它們就越費能量。\n但逃避型依附者只留下了\n自己不可或缺的關係，\n所以用更少的能量\n就能維持這些關係。"},
      {"x":465,"y":668,"width":411,"size":22.5,"en":"All that leftover energy is theirs alone.\nCould that be why discarding people\ngives the illusion of gaining energy?","ja":"余ったエネルギーを全部自分のために\n使えるから、人を捨てることで力を\n得たように錯覚するのではないか？","zh-Hans":"剩下的能量全都能用在自己身上，\n这才让他们产生了扔掉别人\n就能获得能量的错觉吧？","zh-Hant":"剩下的能量全都能用在自己身上，\n這才讓他們產生了丟掉別人\n就能獲得能量的錯覺吧？"}
    ]
  },
  "1199": {
    "height": 949.17,
    "masks": ["M24 20H319V84H24Z","M319 20H438V82H319Z","M24 80H110V118H24Z","M27 226H239V250H27Z","M24 254H248V281H24Z","M24 284H264V309H24Z","M461 20H880V51H461Z","M461 50H651V81.5H461Z","M469 215H875V311H469Z","M25 330H435V394H25Z","M25 393H140V428H25Z","M26 533H438V619.5H26Z","M462 331H879V400H462Z","M462 400H593V431H462Z","M593 400H609V423H593Z","M609 400H877V428H609Z","M24 640H441V738H24Z","M24 738H222V772H24Z","M360 753H405V920H360Z","M463 640H879V738H463Z"],
    "original": "개미를 몇 번 겪어보니까 느끼는 게 바퀴벌레는 최소한 염치는 있었다는 것이다 너무 배고프지만 우리의 친구 인간이 자리를 비울 때까지 참아야겠다 배려는 경험에서 나온다고 이게 바로 짬밥의 차이일까 ※바퀴벌레의 짬은 약 3억 5천만 년인 것에 비해 개미 짬은 고작 1억 4천만 년 정도에 불과하다. 하지만 개미는 동물 중 하나의 과(科)로써는 가장 성공적으로 번성하고 있는 종류 ※개미 수를 모두 합치면 약 1경~2경 마리고, 무게를 모두 합하면 모든 인간의 무게를 모두 합친 것과 비슷하다고 한다 쓸모없어지면 자신들의 여왕도 굴 밖으로 끌어내서 숙청해버리는 비열함(실용주의)의 극을 달리는 놈들이다 자연이라는 게 이딴 식으로 돌아가고 있는데 이렇게 보면 식민주의 이데올로기 같은 것들도 사실 대자연의 선물인 것이 아닐까 無爲自然 우리가 돌아갈 곳은 자연이 아닌 것이다 알고보니 우리는 그냥 계속 그곳으로부터 도망가야만 하는 것이다",
    "transcript": {"ko":"개미를 몇 번 겪어보니까 느끼는 게 바퀴벌레는 최소한 염치는 있었다는 것이다 너무 배고프지만 우리의 친구 인간이 자리를 비울 때까지 참아야겠다 배려는 경험에서 나온다고 이게 바로 짬밥의 차이일까 ※바퀴벌레의 짬은 약 3억 5천만 년인 것에 비해 개미 짬은 고작 1억 4천만 년 정도에 불과하다. 하지만 개미는 동물 중 하나의 과(科)로써는 가장 성공적으로 번성하고 있는 종류 ※개미 수를 모두 합치면 약 1경~2경 마리고, 무게를 모두 합하면 모든 인간의 무게를 모두 합친 것과 비슷하다고 한다 쓸모없어지면 자신들의 여왕도 굴 밖으로 끌어내서 숙청해버리는 비열함(실용주의)의 극을 달리는 놈들이다 자연이라는 게 이딴 식으로 돌아가고 있는데 이렇게 보면 식민주의 이데올로기 같은 것들도 사실 대자연의 선물인 것이 아닐까 無爲自然 우리가 돌아갈 곳은 자연이 아닌 것이다 알고보니 우리는 그냥 계속 그곳으로부터 도망가야만 하는 것이다","en":"A few run-ins with ants taught me one thing. At least cockroaches had some decency. I'm starving, but I'll wait till our human friend steps out. They say consideration comes with experience. Is it seniority, then? ※ Roaches have about 350 million years on the job. Ants have only put in 140 million or so. And yet, of all the families in the animal kingdom, ants have thrived the most. ※ There are some 10 to 20 quadrillion ants. Put them all on a scale and they supposedly weigh about as much as all of humanity. These bastards take treachery (pragmatism) to such extremes they'll drag their own queen out of the nest and purge her once she's useless. If this is how the hell nature works, maybe even things like colonial ideology are gifts from Mother Nature after all. Let nature take its course Nature isn't where we ought to go back to. Turns out we just have to keep running away from it.","ja":"何度かアリにやられて思った。ゴキブリにはまだ恥じらいがあったんだな、と。 腹ぺこだけど、友達の人間が席を外すまで我慢しよう。 気遣いは経験からというが、これが年季の差か？ ※ ゴキブリの勤続年数が約３億５千万年なのに対し、アリはたったの１億４千万年ほど。 しかし動物界で一つの科として最も繁栄を遂げているのはアリだ。 ※ アリは全部で約１京〜２京匹。全部合わせると、全人類を合わせたのとほぼ同じ重さになるそうだ。 卑劣さ（実用主義）もここに極まれり。こいつらは用済みとなれば自分たちの女王まで巣の外に引きずり出して粛清する。 自然がこんな調子で回ってるんじゃ、植民地主義のイデオロギーなんかも実は大自然からの贈り物なんじゃないだろうか。 無為自然 我々が帰るべき場所は自然ではない。どうやら我々は、ただそこからずっと逃げ続けるしかないのだ。","zh-Hans":"跟蚂蚁打了几次交道，我才发现，蟑螂起码还知道不好意思。 好饿啊，还是忍到咱们的人类朋友走开了再吃吧。 都说有了阅历才懂得替人着想。这就是资历的差距吗？ ※ 蟑螂的工龄约有三亿五千万年，相比之下，蚂蚁的工龄不过区区一亿四千万年。 可要论整个动物界里哪一科繁衍得最成功，那还得数蚁科。 ※ 蚂蚁总共约有一亿亿到两亿亿只，据说加起来，跟全人类加在一起差不多重。 这帮家伙卑鄙（务实）到了极点，连自家的蚁后一旦没了用处，也会被它们拖出巢穴，清洗掉。 大自然就是这么个操蛋的运作方式。这么一想，连殖民主义意识形态之类的，没准儿也是大自然的馈赠吧？ 无为自然 自然并不是我们该回归的地方。原来我们只能一直逃，一直逃离自然。","zh-Hant":"跟螞蟻打了幾次交道，我才發現，蟑螂起碼還知道不好意思。 好餓啊，還是忍到咱們的人類朋友走開了再吃吧。 都說有了閱歷才懂得替人著想。這就是資歷的差距嗎？ ※ 蟑螂的年資約有三億五千萬年，相較之下，螞蟻的年資不過區區一億四千萬年。 可要論整個動物界裡哪一科繁衍得最成功，那還得數蟻科。 ※ 螞蟻總共約有一京到兩京隻，據說加起來，跟全人類加在一起差不多重。 這幫傢伙卑鄙（務實）到了極點，連自家的蟻后一旦沒了用處，也會被牠們拖出巢穴，清洗掉。 大自然就是這麼個狗屁運作方式。這麼一想，連殖民主義意識形態之類的，搞不好也是大自然的饋贈吧？ 無為自然 自然並不是我們該回歸的地方。原來我們只能一直逃，一直逃離自然。"},
    "lines": [
      {"x":26,"y":43,"width":411,"size":23,"en":"A few run-ins with ants taught me one thing.\nAt least cockroaches had some decency.","ja":"何度かアリにやられて思った。ゴキブリには\nまだ恥じらいがあったんだな、と。","zh-Hans":"跟蚂蚁打了几次交道，我才发现，\n蟑螂起码还知道不好意思。","zh-Hant":"跟螞蟻打了幾次交道，我才發現，\n蟑螂起碼還知道不好意思。"},
      {"x":32,"y":245,"width":207,"size":20,"en":"I'm starving, but I'll wait\ntill our human friend\nsteps out.","ja":"腹ぺこだけど、友達の\n人間が席を外すまで\n我慢しよう。","zh-Hans":"好饿啊，还是忍到\n咱们的人类朋友\n走开了再吃吧。","zh-Hant":"好餓啊，還是忍到\n咱們的人類朋友\n走開了再吃吧。"},
      {"x":463,"y":43,"width":413,"size":22,"en":"They say consideration comes with experience.\nIs it seniority, then?","ja":"気遣いは経験からというが、これが\n年季の差か？","zh-Hans":"都说有了阅历才懂得替人着想。这就是\n资历的差距吗？","zh-Hant":"都說有了閱歷才懂得替人著想。這就是\n資歷的差距嗎？"},
      {"x":472,"y":240,"width":398,"size":23,"en":"※ Roaches have about 350 million years\non the job. Ants have only put in\n140 million or so.","ja":"※ ゴキブリの勤続年数が約３億５千万年\nなのに対し、アリはたったの\n１億４千万年ほど。","zh-Hans":"※ 蟑螂的工龄约有三亿五千万年，\n相比之下，蚂蚁的工龄不过\n区区一亿四千万年。","zh-Hant":"※ 蟑螂的年資約有三億五千萬年，\n相較之下，螞蟻的年資不過\n區區一億四千萬年。"},
      {"x":27,"y":354,"width":410,"size":23,"en":"And yet, of all the families in the animal\nkingdom, ants have thrived the most.","ja":"しかし動物界で一つの科として最も\n繁栄を遂げているのはアリだ。","zh-Hans":"可要论整个动物界里哪一科\n繁衍得最成功，那还得数蚁科。","zh-Hant":"可要論整個動物界裡哪一科\n繁衍得最成功，那還得數蟻科。"},
      {"x":29,"y":556,"width":405,"size":21,"en":"※ There are some 10 to 20 quadrillion ants.\nPut them all on a scale and they supposedly\nweigh about as much as all of humanity.","ja":"※ アリは全部で約１京〜２京匹。\n全部合わせると、全人類を合わせたのと\nほぼ同じ重さになるそうだ。","zh-Hans":"※ 蚂蚁总共约有一亿亿到两亿亿只，\n据说加起来，跟全人类加在一起\n差不多重。","zh-Hant":"※ 螞蟻總共約有一京到兩京隻，\n據說加起來，跟全人類加在一起\n差不多重。"},
      {"x":464,"y":354,"width":411,"size":23,"en":"These bastards take treachery (pragmatism)\nto such extremes they'll drag their own queen\nout of the nest and purge her once she's useless.","ja":"卑劣さ（実用主義）もここに極まれり。\nこいつらは用済みとなれば自分たちの女王\nまで巣の外に引きずり出して粛清する。","zh-Hans":"这帮家伙卑鄙（务实）到了极点，\n连自家的蚁后一旦没了用处，也会被\n它们拖出巢穴，清洗掉。","zh-Hant":"這幫傢伙卑鄙（務實）到了極點，\n連自家的蟻后一旦沒了用處，也會被\n牠們拖出巢穴，清洗掉。"},
      {"x":26,"y":665,"width":411,"size":23,"en":"If this is how the hell nature works,\nmaybe even things like colonial ideology\nare gifts from Mother Nature\nafter all.","ja":"自然がこんな調子で回ってるんじゃ、\n植民地主義のイデオロギーなんかも\n実は大自然からの贈り物なんじゃ\nないだろうか。","zh-Hans":"大自然就是这么个操蛋的运作方式。\n这么一想，连殖民主义意识形态\n之类的，没准儿也是大自然的\n馈赠吧？","zh-Hant":"大自然就是這麼個狗屁運作方式。\n這麼一想，連殖民主義意識形態\n之類的，搞不好也是大自然的\n饋贈吧？"},
      {"x":383,"y":789,"width":106,"size":29,"align":"middle","en":"Let\nnature\ntake its\ncourse","ja":"無\n為\n自\n然","zh-Hans":"无\n为\n自\n然","zh-Hant":"無\n為\n自\n然"},
      {"x":465,"y":665,"width":409,"size":24,"en":"Nature isn't where we ought to go back to.\nTurns out we just have to keep running\naway from it.","ja":"我々が帰るべき場所は自然ではない。\nどうやら我々は、ただそこからずっと\n逃げ続けるしかないのだ。","zh-Hans":"自然并不是我们该回归的地方。\n原来我们只能一直逃，\n一直逃离自然。","zh-Hant":"自然並不是我們該回歸的地方。\n原來我們只能一直逃，\n一直逃離自然。"}
    ]
  },
  "1200": {
    "height": 958.33,
    "masks": ["M24 26H441V125H24Z","M332 215H354V235H332Z","M356 215H444V238H356Z","M332 245H355V268H332Z","M362 244H444V268H362Z","M332 273H353V297H332Z","M355 290H377V294H355Z","M357 273H375V278H357Z","M368 270H444V301H368Z","M332 302H354V317H332Z","M362 302H444V317H362Z","M462 25H866V125H462Z","M23 335H443V470H23Z","M461 335H879V466H461Z","M461 467H672V505H461Z","M24 644H440V741H24Z","M24 862H171V929H24Z","M461 644H879V744H461Z"],
    "original": "내가 무슨 글에서 봤는데 생전에 가난했던 유명한 예술가의 이미지는 후대에 꾸며진 거라더라고 그치 예술가가 이슬만 먹고 사는 것도 아니고 원래 가난하면 예술을 하면 안 되는데 사람들에게 희망을 주고 싶어서 말이야 결과는 너무 끔찍했지 하늘을 날고 싶어하는 사람한테 별생각 없이 너도 날 수 있다고 했더니 바로 냅다 절벽에서 뛰어내려버리는거야 그래도 다행인 건 그렇게 뛰어내린 사람이 지금은 너무 많아져서 이젠 뛰어내려도 먼저 떨어진 시체들 위로 떨어지기 때문에 바로 죽진 않는대 (예술인 지원제도) 근데 문제는 그걸 보고 앞으로 그들 위로 떨어질 수많은 예술가지망생들이야 예술가는 죽지 않는다 점점 더 과잉공급이라 가격은 자꾸만 떨어지는데 지원금은 한정되어있어서 결국은 다 죽는다더라",
    "transcript": {"ko":"내가 무슨 글에서 봤는데 생전에 가난했던 유명한 예술가의 이미지는 후대에 꾸며진 거라더라고 그치 예술가가 이슬만 먹고 사는 것도 아니고 원래 가난하면 예술을 하면 안 되는데 사람들에게 희망을 주고 싶어서 말이야 결과는 너무 끔찍했지 하늘을 날고 싶어하는 사람한테 별생각 없이 너도 날 수 있다고 했더니 바로 냅다 절벽에서 뛰어내려버리는거야 그래도 다행인 건 그렇게 뛰어내린 사람이 지금은 너무 많아져서 이젠 뛰어내려도 먼저 떨어진 시체들 위로 떨어지기 때문에 바로 죽진 않는대 (예술인 지원제도) 근데 문제는 그걸 보고 앞으로 그들 위로 떨어질 수많은 예술가지망생들이야 예술가는 죽지 않는다 점점 더 과잉공급이라 가격은 자꾸만 떨어지는데 지원금은 한정되어있어서 결국은 다 죽는다더라","en":"I read somewhere that the whole image of famous artists being dirt poor in their lifetime was made up by later generations. Right. Artists can't live on dew alone. Really, if you're poor, you shouldn't go into art. But they wanted to give people hope, you know? The results were horrific. You tell someone who dreams of flying, “You can fly too,” without thinking much of it, and off they go, straight over a cliff. The good news is, so many people have jumped by now that anyone who jumps lands on the bodies of those who fell first. So I hear they don't die right away anymore. (Support program for artists) The problem is all the aspiring artists who'll see that and come crashing down on top of them. Artists never die. The glut keeps growing, so prices keep falling. But there's only so much grant money to go around. I hear they all die in the end.","ja":"どこかで読んだんだけど、有名な芸術家が生前は貧乏だったっていうイメージは、後世の人が作り上げたんだって。 だよな。芸術家も霞じゃ食っていけない。 本来、貧乏なら芸術なんてやっちゃいけないんだけどさ、みんなに希望を持たせたくてね。 結果は悲惨だったよ。空を飛びたがってる人に、何の気なしに「君も飛べるよ」って言ったら、いきなり崖から飛び降りちゃうんだもん。 でも幸い、そうやって飛び降りた人がもう大勢いるから、今は飛び降りても先に落ちた人の死体の上に落ちるんで、すぐには死なないんだって。 （芸術家支援制度） でも問題は、それを見てこれからその上に落ちてくる、無数の芸術家の卵たちなんだ。 芸術家は死なない 供給過剰で値段は下がる一方なのに、助成金には限りがあるから、結局みんな死ぬんだってさ。","zh-Hans":"我在哪儿读到过，说那些有名的艺术家生前穷困潦倒的形象，都是后人编出来的。 也是，艺术家又不能光靠喝露水活着。 照理说，穷人就不该搞艺术，可他们想给大伙儿一点希望嘛。 结果惨透了。人家想飞上天，你没多想就随口说了句“你也能飞”，人家立马就从悬崖上跳下去了。 好在这么跳下去的人实在太多了，现在再跳，也会落在先掉下去的那些人的尸体上，所以听说已经不会当场死了。 （艺术家扶持制度） 可问题是，今后会有无数想当艺术家的人看了这一幕，也跟着掉到他们身上。 艺术家不会死 供过于求的情况越来越严重，价格一跌再跌，可补助金就那么多，听说最后还是全死了。","zh-Hant":"我在哪裡讀到過，說那些有名的藝術家生前窮困潦倒的形象，都是後人編出來的。 也是，藝術家又不能光靠喝露水活著。 照理說，窮人就不該搞藝術，可他們想給大家一點希望嘛。 結果慘透了。人家想飛上天，你沒多想就隨口說了句「你也能飛」，人家立刻就從懸崖上跳下去了。 好在這麼跳下去的人實在太多了，現在再跳，也會落在先掉下去的那些人的屍體上，所以聽說已經不會當場死了。 （藝術家補助制度） 可問題是，今後會有無數想當藝術家的人看了這一幕，也跟著掉到他們身上。 藝術家不會死 供過於求的情況越來越嚴重，價格一跌再跌，可補助金就那麼多，聽說最後還是全死了。"},
    "lines": [
      {"x":27,"y":49,"width":411,"size":23,"en":"I read somewhere that the whole image of\nfamous artists being dirt poor in their lifetime\nwas made up by later generations.","ja":"どこかで読んだんだけど、有名な芸術家が\n生前は貧乏だったっていうイメージは、\n後世の人が作り上げたんだって。","zh-Hans":"我在哪儿读到过，说那些有名的艺术家\n生前穷困潦倒的形象，\n都是后人编出来的。","zh-Hant":"我在哪裡讀到過，說那些有名的藝術家\n生前窮困潦倒的形象，\n都是後人編出來的。"},
      {"x":370,"y":225,"width":70,"size":18,"en":"Right.\nArtists\ncan't live\non dew\nalone.","ja":"だよな。\n芸術家も\n霞じゃ\n食って\nいけない。","zh-Hans":"也是，\n艺术家又\n不能光靠\n喝露水\n活着。","zh-Hant":"也是，\n藝術家又\n不能光靠\n喝露水\n活著。"},
      {"x":464,"y":50,"width":409,"size":24,"en":"Really, if you're poor, you shouldn't go into art.\nBut they wanted to give people hope,\nyou know?","ja":"本来、貧乏なら芸術なんてやっちゃ\nいけないんだけどさ、みんなに希望を\n持たせたくてね。","zh-Hans":"照理说，穷人就不该搞艺术，\n可他们想给大伙儿一点希望嘛。","zh-Hant":"照理說，窮人就不該搞藝術，\n可他們想給大家一點希望嘛。"},
      {"x":26,"y":361,"width":412,"size":24,"en":"The results were horrific. You tell someone\nwho dreams of flying, “You can fly too,”\nwithout thinking much of it, and off they go,\nstraight over a cliff.","ja":"結果は悲惨だったよ。空を飛びたがってる\n人に、何の気なしに「君も飛べるよ」って\n言ったら、いきなり崖から飛び降りちゃう\nんだもん。","zh-Hans":"结果惨透了。人家想飞上天，\n你没多想就随口说了句“你也能飞”，\n人家立马就从悬崖上跳下去了。","zh-Hant":"結果慘透了。人家想飛上天，\n你沒多想就隨口說了句「你也能飛」，\n人家立刻就從懸崖上跳下去了。"},
      {"x":464,"y":361,"width":411,"size":23,"en":"The good news is, so many people have\njumped by now that anyone who jumps lands\non the bodies of those who fell first. So I hear\nthey don't die right away anymore.","ja":"でも幸い、そうやって飛び降りた人が\nもう大勢いるから、今は飛び降りても\n先に落ちた人の死体の上に落ちるんで、\nすぐには死なないんだって。","zh-Hans":"好在这么跳下去的人实在太多了，\n现在再跳，也会落在先掉下去的\n那些人的尸体上，\n所以听说已经不会当场死了。","zh-Hant":"好在這麼跳下去的人實在太多了，\n現在再跳，也會落在先掉下去的\n那些人的屍體上，\n所以聽說已經不會當場死了。"},
      {"x":464,"y":494,"width":404,"size":24,"en":"(Support program for artists)","ja":"（芸術家支援制度）","zh-Hans":"（艺术家扶持制度）","zh-Hant":"（藝術家補助制度）"},
      {"x":26,"y":670,"width":411,"size":23,"en":"The problem is all the aspiring artists who'll\nsee that and come crashing down on top of them.","ja":"でも問題は、それを見てこれから\nその上に落ちてくる、無数の\n芸術家の卵たちなんだ。","zh-Hans":"可问题是，今后会有无数想当艺术家的\n人看了这一幕，也跟着掉到他们身上。","zh-Hant":"可問題是，今後會有無數想當藝術家的\n人看了這一幕，也跟著掉到他們身上。"},
      {"x":26,"y":889,"width":184,"size":25,"en":"Artists never\ndie.","ja":"芸術家は\n死なない","zh-Hans":"艺术家\n不会死","zh-Hant":"藝術家\n不會死"},
      {"x":464,"y":669,"width":412,"size":24,"en":"The glut keeps growing, so prices keep falling.\nBut there's only so much grant money to go\naround. I hear they all die in the end.","ja":"供給過剰で値段は下がる一方なのに、\n助成金には限りがあるから、\n結局みんな死ぬんだってさ。","zh-Hans":"供过于求的情况越来越严重，价格一跌再跌，\n可补助金就那么多，\n听说最后还是全死了。","zh-Hant":"供過於求的情況越來越嚴重，價格一跌再跌，\n可補助金就那麼多，\n聽說最後還是全死了。"}
    ]
  },
  "1184": {
    "height": 1261.67,
    "masks": ["M26 23H439V121H26Z","M26 121H305V154H26Z","M462 23H879V87H462Z","M462 87H570V121H462Z","M25 333H440V396H25Z","M25 396H163V431H25Z","M461 332H666V400H461Z","M684 332H880V429H684Z","M25 641H229V741H25Z","M246 640H443V739H246Z","M460 640H667V776H460Z","M684 642H880V739H684Z","M25 951H441V982H25Z","M25 982H292V1015H25Z","M354 1204H413V1236H354Z","M463 950H865V1020H463Z"],
    "original": "자기 존중은 타인 존중의 첫걸음이에요 우리가 자신을 소중하게 여길 때 타인 역시 소중하고 존중받아야 하는 존재라는 것을 알게 되죠 그럼 타인을 존중하지 못하는 사람들은 자신을 소중하게 여기지 못하는 때문이고 자신을 소중하게 여기지 못하는 것은 살면서 존중을 받아본 경험이 없기 때문일 텐데 존중을 받아본 경험이 없는 이유는 또 그 다른 사람들이 타인을 존중하지 못하는데 그건 자신을 소중하게 여기지 못하기 때문이고 그것은 살면서 존중을 받아본 경험이 없기 때문이고 그건 또 그 또 다른 사람들이 타인을 존중하지 못하기 때문인데 그건 자신을 소중하게 여기지 못하기 때문이고? 네 맞아요 우린 아주 거대한 도미노 게임 안에 있는 거예요 우와 \"신은 주사위 놀이를 하지 않는다. 도미노 놀이를 한다.\" (緣起法)",
    "transcript": {"ko":"자기 존중은 타인 존중의 첫걸음이에요 우리가 자신을 소중하게 여길 때 타인 역시 소중하고 존중받아야 하는 존재라는 것을 알게 되죠 그럼 타인을 존중하지 못하는 사람들은 자신을 소중하게 여기지 못하는 때문이고 자신을 소중하게 여기지 못하는 것은 살면서 존중을 받아본 경험이 없기 때문일 텐데 존중을 받아본 경험이 없는 이유는 또 그 다른 사람들이 타인을 존중하지 못하는데 그건 자신을 소중하게 여기지 못하기 때문이고 그것은 살면서 존중을 받아본 경험이 없기 때문이고 그건 또 그 또 다른 사람들이 타인을 존중하지 못하기 때문인데 그건 자신을 소중하게 여기지 못하기 때문이고? 네 맞아요 우린 아주 거대한 도미노 게임 안에 있는 거예요 우와 \"신은 주사위 놀이를 하지 않는다. 도미노 놀이를 한다.\" (緣起法)","en":"Self-respect is the first step toward respecting others. When we value ourselves, we realize that other people are precious too and deserve our respect. So if people can't respect others, it's because they can't value themselves, and they can't value themselves because no one's ever shown them any respect, and no one's ever respected them because those other people can't respect others either, because they can't value themselves, because no one's ever shown them any respect, because still other people can't respect others either, because they can't value themselves? That's right. We're all part of one gigantic game of dominoes. Wow. “God does not play dice. He plays dominoes.” (Dependent origination)","ja":"他人を尊重する第一歩は、自分を尊重することです。自分を大切にすると、他の人も大切な存在で、尊重されるべきなんだと気づくんですよ。 じゃあ、他人を尊重できない人は自分を大切にできないからで、 自分を大切にできないのは、これまで一度も人に尊重されたことがないからで、 尊重されたことがないのは、 その人たちもまた、他人を尊重できないからで、 それは、自分を大切にできないからで、 それは、今まで尊重されたことがないからで、 それはまた別の人たちもやっぱり他人を尊重できないからで、 それは、自分を大切にできないから？ そのとおり。私たちはとてつもなく大きなドミノ倒しの中にいるんです。 わあ 「神はサイコロを振らない。ドミノ倒しをする。」（縁起の法）","zh-Hans":"尊重他人的第一步是尊重自己。当我们珍视自己时，就会明白，别人也一样珍贵，也值得尊重。 那有些人没法尊重别人，是因为他们没法珍视自己， 而他们没法珍视自己，想必是因为这辈子从没受过别人的尊重， 从没受过尊重，又是因为 那些人也没法尊重别人， 而那又是因为他们没法珍视自己， 那又是因为他们这辈子从没受过尊重， 那又是因为还有另外一些人也没法尊重别人， 又是因为他们没法珍视自己？ 没错。我们都在一场无比巨大的多米诺骨牌游戏里。 哇 “上帝不掷骰子。他玩多米诺骨牌。”（缘起法）","zh-Hant":"尊重他人的第一步是尊重自己。當我們珍惜自己時，就會明白，別人也一樣珍貴，也值得尊重。 那有些人沒辦法尊重別人，是因為他們沒辦法珍惜自己， 而他們沒辦法珍惜自己，想必是因為這輩子從沒受過別人的尊重， 從沒受過尊重，又是因為 那些人也沒辦法尊重別人， 而那又是因為他們沒辦法珍惜自己， 那又是因為他們這輩子從沒受過尊重， 那又是因為還有另外一些人也沒辦法尊重別人， 又是因為他們沒辦法珍惜自己？ 沒錯。我們都在一場無比巨大的骨牌遊戲裡。 哇 「上帝不擲骰子。他玩骨牌。」（緣起法）"},
    "lines": [
      {"x":29,"y":48,"width":407,"size":24,"en":"Self-respect is the first step toward respecting\nothers. When we value ourselves, we realize\nthat other people are precious too and deserve\nour respect.","ja":"他人を尊重する第一歩は、自分を尊重する\nことです。自分を大切にすると、他の人も\n大切な存在で、尊重されるべきなんだと\n気づくんですよ。","zh-Hans":"尊重他人的第一步是尊重自己。\n当我们珍视自己时，就会明白，\n别人也一样珍贵，也值得尊重。","zh-Hant":"尊重他人的第一步是尊重自己。\n當我們珍惜自己時，就會明白，\n別人也一樣珍貴，也值得尊重。"},
      {"x":465,"y":48,"width":410,"size":24,"en":"So if people can't respect others, it's because\nthey can't value themselves,","ja":"じゃあ、他人を尊重できない人は\n自分を大切にできないからで、","zh-Hans":"那有些人没法尊重别人，\n是因为他们没法珍视自己，","zh-Hant":"那有些人沒辦法尊重別人，\n是因為他們沒辦法珍惜自己，"},
      {"x":27,"y":357,"width":409,"size":24,"en":"and they can't value themselves because\nno one's ever shown them any respect,","ja":"自分を大切にできないのは、これまで\n一度も人に尊重されたことがないからで、","zh-Hans":"而他们没法珍视自己，想必是因为\n这辈子从没受过别人的尊重，","zh-Hant":"而他們沒辦法珍惜自己，想必是因為\n這輩子從沒受過別人的尊重，"},
      {"x":464,"y":357,"width":199,"size":23,"en":"and no one's ever\nrespected them","ja":"尊重されたことが\nないのは、","zh-Hans":"从没受过尊重，\n又是因为","zh-Hant":"從沒受過尊重，\n又是因為"},
      {"x":687,"y":357,"width":190,"size":22,"en":"because those other\npeople can't respect\nothers either,","ja":"その人たちもまた、\n他人を尊重\nできないからで、","zh-Hans":"那些人也没法\n尊重别人，","zh-Hant":"那些人也沒辦法\n尊重別人，"},
      {"x":27,"y":666,"width":198,"size":23,"en":"because they can't\nvalue themselves,","ja":"それは、自分を\n大切にできない\nからで、","zh-Hans":"而那又是因为\n他们没法珍视\n自己，","zh-Hant":"而那又是因為\n他們沒辦法珍惜\n自己，"},
      {"x":248,"y":666,"width":192,"size":23,"en":"because no one's\never shown them\nany respect,","ja":"それは、今まで\n尊重されたことが\nないからで、","zh-Hans":"那又是因为\n他们这辈子从没\n受过尊重，","zh-Hant":"那又是因為\n他們這輩子從沒\n受過尊重，"},
      {"x":464,"y":666,"width":199,"size":23,"en":"because still other\npeople can't respect\nothers either,","ja":"それはまた別の\n人たちもやっぱり\n他人を尊重\nできないからで、","zh-Hans":"那又是因为\n还有另外一些人\n也没法尊重\n别人，","zh-Hant":"那又是因為\n還有另外一些人\n也沒辦法尊重\n別人，"},
      {"x":687,"y":666,"width":190,"size":23,"en":"because they can't\nvalue themselves?","ja":"それは、自分を\n大切にできない\nから？","zh-Hans":"又是因为他们\n没法珍视自己？","zh-Hant":"又是因為他們\n沒辦法珍惜自己？"},
      {"x":27,"y":976,"width":410,"size":24,"en":"That's right. We're all part of one gigantic\ngame of dominoes.","ja":"そのとおり。私たちはとてつもなく大きな\nドミノ倒しの中にいるんです。","zh-Hans":"没错。我们都在一场无比巨大的\n多米诺骨牌游戏里。","zh-Hant":"沒錯。我們都在一場無比巨大的\n骨牌遊戲裡。"},
      {"x":357,"y":1230,"width":79,"size":25,"en":"Wow.","ja":"わあ","zh-Hans":"哇","zh-Hant":"哇"},
      {"x":465,"y":975,"width":410,"size":24,"en":"“God does not play dice. He plays dominoes.”\n(Dependent origination)","ja":"「神はサイコロを振らない。\nドミノ倒しをする。」（縁起の法）","zh-Hans":"“上帝不掷骰子。他玩多米诺骨牌。”\n（缘起法）","zh-Hant":"「上帝不擲骰子。他玩骨牌。」\n（緣起法）"}
    ]
  },
  "1192": {
    "height": 948.33,
    "masks": ["M24 19H442V152H24Z","M26 284H441V309H26Z","M461 19H673V119H461Z","M461 119H572V153H461Z","M739 19H880V84H739Z","M24 329H442V463H24Z","M24 463H332V490.8H24Z","M461 329H880V462H461Z","M461 462H598V494H461Z","M24 640H439V708H24Z","M24 708H170V742H24Z","M470 640H879V738H470Z"],
    "original": "저희 기업은 당장의 생활비가 부족한 예술인들을 위한 지원 프로그램의 하나로 야간 택배 상하차/분류 일급제(당일현장지급)를 시행하고 있습니다 [실근무 10시간. 이후 추가잔업은 필수입니다] 잠깐만요 그건 예술가 아니어도 누구나 받을 수 있는 거잖아요 맞아요 바로 그것입니다 일상과 예술의 경계를 강화시키는 누구랑은 달리 저희는 누가 예술가이고 누가 예술가가 아닌지, 무엇이 예술이고 무엇이 예술이 아닌지 감히 판단하고 구별하지 않습니다. 그러므로 자신이 지금 하는 일이 예술활동인지 증명할 필요도 증명할 이유도 없는 것이죠. 모든 사람은 매순간 창조적인 활동을 하는 예술가이기 때문입니다. 우와 역시 문화를 제일 잘하는 기업답네요 제가 정말 빻은 생각을 가지고 있었군요 네 그렇습니다 당신은 우리 사회의 너무나 소중한 가치를 더럽혔습니다 이만 우리 사회를 떠나주십시오",
    "transcript": {"ko":"저희 기업은 당장의 생활비가 부족한 예술인들을 위한 지원 프로그램의 하나로 야간 택배 상하차/분류 일급제(당일현장지급)를 시행하고 있습니다 [실근무 10시간. 이후 추가잔업은 필수입니다] 잠깐만요 그건 예술가 아니어도 누구나 받을 수 있는 거잖아요 맞아요 바로 그것입니다 일상과 예술의 경계를 강화시키는 누구랑은 달리 저희는 누가 예술가이고 누가 예술가가 아닌지, 무엇이 예술이고 무엇이 예술이 아닌지 감히 판단하고 구별하지 않습니다. 그러므로 자신이 지금 하는 일이 예술활동인지 증명할 필요도 증명할 이유도 없는 것이죠. 모든 사람은 매순간 창조적인 활동을 하는 예술가이기 때문입니다. 우와 역시 문화를 제일 잘하는 기업답네요 제가 정말 빻은 생각을 가지고 있었군요 네 그렇습니다 당신은 우리 사회의 너무나 소중한 가치를 더럽혔습니다 이만 우리 사회를 떠나주십시오","en":"To help artists struggling to make ends meet, our company offers night shifts loading, unloading and sorting parcels, with daily pay on site at the end of each shift. [10 hours of work. Overtime mandatory thereafter.] Wait a minute. Anyone can get that, even if they're not an artist. Yes. That's the point. Unlike certain people who insist on drawing a sharper line between art and everyday life, we wouldn't presume to decide who is and isn't an artist, or what is and isn't art. So there's neither any need nor any reason to prove that what you're doing right now is art. After all, every single one of us is an artist engaged in creative work at every moment. Wow. You really are the best in the business at doing culture. What a backwards-ass way of thinking I had. Indeed. You have defiled one of our society's most cherished values. Please leave our society now.","ja":"弊社では当面の生活費にお困りの芸術家を支援する事業の一環として、宅配便の夜間積み下ろし・仕分け作業に日給制（当日現地払い）を導入しております。 ［実働10時間。その後の残業は必須です］ ちょっと待って。それ、芸術家じゃなくても誰でも受けられますよね？ ええ、そこなんです。 日常と芸術の境界を強固にするどなたかと違って、弊社は誰が芸術家で誰がそうでないのか、何が芸術で何がそうでないのか、恐れ多くも判断して線を引くようなことはいたしません。 ですから今なさっていることが芸術活動だと証明する必要も、理由もございません。誰もが一瞬一瞬、創造的な活動をしている芸術家なのですから。 わあ、さすが文化をやらせたら一番の企業ですね。私、ずいぶん時代遅れな考え方をしてたんですね。 おっしゃるとおりです。あなたは我々の社会のかけがえのない価値を汚しました。どうぞこの社会からご退出ください。","zh-Hans":"为了扶持眼下生活费不够用的艺术家，本公司推出了一项帮扶计划，夜班快递装卸及分拣工作实行日薪制（当天现场结算）。 [实际工作10小时。之后必须加班] 等一下，这个就算不是艺术家，谁都能享受吧？ 没错，这就是重点。 我们可不像某些人，非要把日常生活和艺术之间的界线划得更清楚。谁是艺术家，谁不是，什么是艺术，什么不是，我们可不敢擅自评判、划分。 所以，您既不需要，也没理由去证明您现在做的事是艺术创作。因为每个人都是艺术家，每时每刻都在从事创造性活动。 哇，不愧是最会搞文化的企业。原来我的思想这么落后啊。 正是如此。您玷污了我们社会极其珍视的一项价值观。现在请您离开我们的社会。","zh-Hant":"為了協助眼下生活費不夠用的藝術家，本公司推出了一項支援計畫，夜班包裹裝卸及分揀工作採日薪制（當天現場發放）。 [實際工作10小時。之後必須加班] 等一下，這個就算不是藝術家，誰都能享有吧？ 沒錯，這就是重點。 我們可不像某些人，硬要把日常生活和藝術之間的界線劃得更清楚。誰是藝術家，誰不是，什麼是藝術，什麼不是，我們可不敢擅自評判、劃分。 所以，您既不需要，也沒理由去證明您現在做的事是藝術創作。因為每個人都是藝術家，每分每秒都在從事創造性活動。 哇，不愧是最會搞文化的企業。原來我的想法這麼落伍啊。 正是如此。您玷污了我們社會極為珍視的一項價值觀。現在請您離開我們的社會。"},
    "lines": [
      {"x":27,"y":43,"width":412,"size":23,"en":"To help artists struggling to make ends meet,\nour company offers night shifts loading,\nunloading and sorting parcels, with daily pay\non site at the end of each shift.","ja":"弊社では当面の生活費にお困りの芸術家を\n支援する事業の一環として、宅配便の夜間\n積み下ろし・仕分け作業に日給制\n（当日現地払い）を導入しております。","zh-Hans":"为了扶持眼下生活费不够用的艺术家，\n本公司推出了一项帮扶计划，\n夜班快递装卸及分拣工作实行日薪制\n（当天现场结算）。","zh-Hant":"為了協助眼下生活費不夠用的藝術家，\n本公司推出了一項支援計畫，\n夜班包裹裝卸及分揀工作採日薪制\n（當天現場發放）。"},
      {"x":27,"y":303,"width":411,"size":19,"en":"[10 hours of work. Overtime mandatory thereafter.]","ja":"［実働10時間。その後の残業は必須です］","zh-Hans":"[实际工作10小时。之后必须加班]","zh-Hant":"[實際工作10小時。之後必須加班]"},
      {"x":464,"y":43,"width":205,"size":23,"en":"Wait a minute. Anyone\ncan get that, even if\nthey're not an artist.","ja":"ちょっと待って。\nそれ、芸術家じゃ\nなくても誰でも\n受けられますよね？","zh-Hans":"等一下，这个就算\n不是艺术家，\n谁都能享受吧？","zh-Hant":"等一下，這個就算\n不是藝術家，\n誰都能享有吧？"},
      {"x":741,"y":43,"width":136,"size":22,"en":"Yes. That's\nthe point.","ja":"ええ、そこ\nなんです。","zh-Hans":"没错，这就是\n重点。","zh-Hant":"沒錯，這就是\n重點。"},
      {"x":27,"y":354,"width":410,"size":24,"en":"Unlike certain people who insist on drawing\na sharper line between art and everyday life,\nwe wouldn't presume to decide who is and\nisn't an artist, or what is and isn't art.","ja":"日常と芸術の境界を強固にするどなたかと\n違って、弊社は誰が芸術家で誰がそうで\nないのか、何が芸術で何がそうでないのか、\n恐れ多くも判断して線を引くようなことは\nいたしません。","zh-Hans":"我们可不像某些人，非要把日常生活和艺术\n之间的界线划得更清楚。谁是艺术家，\n谁不是，什么是艺术，什么不是，\n我们可不敢擅自评判、划分。","zh-Hant":"我們可不像某些人，硬要把日常生活和藝術\n之間的界線劃得更清楚。誰是藝術家，\n誰不是，什麼是藝術，什麼不是，\n我們可不敢擅自評判、劃分。"},
      {"x":464,"y":354,"width":412,"size":23,"en":"So there's neither any need nor any reason\nto prove that what you're doing right now is art.\nAfter all, every single one of us is an artist\nengaged in creative work at every moment.","ja":"ですから今なさっていることが芸術活動だと\n証明する必要も、理由もございません。\n誰もが一瞬一瞬、創造的な活動をしている\n芸術家なのですから。","zh-Hans":"所以，您既不需要，也没理由去证明\n您现在做的事是艺术创作。\n因为每个人都是艺术家，\n每时每刻都在从事创造性活动。","zh-Hant":"所以，您既不需要，也沒理由去證明\n您現在做的事是藝術創作。\n因為每個人都是藝術家，\n每分每秒都在從事創造性活動。"},
      {"x":27,"y":666,"width":409,"size":23,"en":"Wow. You really are the best in the business\nat doing culture. What a backwards-ass way\nof thinking I had.","ja":"わあ、さすが文化をやらせたら一番の企業\nですね。私、ずいぶん時代遅れな考え方を\nしてたんですね。","zh-Hans":"哇，不愧是最会搞文化的企业。\n原来我的思想这么落后啊。","zh-Hant":"哇，不愧是最會搞文化的企業。\n原來我的想法這麼落伍啊。"},
      {"x":473,"y":666,"width":401,"size":24,"en":"Indeed. You have defiled one of our society's\nmost cherished values. Please leave our\nsociety now.","ja":"おっしゃるとおりです。あなたは我々の社会の\nかけがえのない価値を汚しました。\nどうぞこの社会からご退出ください。","zh-Hans":"正是如此。您玷污了我们社会极其珍视的\n一项价值观。现在请您离开我们的社会。","zh-Hant":"正是如此。您玷污了我們社會極為珍視的\n一項價值觀。現在請您離開我們的社會。"}
    ]
  },
  "1172": {
    "height": 900,
    "masks": ["M6 110H558V147H6Z","M24 155H433V225H24Z","M461 155H879V224H461Z","M461 224H703V245H461Z","M461 245H646V254H461Z","M705 224H879V255H705Z","M626 266H716V294H626Z","M611 313H730V341H611Z","M597 416H743V446H597Z","M494 345H554V379H494Z","M778 321H814V352H778Z","M24 467H442V567H24Z","M24 568H138V604H24Z","M462 466H880V601H462Z","M462 601H528V635H462Z","M645 244H710V253L685 249L678 248L678 253L671 253L671 247L665 247L645 253Z"],
    "original": "그럼에도 계속 살아가야 할 33가지 이유 1. 우리는 모두 마음을 통해 서로 연결되어있기 때문입니다 자살사고는 인간의 집단무의식이 해당 개체를 인식하기를 수명이 다하면 저절로 나가떨어지는 표피가 아니라 개인의식 개인 무의식 집단 무의식 죽어 넷! 인위적으로 제거해줘야 하는 여분의 손톱이나 발톱과 같은 것으로 보고, 의지를 가지고 도려내는 행위입니다 그렇기에 인류가 나를 이런 개좆으로 취급한다고? 억울해서 이렇게는 못 죽지 나에게 죽음이란 종의 멸절뿐이다 라는 생각으로 악착같이 버텨야 하는 것입니다",
    "transcript": {"ko":"그럼에도 계속 살아가야 할 33가지 이유 1. 우리는 모두 마음을 통해 서로 연결되어있기 때문입니다 자살사고는 인간의 집단무의식이 해당 개체를 인식하기를 수명이 다하면 저절로 나가떨어지는 표피가 아니라 개인의식 개인 무의식 집단 무의식 죽어 넷! 인위적으로 제거해줘야 하는 여분의 손톱이나 발톱과 같은 것으로 보고, 의지를 가지고 도려내는 행위입니다 그렇기에 인류가 나를 이런 개좆으로 취급한다고? 억울해서 이렇게는 못 죽지 나에게 죽음이란 종의 멸절뿐이다 라는 생각으로 악착같이 버텨야 하는 것입니다","en":"33 Reasons to Keep Living Anyway 1. Because we’re all connected to each other through our hearts. Suicidal thoughts are humanity’s collective unconscious seeing an individual not as dead skin that falls away on its own, Conscious mind Personal unconscious Collective unconscious Die. Aye! but as excess fingernail or toenail that has to be trimmed, and deliberately cutting them out. That’s why you have to hang on like hell, thinking, “Humanity thinks I’m fucking disposable? Like hell I’ll die on those terms. I’ll only die when the whole species goes extinct.”","ja":"それでも生き続けるべき33の理由 1. 私たちはみんな心を通じてつながっているからです。 自殺念慮とは、人類の集合的無意識がその個体を、寿命が来れば自然に剥がれ落ちる表皮ではなく、 個人の意識 個人的無意識 集合的無意識 死ね ハイッ! 人の手で切らねばならない伸びすぎた手足の爪のようなものと見なし、意志を持って切り取る行為です。ですから 「人類は俺をこんなクソ扱いするのか？悔しくてこんな死に方できるか。俺にとって死とは種の絶滅だけだ」と思って、しぶとく踏ん張らねばならないのです。","zh-Hans":"即便如此也要活下去的33个理由 1. 因为我们所有人都心连着心。 所谓自杀念头，就是人类的集体无意识不把这个个体当作寿命一到就会自行脱落的表皮， 个人意识 个人无意识 集体无意识 去死 是！ 而是当作非得动手剪掉的多余的手指甲、脚趾甲，于是有意识地把这个个体剜掉。所以 你得这么想，咬紧牙关死撑下去：“人类他妈的就这么把我当狗屎？我可咽不下这口气，才不这么死呢。对我来说，只有物种灭绝才算死。”","zh-Hant":"即便如此也要活下去的33個理由 1. 因為我們所有人都心連著心。 所謂自殺念頭，就是人類的集體無意識不把這個個體當作壽命一到就會自行脫落的表皮， 個人意識 個人無意識 集體無意識 去死 是！ 而是當作非得動手剪掉的多餘的手指甲、腳趾甲，於是有意識地把這個個體剜掉。所以 你得這麼想，咬緊牙關死撐下去：「人類他媽的就這麼把我當狗屎？我可嚥不下這口氣，才不這麼死。對我來說，只有物種滅絕才算死。」"},
    "lines": [
      {"x":10,"y":143,"width":865,"size":32,"en":"33 Reasons to Keep Living Anyway","ja":"それでも生き続けるべき33の理由","zh-Hans":"即便如此也要活下去的33个理由","zh-Hant":"即便如此也要活下去的33個理由"},
      {"x":27,"y":181,"width":409,"size":25,"en":"1. Because we’re all connected to each other\nthrough our hearts.","ja":"1. 私たちはみんな心を通じて\nつながっているからです。","zh-Hans":"1. 因为我们所有人都心连着心。","zh-Hant":"1. 因為我們所有人都心連著心。"},
      {"x":464,"y":178,"width":411,"size":21,"en":"Suicidal thoughts are humanity’s collective\nunconscious seeing an individual not as dead\nskin that falls away on its own,","ja":"自殺念慮とは、人類の集合的無意識が\nその個体を、寿命が来れば自然に\n剥がれ落ちる表皮ではなく、","zh-Hans":"所谓自杀念头，就是人类的集体无意识\n不把这个个体当作寿命一到\n就会自行脱落的表皮，","zh-Hant":"所謂自殺念頭，就是人類的集體無意識\n不把這個個體當作壽命一到\n就會自行脫落的表皮，"},
      {"x":670,"y":286,"width":101,"size":17,"align":"middle","en":"Conscious mind","ja":"個人の意識","zh-Hans":"个人意识","zh-Hant":"個人意識"},
      {"x":670,"y":328,"width":118,"size":16,"align":"middle","en":"Personal\nunconscious","ja":"個人的無意識","zh-Hans":"个人无意识","zh-Hant":"個人無意識"},
      {"x":670,"y":441,"width":202,"size":19,"align":"middle","en":"Collective unconscious","ja":"集合的無意識","zh-Hans":"集体无意识","zh-Hant":"集體無意識"},
      {"x":524,"y":373,"width":59,"size":26,"align":"middle","en":"Die.","ja":"死ね","zh-Hans":"去死","zh-Hant":"去死"},
      {"x":797,"y":346,"width":40,"size":20,"align":"middle","en":"Aye!","ja":"ハイッ!","zh-Hans":"是！","zh-Hant":"是！"},
      {"x":26,"y":489,"width":411,"size":23,"en":"but as excess fingernail or toenail that has to\nbe trimmed, and deliberately cutting them out.\nThat’s why","ja":"人の手で切らねばならない伸びすぎた手足の\n爪のようなものと見なし、意志を持って\n切り取る行為です。ですから","zh-Hans":"而是当作非得动手剪掉的多余的手指甲、\n脚趾甲，于是有意识地把这个个体\n剜掉。所以","zh-Hant":"而是當作非得動手剪掉的多餘的手指甲、\n腳趾甲，於是有意識地把這個個體\n剜掉。所以"},
      {"x":465,"y":488,"width":412,"size":23,"en":"you have to hang on like hell, thinking,\n“Humanity thinks I’m fucking disposable?\nLike hell I’ll die on those terms. I’ll only die\nwhen the whole species goes extinct.”","ja":"「人類は俺をこんなクソ扱いするのか？\n悔しくてこんな死に方できるか。俺にとって\n死とは種の絶滅だけだ」と思って、\nしぶとく踏ん張らねばならないのです。","zh-Hans":"你得这么想，咬紧牙关死撑下去：\n“人类他妈的就这么把我当狗屎？\n我可咽不下这口气，才不这么死呢。\n对我来说，只有物种灭绝才算死。”","zh-Hant":"你得這麼想，咬緊牙關死撐下去：\n「人類他媽的就這麼把我當狗屎？\n我可嚥不下這口氣，才不這麼死。\n對我來說，只有物種滅絕才算死。」"}
    ]
  },
  "1173": {
    "height": 900,
    "masks": ["M24 162H441V258H24Z","M23 435H443V452H23Z","M464 161H875V225H464Z","M491 273H562V324H491Z","M641 273H694V292H641Z","M24 473H257V503H24Z","M133 626H441V654H133Z","M24 661H442V758H24Z","M464 471H879V641H464Z","M464 641H752V673H464Z","M649 685H750V707H649Z","M649 708H756V731H649Z","M649 733H732V756H649Z","M773 294L833 305L824 357L758 344Z","M519 381L564 371L569 402L529 415Z","M726 384L765 404L750 437L709 415Z"],
    "original": "예술 중독자들은 그렇게 잃어버린 시간-사회-가정-경제적인 비용을 메우기 위해서 삶까지 배팅하게 되죠 chasing : 잃은 돈을 메꾸기 위해 더 큰돈 배팅을 하는 것 출근해서 하루종일 돈을 벌어야 할 시기까지도 꿈을 쫓는 것입니다 긍정이 이긴다! 파칭코 끈기가 이긴다! 쾅! 쾅! ※예술중독의 치료※ 예전과 달리 요즘같은 정보화시대에 발굴되지 못하는 재능은 없다던데 왜 네 재능은 발굴되지 못하는 걸까? 도대체 어디에 묻어놨길래 예술중독에 대한 치료는 굉장히 힘겹습니다. 저는 그래서 배팅할 인생이 남지 않았을 때를 기다려보자고 합니다. 진정한 치료는 바로 그때부터 시작되기 때문입니다. 물론 너무 늦었을지도 모릅니다. 하지만 예술가는 사회에 꼭 필요한 존재야",
    "transcript": {"ko":"예술 중독자들은 그렇게 잃어버린 시간-사회-가정-경제적인 비용을 메우기 위해서 삶까지 배팅하게 되죠 chasing : 잃은 돈을 메꾸기 위해 더 큰돈 배팅을 하는 것 출근해서 하루종일 돈을 벌어야 할 시기까지도 꿈을 쫓는 것입니다 긍정이 이긴다! 파칭코 끈기가 이긴다! 쾅! 쾅! ※예술중독의 치료※ 예전과 달리 요즘같은 정보화시대에 발굴되지 못하는 재능은 없다던데 왜 네 재능은 발굴되지 못하는 걸까? 도대체 어디에 묻어놨길래 예술중독에 대한 치료는 굉장히 힘겹습니다. 저는 그래서 배팅할 인생이 남지 않았을 때를 기다려보자고 합니다. 진정한 치료는 바로 그때부터 시작되기 때문입니다. 물론 너무 늦었을지도 모릅니다. 하지만 예술가는 사회에 꼭 필요한 존재야","en":"To make up for the time they lost and the toll on their social lives, families and finances, art addicts end up betting their very lives. chasing: placing a bigger bet to win back what you lost Still chasing dreams when they should be at work all day earning a living. Positivity wins! Pachinko Persistence wins! BAM! BAM! ※Treating Art Addiction※ They say in the information age, unlike the old days, no talent goes undiscovered. So why hasn’t yours been unearthed? Where the hell did you bury it? Art addiction is very hard to treat. So I suggest we wait until they have no life left to bet. That’s when the real treatment begins. Of course, it may already be too late. But Society can’t do without artists.","ja":"芸術中毒者は、そうして失った時間や社会生活、家庭、金銭面での損失を取り戻そうと、人生まで賭けるんです。 chasing：負けを取り戻そうと、さらに大金を賭けること 出勤して一日中お金を稼ぐべき時期になっても、まだ夢を追いかけているんです。 前向きが勝つ！ パチンコ 粘りが勝つ！ ドン！ ドン！ ※芸術中毒の治療※ 昔と違って今は情報化社会で、 埋もれたままの才能なんてないらしいけど、なんで君の才能は発掘されないの？いったいどこに埋めたのさ。 芸術中毒の治療は非常に困難です。そこで私は、もう賭ける人生が残っていなくなるまで待とうと言うんです。本当の治療はまさにその時から始まるからです。もちろん手遅れかもしれません。ですが 社会に芸術家はなくてはならない存在だよ。","zh-Hans":"艺术成瘾者为了弥补就这样损失的时间以及在社交、家庭、经济上付出的代价，最后连人生都押上了。 chasing：为了翻本而下更大的赌注 到了该去上班、整天挣钱的时候，他们还在追逐梦想。 积极就能赢！ 弹珠机 坚持就能赢！ 砰！ 砰！ ※艺术成瘾的治疗※ 听说如今是信息时代，跟以前不同， 没有什么才华是挖掘不出来的。那你的才华怎么还没被挖出来？你到底埋哪儿了？ 艺术成瘾极难治疗。所以我建议等一等，等到他们再也没剩下什么人生可押的时候。因为真正的治疗正是从那一刻才开始的。当然，那时可能已经太迟了。但是 社会离不开艺术家。","zh-Hant":"藝術成癮者為了彌補就這樣損失的時間以及在社交、家庭、經濟上付出的代價，最後連人生都押上了。 chasing：為了翻本而下更大的賭注 到了該去上班、整天賺錢的時候，他們還在追逐夢想。 積極就能贏！ 柏青哥 堅持就能贏！ 砰！ 砰！ ※藝術成癮的治療※ 聽說如今是資訊時代，跟以前不同， 沒有什麼才華是發掘不出來的。那你的才華怎麼還沒被挖出來？你到底埋哪兒了？ 藝術成癮極難治療。所以我建議等一等，等到他們再也沒剩下什麼人生可押的時候。因為真正的治療正是從那一刻才開始的。當然，那時可能已經太遲了。但是 社會少不了藝術家。"},
    "lines": [
      {"x":26,"y":184,"width":412,"size":22,"en":"To make up for the time they lost and the toll\non their social lives, families and finances,\nart addicts end up betting their very lives.","ja":"芸術中毒者は、そうして失った時間や\n社会生活、家庭、金銭面での損失を\n取り戻そうと、人生まで賭けるんです。","zh-Hans":"艺术成瘾者为了弥补就这样损失的时间\n以及在社交、家庭、经济上付出的代价，\n最后连人生都押上了。","zh-Hant":"藝術成癮者為了彌補就這樣損失的時間\n以及在社交、家庭、經濟上付出的代價，\n最後連人生都押上了。"},
      {"x":26,"y":449,"width":411,"size":16,"en":"chasing: placing a bigger bet to win back what you lost","ja":"chasing：負けを取り戻そうと、さらに大金を賭けること","zh-Hans":"chasing：为了翻本而下更大的赌注","zh-Hant":"chasing：為了翻本而下更大的賭注"},
      {"x":466,"y":186,"width":407,"size":23,"en":"Still chasing dreams when they should be\nat work all day earning a living.","ja":"出勤して一日中お金を稼ぐべき時期に\nなっても、まだ夢を追いかけているんです。","zh-Hans":"到了该去上班、整天挣钱的时候，\n他们还在追逐梦想。","zh-Hant":"到了該去上班、整天賺錢的時候，\n他們還在追逐夢想。"},
      {"x":527,"y":293,"width":74,"size":19,"align":"middle","en":"Positivity\nwins!","ja":"前向きが\n勝つ！","zh-Hans":"积极就\n能赢！","zh-Hant":"積極就\n能贏！"},
      {"x":668,"y":289,"width":65,"size":15,"align":"middle","en":"Pachinko","ja":"パチンコ","zh-Hans":"弹珠机","zh-Hant":"柏青哥"},
      {"x":798,"y":313,"width":68,"size":18,"align":"middle","angle":10,"en":"Persistence\nwins!","ja":"粘りが\n勝つ！","zh-Hans":"坚持就\n能赢！","zh-Hant":"堅持就\n能贏！"},
      {"x":526,"y":406,"width":44,"size":27,"angle":-14,"weight":700,"en":"BAM!","ja":"ドン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":713,"y":411,"width":46,"size":27,"angle":28,"weight":700,"en":"BAM!","ja":"ドン！","zh-Hans":"砰！","zh-Hant":"砰！"},
      {"x":26,"y":497,"width":256,"size":24,"en":"※Treating Art Addiction※","ja":"※芸術中毒の治療※","zh-Hans":"※艺术成瘾的治疗※","zh-Hant":"※藝術成癮的治療※"},
      {"x":134,"y":649,"width":305,"size":23,"en":"They say in the information age,","ja":"昔と違って今は情報化社会で、","zh-Hans":"听说如今是信息时代，跟以前不同，","zh-Hant":"聽說如今是資訊時代，跟以前不同，"},
      {"x":25,"y":681,"width":414,"size":23,"en":"unlike the old days, no talent goes undiscovered.\nSo why hasn’t yours been unearthed?\nWhere the hell did you bury it?","ja":"埋もれたままの才能なんてないらしいけど、\nなんで君の才能は発掘されないの？\nいったいどこに埋めたのさ。","zh-Hans":"没有什么才华是挖掘不出来的。\n那你的才华怎么还没被挖出来？\n你到底埋哪儿了？","zh-Hant":"沒有什麼才華是發掘不出來的。\n那你的才華怎麼還沒被挖出來？\n你到底埋哪兒了？"},
      {"x":466,"y":496,"width":409,"size":23,"en":"Art addiction is very hard to treat. So I suggest\nwe wait until they have no life left to bet.\nThat’s when the real treatment begins.\nOf course, it may already be too late.\nBut","ja":"芸術中毒の治療は非常に困難です。そこで\n私は、もう賭ける人生が残っていなくなる\nまで待とうと言うんです。本当の治療は\nまさにその時から始まるからです。もちろん\n手遅れかもしれません。ですが","zh-Hans":"艺术成瘾极难治疗。所以我建议等一等，\n等到他们再也没剩下什么人生可押的时候。\n因为真正的治疗正是从那一刻才开始的。\n当然，那时可能已经太迟了。\n但是","zh-Hant":"藝術成癮極難治療。所以我建議等一等，\n等到他們再也沒剩下什麼人生可押的時候。\n因為真正的治療正是從那一刻才開始的。\n當然，那時可能已經太遲了。\n但是"},
      {"x":702,"y":702,"width":98,"size":18,"align":"middle","en":"Society can’t\ndo without\nartists.","ja":"社会に芸術家は\nなくてはならない\n存在だよ。","zh-Hans":"社会离不开\n艺术家。","zh-Hant":"社會少不了\n藝術家。"}
    ]
  },
  "0106": {
    "height": 1610.96,
    "original": "아 외롭고... 우울하고... 죽고 싶다... 너무 안타까워... 작가님의 고통... 너무 불쌍해... 뭔가 저분의 고통을 덜어드릴 방법이 없을까... 멍청아 저게 저분의 직업이야... 저걸 안 하면 밥줄이 끊긴다고 끊임없이 자기의 정신적 고통을 표현해야 돼. 그래야 팔린다고 작가님 많이 좋아지신 거 같네요 네? 아, 아뇨? 하나도 안 괜찮고요? 매일 죽고 싶습니다!! 전혀요. 전혀 안 괜찮고 우울하고 외롭습니다 오해하지 마세요 씨발롬아 저, 하나도, 안, 괜찮아졌습니다 여러분!! 아!!!! 죽고 싶다!!!!! 와~~~~!!!",
    "transcript": {"ko":"아 외롭고... 우울하고... 죽고 싶다... 너무 안타까워... 작가님의 고통... 너무 불쌍해... 뭔가 저분의 고통을 덜어드릴 방법이 없을까... 멍청아 저게 저분의 직업이야... 저걸 안 하면 밥줄이 끊긴다고 끊임없이 자기의 정신적 고통을 표현해야 돼. 그래야 팔린다고 작가님 많이 좋아지신 거 같네요 네? 아, 아뇨? 하나도 안 괜찮고요? 매일 죽고 싶습니다!! 전혀요. 전혀 안 괜찮고 우울하고 외롭습니다 오해하지 마세요 씨발롬아 저, 하나도, 안, 괜찮아졌습니다 여러분!! 아!!!! 죽고 싶다!!!!! 와~~~~!!!","en":"God, I’m lonely… Depressed… I wanna die… It breaks my heart… All that pain… That poor cartoonist… Isn’t there some way I could ease that pain a little…? Idiot, that’s the cartoonist’s job… No more of that, no more food. Gotta keep putting that inner torment into the work. That’s what sells. Hey, you seem to be doing a lot better! Huh? N-no? I’m not okay at all, actually? I wanna die every day!! Not at all. I’m not okay. I’m depressed and lonely. Don’t get the wrong idea, you asshole. I have NOT. GOTTEN. ANY. BETTER, folks!! AAH!!!! I WANNA DIE!!!!! WOOOO!!!","ja":"ああ 寂しい… 憂うつだ… 死にたい… あんなに苦しんでるなんて…先生がかわいそう… 少しでも先生の苦しみを和らげる方法はないかな… バカ あれが先生の仕事だよ…やめたら食っていけないだろ 心の苦しみを絶えず表現し続けなきゃならない。 そうしてこそ売れるんだ 先生 だいぶ元気になられたみたいですね え？ い、いえ？ 全然大丈夫じゃないですけど？毎日死にたいです!! 全然。全然平気じゃないし 憂うつで寂しいです。勘違いしないでください クソ野郎 私、ちっとも、よく、なってませんよ 皆さん!! ああ!!!! 死にたい!!!!! わ～～～!!!","zh-Hans":"唉，好孤独……好抑郁……想死…… 太让人心疼了……老师那么痛苦……太可怜了…… 就没什么办法能帮老师减轻一点痛苦吗…… 笨蛋，那就是老师的工作啊……不干这个，饭碗就没了 得不停地把自己内心的痛苦表现出来。 这样才卖得出去 老师，您好像好多了呢 啊？ 没、没有啊？ 我一点都不好啊？我每天都想死！！ 完全没有。我一点都不好，又抑郁又孤独。请您别误会了， 狗日的 我，一点，都，没好转啊， 各位！！啊！！！！想死！！！！！ 哇～～～！！！","zh-Hant":"唉，好孤獨……好憂鬱……想死…… 太讓人心疼了……老師那麼痛苦……太可憐了…… 就沒什麼辦法能幫老師減輕一點痛苦嗎…… 笨蛋，那就是老師的工作啊……不幹這個，飯碗就沒了 得不停地把自己內心的痛苦表現出來。 這樣才賣得出去 老師，您好像好多了呢 啊？ 沒、沒有啊？ 我一點都不好啊？我每天都想死！！ 完全沒有。我一點都不好，又憂鬱又孤獨。請您別誤會了， 王八蛋 我，一點，都，沒好轉啊， 各位！！啊！！！！想死！！！！！ 哇～～～！！！"},
    "mask": "masks/0106.png",
    "lines": [
      {"x":23,"y":76,"width":414,"size":28,"en":"God, I’m lonely… Depressed… I wanna die…","ja":"ああ 寂しい… 憂うつだ… 死にたい…","zh-Hans":"唉，好孤独……好抑郁……想死……","zh-Hant":"唉，好孤獨……好憂鬱……想死……"},
      {"x":466,"y":77,"width":411,"size":28,"en":"It breaks my heart… All that pain…\nThat poor cartoonist…","ja":"あんなに苦しんでるなんて…\n先生がかわいそう…","zh-Hans":"太让人心疼了……老师那么痛苦……\n太可怜了……","zh-Hant":"太讓人心疼了……老師那麼痛苦……\n太可憐了……"},
      {"x":466,"y":149,"width":242,"size":28,"en":"Isn’t there some way\nI could ease that pain\na little…?","ja":"少しでも先生の\n苦しみを和らげる方法は\nないかな…","zh-Hans":"就没什么办法能\n帮老师减轻一点\n痛苦吗……","zh-Hant":"就沒什麼辦法能\n幫老師減輕一點\n痛苦嗎……"},
      {"x":90,"y":387,"width":350,"size":26,"en":"Idiot, that’s the cartoonist’s job…\nNo more of that, no more food.","ja":"バカ あれが先生の仕事だよ…\nやめたら食っていけないだろ","zh-Hans":"笨蛋，那就是老师的工作啊……\n不干这个，饭碗就没了","zh-Hant":"笨蛋，那就是老師的工作啊……\n不幹這個，飯碗就沒了"},
      {"x":467,"y":390,"width":410,"size":28,"en":"Gotta keep putting that inner torment\ninto the work.","ja":"心の苦しみを絶えず表現し続け\nなきゃならない。","zh-Hans":"得不停地把自己内心的痛苦\n表现出来。","zh-Hant":"得不停地把自己內心的痛苦\n表現出來。"},
      {"x":698,"y":643,"width":182,"size":24,"en":"That’s what sells.","ja":"そうしてこそ売れるんだ","zh-Hans":"这样才卖得出去","zh-Hant":"這樣才賣得出去"},
      {"x":54,"y":700,"width":382,"size":26,"en":"Hey, you seem to be doing a lot better!","ja":"先生 だいぶ元気になられたみたいですね","zh-Hans":"老师，您好像好多了呢","zh-Hant":"老師，您好像好多了呢"},
      {"x":203,"y":864,"width":55,"size":32,"en":"Huh?","ja":"え？","zh-Hans":"啊？","zh-Hant":"啊？"},
      {"x":465,"y":707,"width":173,"size":31,"en":"N-no?","ja":"い、いえ？","zh-Hans":"没、没有啊？","zh-Hant":"沒、沒有啊？"},
      {"x":23,"y":1010,"width":275,"size":30,"en":"I’m not okay at all, actually?\nI wanna die every day!!","ja":"全然大丈夫じゃないですけど？\n毎日死にたいです!!","zh-Hans":"我一点都不好啊？\n我每天都想死！！","zh-Hant":"我一點都不好啊？\n我每天都想死！！"},
      {"x":465,"y":1011,"width":414,"size":29,"en":"Not at all. I’m not okay. I’m depressed\nand lonely. Don’t get the wrong idea,","ja":"全然。全然平気じゃないし 憂うつで\n寂しいです。勘違いしないでください","zh-Hans":"完全没有。我一点都不好，又抑郁\n又孤独。请您别误会了，","zh-Hant":"完全沒有。我一點都不好，又憂鬱\n又孤獨。請您別誤會了，"},
      {"x":465,"y":1091,"width":142,"size":31,"en":"you asshole.","ja":"クソ野郎","zh-Hans":"狗日的","zh-Hant":"王八蛋"},
      {"x":24,"y":1322,"width":397,"size":28,"en":"I have NOT. GOTTEN. ANY. BETTER,","ja":"私、ちっとも、よく、なってませんよ","zh-Hans":"我，一点，都，没好转啊，","zh-Hant":"我，一點，都，沒好轉啊，"},
      {"x":24,"y":1363,"width":414,"size":35,"en":"folks!! AAH!!!! I WANNA DIE!!!!!","ja":"皆さん!! ああ!!!! 死にたい!!!!!","zh-Hans":"各位！！啊！！！！想死！！！！！","zh-Hant":"各位！！啊！！！！想死！！！！！"},
      {"x":483,"y":1334,"width":166,"size":30,"en":"WOOOO!!!","ja":"わ～～～!!!","zh-Hans":"哇～～～！！！","zh-Hant":"哇～～～！！！"}
    ]
  },
  "0214": {
    "height": 960.83,
    "masks": ["M22 29H438V96H22Z","M22 96H217V129H22Z","M461 29H880V131H461Z","M461 131H791V163H461Z","M22 340H437V472H22Z","M462 340H873V444H462Z","M462 444H864V470H462Z","M462 470H697V505H462Z","M23 648H437V749H23Z","M462 648H680V679H462Z"],
    "original": "자존감 향상을 위해 꼭 필요한 것 중 하나지만 '스스로 칭찬하기'란 정말 어려운 일입니다 내 기준으로는 칭찬할 거리도 없을뿐더러 그렇다고 기준을 낮추자니 덩달아 내 눈에 보이는 모든 사람도 전부 칭찬해줘야 하기 때문입니다 기준을 낮추고도 오롯이 나 자신만 칭찬할 수 있는 사람은 이미 스스로를 더 칭찬할 필요도 없는 끔찍한 나르시시스트일 테니까요 자신을 칭찬하는 데도 '스킬'은 있습니다. 쓸모없고 아무도 날 좋아하지 않기 때문에 난 칭찬 받을 가치가 없다구요? 바로 그런 자기객관화 메타인지능력을 칭찬해~ 하지만 이런 칭찬이 아무 의미도 없는 것처럼 느껴진다면 이제 칭찬에 따르는 보상을 줄 차례입니다 바로바로 폭식타임",
    "transcript": {"ko":"자존감 향상을 위해 꼭 필요한 것 중 하나지만 '스스로 칭찬하기'란 정말 어려운 일입니다 내 기준으로는 칭찬할 거리도 없을뿐더러 그렇다고 기준을 낮추자니 덩달아 내 눈에 보이는 모든 사람도 전부 칭찬해줘야 하기 때문입니다 기준을 낮추고도 오롯이 나 자신만 칭찬할 수 있는 사람은 이미 스스로를 더 칭찬할 필요도 없는 끔찍한 나르시시스트일 테니까요 자신을 칭찬하는 데도 '스킬'은 있습니다. 쓸모없고 아무도 날 좋아하지 않기 때문에 난 칭찬 받을 가치가 없다구요? 바로 그런 자기객관화 메타인지능력을 칭찬해~ 하지만 이런 칭찬이 아무 의미도 없는 것처럼 느껴진다면 이제 칭찬에 따르는 보상을 줄 차례입니다 바로바로 폭식타임","en":"One thing you absolutely need to do to build self-esteem is “praise yourself.” It’s also incredibly hard. By my standards, there’s nothing about me worth praising. But if I lower my standards, I’ll have to praise every single person I lay eyes on, too. Anyone who can lower the bar and still praise only themselves must already be such a raging narcissist they don’t need to praise themselves any more. There’s a “trick” to praising yourself, too. “I’m useless and nobody likes me, so I don’t deserve praise,” you say? Wow, look at that objectivity! A+ for metacognition~ But if praise like that feels meaningless, it’s time to give yourself a reward to go with it. That’s right, it’s binge time!","ja":"自尊心を高めるのに欠かせないことの一つですが、「自分を褒める」って本当に難しい。 自分の基準では褒めるところがないし、かといって基準を下げたら、目に入る人全員をもれなく褒めなきゃいけなくなるからです。 基準を下げても自分だけを褒められる人は、もうこれ以上自分を褒める必要もないほどひどいナルシストでしょうからね。 自分を褒めるにも「コツ」があります。役立たずで誰にも好かれないから褒める価値がない、ですって？その自分を客観視できるメタ認知能力こそ 褒めてあげた～い でもそんな褒め言葉に何の意味も感じられないなら、今度は褒めた分だけ自分にご褒美をあげましょう。 そう、待ってました、ドカ食いタイム","zh-Hans":"要提升自尊心，「夸自己」必不可少，可真要夸起自己来，实在是太难了。 按我的标准，我根本没什么值得夸的。可要是降低标准，那我还得把眼前看到的每一个人全都夸一遍。 毕竟，能降低标准却只夸自己的人，肯定早就自恋得可怕，压根儿用不着再夸自己了。 夸自己也是有「技巧」的。你说你一无是处，又没人喜欢，所以不值得夸？能这么客观地看自己，这种元认知能力 就值得夸呀～ 但要是你觉得这么夸毫无意义，现在就该给自己一份配得上这句夸奖的奖励了。 那就是——暴食时间！","zh-Hant":"要提升自尊心，「誇自己」必不可少，可真要誇起自己來，實在是太難了。 照我的標準，我根本沒什麼值得誇的。可要是降低標準，那我還得把眼前看到的每一個人全都誇一遍。 畢竟，能降低標準卻只誇自己的人，肯定早就自戀得可怕，根本用不著再誇自己了。 誇自己也是有「技巧」的。你說你一無是處，又沒人喜歡，所以不值得誇？能這麼客觀地看自己，這種後設認知能力 就值得誇呀～ 但要是你覺得這麼誇毫無意義，現在就該給自己一份配得上這句誇獎的獎勵了。 那就是——暴食時間！"},
    "lines": [
      {"x":24,"y":54,"width":408,"size":25,"en":"One thing you absolutely need to do to build\nself-esteem is “praise yourself.”\nIt’s also incredibly hard.","ja":"自尊心を高めるのに欠かせないことの\n一つですが、「自分を褒める」って\n本当に難しい。","zh-Hans":"要提升自尊心，「夸自己」必不可少，\n可真要夸起自己来，\n实在是太难了。","zh-Hant":"要提升自尊心，「誇自己」必不可少，\n可真要誇起自己來，\n實在是太難了。"},
      {"x":464,"y":54,"width":412,"size":25,"en":"By my standards, there’s nothing about me\nworth praising. But if I lower my standards,\nI’ll have to praise every single person\nI lay eyes on, too.","ja":"自分の基準では褒めるところがないし、\nかといって基準を下げたら、\n目に入る人全員をもれなく\n褒めなきゃいけなくなるからです。","zh-Hans":"按我的标准，我根本没什么值得夸的。\n可要是降低标准，\n那我还得把眼前看到的每一个人\n全都夸一遍。","zh-Hant":"照我的標準，我根本沒什麼值得誇的。\n可要是降低標準，\n那我還得把眼前看到的每一個人\n全都誇一遍。"},
      {"x":24,"y":365,"width":410,"size":26,"en":"Anyone who can lower the bar and still\npraise only themselves must already be\nsuch a raging narcissist they don’t need\nto praise themselves any more.","ja":"基準を下げても自分だけを褒められる人は、\nもうこれ以上自分を褒める必要もないほど\nひどいナルシストでしょうからね。","zh-Hans":"毕竟，能降低标准却只夸自己的人，\n肯定早就自恋得可怕，\n压根儿用不着再夸自己了。","zh-Hant":"畢竟，能降低標準卻只誇自己的人，\n肯定早就自戀得可怕，\n根本用不著再誇自己了。"},
      {"x":464,"y":362,"width":410,"size":24,"en":"There’s a “trick” to praising yourself, too.\n“I’m useless and nobody likes me,\nso I don’t deserve praise,” you say?\nWow, look at that objectivity!","ja":"自分を褒めるにも「コツ」があります。\n役立たずで誰にも好かれないから\n褒める価値がない、ですって？\nその自分を客観視できるメタ認知能力こそ","zh-Hans":"夸自己也是有「技巧」的。\n你说你一无是处，又没人喜欢，\n所以不值得夸？\n能这么客观地看自己，这种元认知能力","zh-Hant":"誇自己也是有「技巧」的。\n你說你一無是處，又沒人喜歡，\n所以不值得誇？\n能這麼客觀地看自己，這種後設認知能力"},
      {"x":464,"y":487,"width":236,"size":23,"en":"A+ for metacognition~","ja":"褒めてあげた～い","zh-Hans":"就值得夸呀～","zh-Hant":"就值得誇呀～"},
      {"x":25,"y":674,"width":410,"size":26,"en":"But if praise like that feels meaningless,\nit’s time to give yourself a reward\nto go with it.","ja":"でもそんな褒め言葉に何の意味も\n感じられないなら、今度は褒めた分だけ\n自分にご褒美をあげましょう。","zh-Hans":"但要是你觉得这么夸毫无意义，\n现在就该给自己一份\n配得上这句夸奖的奖励了。","zh-Hant":"但要是你覺得這麼誇毫無意義，\n現在就該給自己一份\n配得上這句誇獎的獎勵了。"},
      {"x":464,"y":673,"width":348,"size":26,"en":"That’s right, it’s binge time!","ja":"そう、待ってました、ドカ食いタイム","zh-Hans":"那就是——暴食时间！","zh-Hant":"那就是——暴食時間！"}
    ]
  },
  "0503": {
    "height": 1241.875,
    "original": "내가 일하는 곳에는 박스를 쌓아놓는 판떼기 사이즈가 두 종류 있는데 그중에 큰 판떼기는 작은 운반구로 옮길 수가 없다 보통 맞는 판떼기 밑에 운반구를 꽂아 유압프레스방식으로 들어올려서 끌고다니는데 바퀴 바퀴 서로 폭과 길이 규격이 안 맞아서 운반구 바퀴가 판떼기 밑에 뚫린 구멍으로 나올 수 없기 때문이다 아랫면 (그래서 판떼기는 위아래를 구별함) 근데 어느 날 외부에서 입고하러 온 한 아저씨가 박스를 쌓아놓은 큰 판떼기를 작은 운반구로 옮기는 것을 봤다 내가 일 년 여 일하면서 해결 불가능한 문제인 줄 알았고 여기 다니는 누구도 손대지 못한 것을 그 아저씨는 그냥 쉽게 풀어버렸다 열쇠는 힘이었다 알고보니 그냥 존나 힘으로 펌프질을 해서 판떼기 밑을 바퀴로 뚫어버린 거였다 난 그때 왜 히어로물들에서 힘만 쎈 새끼들이 주인공인지를 알 수 있었다 힘으로 풀지 못하는 문제는 없다 핫! 빠각",
    "transcript": {"ko":"내가 일하는 곳에는 박스를 쌓아놓는 판떼기 사이즈가 두 종류 있는데 그중에 큰 판떼기는 작은 운반구로 옮길 수가 없다 보통 맞는 판떼기 밑에 운반구를 꽂아 유압프레스방식으로 들어올려서 끌고다니는데 바퀴 바퀴 서로 폭과 길이 규격이 안 맞아서 운반구 바퀴가 판떼기 밑에 뚫린 구멍으로 나올 수 없기 때문이다 아랫면 (그래서 판떼기는 위아래를 구별함) 근데 어느 날 외부에서 입고하러 온 한 아저씨가 박스를 쌓아놓은 큰 판떼기를 작은 운반구로 옮기는 것을 봤다 내가 일 년 여 일하면서 해결 불가능한 문제인 줄 알았고 여기 다니는 누구도 손대지 못한 것을 그 아저씨는 그냥 쉽게 풀어버렸다 열쇠는 힘이었다 알고보니 그냥 존나 힘으로 펌프질을 해서 판떼기 밑을 바퀴로 뚫어버린 거였다 난 그때 왜 히어로물들에서 힘만 쎈 새끼들이 주인공인지를 알 수 있었다 힘으로 풀지 못하는 문제는 없다 핫! 빠각","en":"At work we stack boxes on these flat things that come in two sizes. You can’t move the big ones with a small pallet jack. Normally you slide the jack under a matching pallet, pump it up with hydraulic pressure and pull it along. wheel wheel Here the length and width don’t match, so the wheels can’t come down through the holes in the bottom of the pallet. Underside (That’s why pallets have a right side up.) Then one day I saw a guy making a delivery move a big pallet stacked with boxes using a small jack. In the year or so I’d worked there, I’d figured it was impossible. Nobody there could solve it. This guy just went ahead and solved it like it was nothing. The key was brute force. Turns out he just pumped so fucking hard the wheels punched right through the bottom of the pallet. That’s when I got why superhero stories star assholes with nothing but muscle. There’s no problem brute force can’t solve. HA! CRACK","ja":"職場には箱を積む板みたいなやつが大小２種類ある。大きいほうは小さいハンドリフトじゃ運べない。 普通はサイズの合う板の下にリフトを差し込んで、油圧で持ち上げて引っ張っていくんだけど、 車輪 車輪 幅も長さも規格が合わないと、リフトの車輪が板の底に開いてる穴から出てこられないからだ。 裏側 （だから板には上下の区別がある） ところがある日、外から納品に来たおじさんが、箱を積んだ大きな板を小さなリフトで運んでいた。 働き始めて１年余り、解決不可能だと思ってた。職場の誰も手が出せなかった問題を、あのおじさんはあっさり解決してしまった。 鍵はパワーだった。なんのことはない。クソほど力任せにポンプを押して、車輪で板の底をぶち抜いたのだ。 その時わかった。ヒーローものの主役がなぜ腕っぷしだけのクソ野郎なのか。 力で解決できない問題はない。 ハッ！ バキッ","zh-Hans":"我上班的地方用来堆箱子的那种板子有大小两种。大板子用小地牛是搬不动的。 一般都是把地牛插到尺寸合适的板子底下，靠液压把板子顶起来，再拉着走。 轮子 轮子 可这俩长宽规格都对不上，地牛的轮子没法从板子底下的洞里伸出来。 底面 （所以板子有上下之分） 可有一天，我看见一个来送货的大叔用小地牛搬走了一块堆满箱子的大板子。 我在这儿干了一年多，一直以为这问题无解。这里谁都拿它没辙，那大叔却轻轻松松就解决了。 关键是蛮力。原来他就是他妈的死命压手柄，硬是让轮子把板子底下给捅穿了。 那一刻我懂了，为什么英雄故事的主角都是些光他妈有力气的家伙。 没有什么问题是蛮力解决不了的。 哈！ 咔嚓","zh-Hant":"我上班的地方用來堆箱子的那種板子有大小兩種。大板子用小拖板車是搬不動的。 一般都是把拖板車插到尺寸合適的板子底下，靠油壓把板子頂起來，再拉著走。 輪子 輪子 可是這兩個長寬規格都對不上，拖板車的輪子沒辦法從板子底下的洞裡伸出來。 底面 （所以板子有上下之分） 可是有一天，我看見一個來送貨的大叔用小拖板車搬走了一塊堆滿箱子的大板子。 我在這裡做了一年多，一直以為這問題無解。這裡誰都拿它沒轍，那大叔卻輕輕鬆鬆就解決了。 關鍵是蠻力。原來他就是他媽的拚命壓把手，硬是讓輪子把板子底下給捅穿了。 那一刻我懂了，為什麼英雄故事的主角都是些光他媽有力氣的傢伙。 沒有什麼問題是蠻力解決不了的。 哈！ 喀嚓"},
    "mask": "masks/0503.png",
    "lines": [
      {"x":26,"y":40,"width":410,"size":25,"en":"At work we stack boxes on these flat things\nthat come in two sizes. You can’t move\nthe big ones with a small pallet jack.","ja":"職場には箱を積む板みたいなやつが\n大小２種類ある。大きいほうは\n小さいハンドリフトじゃ運べない。","zh-Hans":"我上班的地方用来堆箱子的那种板子\n有大小两种。大板子用小地牛\n是搬不动的。","zh-Hant":"我上班的地方用來堆箱子的那種板子\n有大小兩種。大板子用小拖板車\n是搬不動的。"},
      {"x":462,"y":40,"width":417,"size":24,"en":"Normally you slide the jack under a matching\npallet, pump it up with hydraulic pressure\nand pull it along.","ja":"普通はサイズの合う板の下にリフトを\n差し込んで、油圧で持ち上げて\n引っ張っていくんだけど、","zh-Hans":"一般都是把地牛插到尺寸合适的板子\n底下，靠液压把板子顶起来，\n再拉着走。","zh-Hant":"一般都是把拖板車插到尺寸合適的板子\n底下，靠油壓把板子頂起來，\n再拉著走。"},
      {"x":559,"y":285,"width":57,"size":14,"align":"middle","en":"wheel","ja":"車輪","zh-Hans":"轮子","zh-Hant":"輪子"},
      {"x":773,"y":304,"width":61,"size":14,"align":"middle","en":"wheel","ja":"車輪","zh-Hans":"轮子","zh-Hant":"輪子"},
      {"x":25,"y":352,"width":410,"size":25,"en":"Here the length and width don’t match,\nso the wheels can’t come down through\nthe holes in the bottom of the pallet.","ja":"幅も長さも規格が合わないと、\nリフトの車輪が板の底に開いてる穴から\n出てこられないからだ。","zh-Hans":"可这俩长宽规格都对不上，\n地牛的轮子没法从板子底下的洞里\n伸出来。","zh-Hant":"可是這兩個長寬規格都對不上，\n拖板車的輪子沒辦法從板子底下的洞裡\n伸出來。"},
      {"x":230,"y":485,"width":208,"size":18,"align":"middle","en":"Underside","ja":"裏側","zh-Hans":"底面","zh-Hant":"底面"},
      {"x":439,"y":611,"width":408,"size":20,"align":"end","en":"(That’s why pallets have a right side up.)","ja":"（だから板には上下の区別がある）","zh-Hans":"（所以板子有上下之分）","zh-Hant":"（所以板子有上下之分）"},
      {"x":464,"y":351,"width":409,"size":24,"en":"Then one day I saw a guy making a delivery\nmove a big pallet stacked with boxes\nusing a small jack.","ja":"ところがある日、外から納品に来た\nおじさんが、箱を積んだ大きな板を\n小さなリフトで運んでいた。","zh-Hans":"可有一天，我看见一个来送货的大叔\n用小地牛搬走了一块堆满箱子的\n大板子。","zh-Hant":"可是有一天，我看見一個來送貨的大叔\n用小拖板車搬走了一塊堆滿箱子的\n大板子。"},
      {"x":25,"y":659,"width":407,"size":25,"en":"In the year or so I’d worked there, I’d figured\nit was impossible. Nobody there could solve\nit. This guy just went ahead\nand solved it like it was nothing.","ja":"働き始めて１年余り、解決不可能だと\n思ってた。職場の誰も手が出せなかった\n問題を、あのおじさんはあっさり\n解決してしまった。","zh-Hans":"我在这儿干了一年多，一直以为\n这问题无解。这里谁都拿它没辙，\n那大叔却轻轻松松就解决了。","zh-Hant":"我在這裡做了一年多，一直以為\n這問題無解。這裡誰都拿它沒轍，\n那大叔卻輕輕鬆鬆就解決了。"},
      {"x":464,"y":660,"width":412,"size":25,"en":"The key was brute force. Turns out he just\npumped so fucking hard the wheels punched\nright through the bottom of the pallet.","ja":"鍵はパワーだった。なんのことはない。\nクソほど力任せにポンプを押して、\n車輪で板の底をぶち抜いたのだ。","zh-Hans":"关键是蛮力。原来他就是他妈的\n死命压手柄，硬是让轮子把板子底下\n给捅穿了。","zh-Hant":"關鍵是蠻力。原來他就是他媽的\n拚命壓把手，硬是讓輪子把板子底下\n給捅穿了。"},
      {"x":25,"y":970,"width":402,"size":25,"en":"That’s when I got why superhero stories star\nassholes with nothing but muscle.","ja":"その時わかった。ヒーローものの主役が\nなぜ腕っぷしだけのクソ野郎なのか。","zh-Hans":"那一刻我懂了，为什么英雄故事的主角\n都是些光他妈有力气的家伙。","zh-Hant":"那一刻我懂了，為什麼英雄故事的主角\n都是些光他媽有力氣的傢伙。"},
      {"x":465,"y":971,"width":411,"size":25,"en":"There’s no problem brute force can’t solve.","ja":"力で解決できない問題はない。","zh-Hans":"没有什么问题是蛮力解决不了的。","zh-Hant":"沒有什麼問題是蠻力解決不了的。"},
      {"x":572,"y":1093,"width":97,"size":34,"weight":700,"align":"end","en":"HA!","ja":"ハッ！","zh-Hans":"哈！","zh-Hant":"哈！"},
      {"x":578,"y":1200,"width":115,"size":25,"angle":-17,"weight":700,"align":"end","en":"CRACK","ja":"バキッ","zh-Hans":"咔嚓","zh-Hant":"喀嚓"}
    ]
  },
  "0549": {
    "height": 900,
    "masks": ["M17 29H868V112H17Z","M6 115H894V157H6Z","M25 165H441V264H25Z","M462 165H880V297H462Z","M22 479H442V748H22Z","M463 477H877V606H463Z","M464 607H682V637H464Z"],
    "original": "예술 분과로서의 현실도피 On Escapism Considered as One of the Fine Arts 기쁜 소식입니다 드디어 현실도피가 프랑스에서 제10의 예술로 인정을 받았다고 하는데요 FRANCE 찐(genuine) 예술이 더이상 부자들만의 전유물이 아니게 되었다는 의미에서 아주 역사적인 날이라고 하지 않을 수 없습니다 사실 그동안의 가난쟁이들이 하는 예술은 암묵적으로 불우한 가정에서 자란 반동으로 관심받으려고 하는 거라는 등 욱해서 하는 게 무슨 예술이냐는 등 하찮은 취급을 받고 있었습니다만, 이젠 그들도 당당히 현실도피라는 예술을 하고 있다는 자부심을 가질 수 있게 된 것입니다 이에 곳곳에서 부자들의 비난이 일고 있고, 일각에서는 이를 계기로 예술 골품제가 형성되는 것이 아닌가 하는 우려를 내비치고 있습니다. 그러나 아무렴 어떤가요",
    "transcript": {"ko":"예술 분과로서의 현실도피 On Escapism Considered as One of the Fine Arts 기쁜 소식입니다 드디어 현실도피가 프랑스에서 제10의 예술로 인정을 받았다고 하는데요 FRANCE 찐(genuine) 예술이 더이상 부자들만의 전유물이 아니게 되었다는 의미에서 아주 역사적인 날이라고 하지 않을 수 없습니다 사실 그동안의 가난쟁이들이 하는 예술은 암묵적으로 불우한 가정에서 자란 반동으로 관심받으려고 하는 거라는 등 욱해서 하는 게 무슨 예술이냐는 등 하찮은 취급을 받고 있었습니다만, 이젠 그들도 당당히 현실도피라는 예술을 하고 있다는 자부심을 가질 수 있게 된 것입니다 이에 곳곳에서 부자들의 비난이 일고 있고, 일각에서는 이를 계기로 예술 골품제가 형성되는 것이 아닌가 하는 우려를 내비치고 있습니다. 그러나 아무렴 어떤가요","en":"Escapism as an Art Form On Escapism Considered as One of the Fine Arts Good news! France has finally recognized escapism as the tenth art form, we’re told. FRANCE There’s no denying this is a historic day. It means real, genuine art is no longer the exclusive preserve of the rich. Until now, art by paupers was quietly dismissed. “They just want attention because they grew up in a broken home.” “How is throwing a fit any kind of art?” But now even they can hold their heads high and take pride in practicing the art of escapism. Rich people everywhere are up in arms. Some fear this could be the start of a hereditary caste system in the arts. But does any of that really matter?","ja":"芸術の一分野としての現実逃避 On Escapism Considered as One of the Fine Arts うれしいニュースです。ついにフランスで現実逃避が第10の芸術として認められたそうです。 FRANCE これでガチの（genuine）芸術がもはやお金持ちだけのものではなくなったという意味で、まさに歴史的な日と言わざるを得ません。 実はこれまで貧乏人の芸術は、不遇な家庭に育った反動で人の気を引きたいだけだとか、カッとなってやることのどこが芸術だとか、暗黙のうちに軽んじられてきましたが、これからは彼らも現実逃避という芸術に携わっていると、堂々と胸を張れるようになったのです。 これに各地で富裕層から非難の声が上がり、これを機に芸術界に骨品制が生まれるのではないかと懸念する声も出ています。 しかし、だから何だというのでしょう。","zh-Hans":"作为艺术门类的逃避现实 On Escapism Considered as One of the Fine Arts 好消息！据报道，法国终于承认「逃避现实」为第十艺术。 FRANCE 这意味着货真价实（genuine）的艺术不再是有钱人的专利。不得不说，今天实在是历史性的一天。 其实，穷光蛋搞的艺术一向被人暗地里瞧不起。有人说他们无非是从小家庭不幸，才想博人关注；也有人说，一时上头干出来的事算什么艺术？不过如今，就连他们也能挺起胸膛，为自己从事着一门名叫「逃避现实」的艺术而自豪了。 各地富人纷纷谴责此事。也有人担心，艺术界会不会就此形成一套按出身划分等级的「骨品制」。 不过，那又怎样呢？","zh-Hant":"作為藝術門類的逃避現實 On Escapism Considered as One of the Fine Arts 好消息！據報導，法國終於承認「逃避現實」為第十藝術。 FRANCE 這意味著貨真價實（genuine）的藝術不再是有錢人的專利。不得不說，今天實在是歷史性的一天。 其實，窮光蛋搞的藝術一向被人私下瞧不起。有人說他們無非是從小家庭不幸，才想博人關注；也有人說，一時火大做出來的事算什麼藝術？不過如今，就連他們也能抬頭挺胸，為自己從事著一門名叫「逃避現實」的藝術而自豪了。 各地富人紛紛譴責此事。也有人擔心，藝術界會不會就此形成一套按出身劃分等級的「骨品制」。 不過，那又怎樣呢？"},
    "lines": [
      {"x":450,"y":101,"width":857,"size":69,"weight":700,"align":"middle","en":"Escapism as an Art Form","ja":"芸術の一分野としての現実逃避","zh-Hans":"作为艺术门类的逃避现实","zh-Hant":"作為藝術門類的逃避現實"},
      {"x":450,"y":148,"width":878,"size":39,"align":"middle","en":"On Escapism Considered as One of the Fine Arts","ja":"On Escapism Considered as One of the Fine Arts","zh-Hans":"On Escapism Considered as One of the Fine Arts","zh-Hant":"On Escapism Considered as One of the Fine Arts"},
      {"x":28,"y":191,"width":408,"size":26,"en":"Good news! France has finally recognized\nescapism as the tenth art form,\nwe’re told.","ja":"うれしいニュースです。ついにフランスで\n現実逃避が第10の芸術として\n認められたそうです。","zh-Hans":"好消息！据报道，法国终于承认\n「逃避现实」为第十艺术。","zh-Hant":"好消息！據報導，法國終於承認\n「逃避現實」為第十藝術。"},
      {"x":465,"y":191,"width":409,"size":26,"en":"There’s no denying this is a historic day.\nIt means real, genuine art is no longer\nthe exclusive preserve of the rich.","ja":"これでガチの（genuine）芸術が\nもはやお金持ちだけのものではなくなった\nという意味で、まさに歴史的な日と\n言わざるを得ません。","zh-Hans":"这意味着货真价实（genuine）的艺术\n不再是有钱人的专利。\n不得不说，今天实在是历史性的一天。","zh-Hant":"這意味著貨真價實（genuine）的藝術\n不再是有錢人的專利。\n不得不說，今天實在是歷史性的一天。"},
      {"x":25,"y":506,"width":411,"size":25,"en":"Until now, art by paupers was quietly\ndismissed. “They just want attention\nbecause they grew up in a broken home.”\n“How is throwing a fit any kind of art?”\nBut now even they can hold their heads\nhigh and take pride in practicing the art\nof escapism.","ja":"実はこれまで貧乏人の芸術は、\n不遇な家庭に育った反動で人の気を\n引きたいだけだとか、カッとなって\nやることのどこが芸術だとか、\n暗黙のうちに軽んじられてきましたが、\nこれからは彼らも現実逃避という芸術に\n携わっていると、堂々と胸を張れる\nようになったのです。","zh-Hans":"其实，穷光蛋搞的艺术一向被人暗地里\n瞧不起。有人说他们无非是从小家庭\n不幸，才想博人关注；也有人说，\n一时上头干出来的事算什么艺术？\n不过如今，就连他们也能挺起胸膛，\n为自己从事着一门名叫「逃避现实」的\n艺术而自豪了。","zh-Hant":"其實，窮光蛋搞的藝術一向被人私下\n瞧不起。有人說他們無非是從小家庭\n不幸，才想博人關注；也有人說，\n一時火大做出來的事算什麼藝術？\n不過如今，就連他們也能抬頭挺胸，\n為自己從事著一門名叫「逃避現實」的\n藝術而自豪了。"},
      {"x":467,"y":504,"width":400,"size":25,"en":"Rich people everywhere are up in arms.\nSome fear this could be the start of\na hereditary caste system in the arts.","ja":"これに各地で富裕層から非難の声が上がり、\nこれを機に芸術界に骨品制が生まれるのでは\nないかと懸念する声も出ています。","zh-Hans":"各地富人纷纷谴责此事。也有人担心，\n艺术界会不会就此形成一套按出身\n划分等级的「骨品制」。","zh-Hant":"各地富人紛紛譴責此事。也有人擔心，\n藝術界會不會就此形成一套按出身\n劃分等級的「骨品制」。"},
      {"x":467,"y":603,"width":211,"size":24,"en":"But does any of that\nreally matter?","ja":"しかし、だから何だ\nというのでしょう。","zh-Hans":"不过，那又怎样呢？","zh-Hant":"不過，那又怎樣呢？"}
    ]
  },
  "1136": {
    "height": 947.5,
    "original": "조금만 생각해봐도 소위 \"정신이 건강한\" 사람의 내면은 폭력적인 억압 구조로 이루어졌음을 예상할 수 있죠 많은 감정을 가진 자아들이 있겠지만 단순하게 '자살이'와 '살자이' 이 두 자아가 있다고 가정해봅시다 보통 죽고 싶은 맘이 이따금씩은 들기 마련이거든요 걔들도 발언권이 있으니까요 뒤지고 싶다고 좆창새끼들아 그러나 정신이 건강한 사람의 내면에서 그들의 존재는 지워지고 다른 자아들은 그들이 찍소리도 내지 못하게 폭력을 가하는 중인 것입니다 그러므로 정신이 건강하다는 말은 사실 극단적 전체주의 성향을 가졌다는 것, 곧 그가 장차 파시스트가 될 매우 높은 가능성을 품고 있다는 것을 의미합니다 건강한 정신을 가진 사람, 그들의 병든 내면은 우리 사회에 심각한 위협이 되고 있다는 말입니다",
    "transcript": {"ko":"조금만 생각해봐도 소위 \"정신이 건강한\" 사람의 내면은 폭력적인 억압 구조로 이루어졌음을 예상할 수 있죠 많은 감정을 가진 자아들이 있겠지만 단순하게 '자살이'와 '살자이' 이 두 자아가 있다고 가정해봅시다 보통 죽고 싶은 맘이 이따금씩은 들기 마련이거든요 걔들도 발언권이 있으니까요 뒤지고 싶다고 좆창새끼들아 그러나 정신이 건강한 사람의 내면에서 그들의 존재는 지워지고 다른 자아들은 그들이 찍소리도 내지 못하게 폭력을 가하는 중인 것입니다 그러므로 정신이 건강하다는 말은 사실 극단적 전체주의 성향을 가졌다는 것, 곧 그가 장차 파시스트가 될 매우 높은 가능성을 품고 있다는 것을 의미합니다 건강한 정신을 가진 사람, 그들의 병든 내면은 우리 사회에 심각한 위협이 되고 있다는 말입니다","en":"Think about it for a second. You can imagine how the mind of a so-called “mentally healthy” person is built on violent repression. There must be lots of selves with all kinds of feelings, but let’s keep it simple and say there are two, “Wanna Die” and “Wanna Live.” Normally you feel like dying now and then. Those guys get a say too, after all. I WANNA DIE, YOU FUCKS! But inside a mentally healthy person, their very existence is erased. The other selves are beating them so they can’t make a peep. So being mentally healthy actually means having extreme totalitarian tendencies. In other words, there’s a very good chance you’ll become a fascist someday. People with healthy minds. What I’m saying is that their sick inner lives pose a serious threat to our society.","ja":"少し考えれば、いわゆる「心が健康な」人の内面は暴力的な抑圧構造でできていると想像がつきますよね。 いろんな感情を持つ自我があるでしょうが、話を簡単にするため「死にたい君」と「生きたい君」の二人としましょう。 普通はたまに死にたくなるものです。あの子たちにも発言権がありますから。 死にてえってんだよクソ野郎ども ところが心が健康な人の中では、彼らは存在ごと消され、ほかの自我が彼らにぐうの音も出させまいと暴力を振るっているのです。 つまり心が健康だというのは、実は極端な全体主義的傾向を持っていて、将来ファシストになる可能性が極めて高いということです。 心が健康な人々。その病んだ内面が私たちの社会に深刻な脅威をもたらしているのです。","zh-Hans":"稍微想想就能猜到，所谓「心理健康」的人，内心其实是由一套暴力压制机制构成的。 不同情绪的自我应该有很多个，为简单起见，假设只有两个，一个叫「想死君」，一个叫「想活君」。 一般人偶尔总会想死的嘛。毕竟他们也有发言权。 老子想死啊，你们这群狗东西！ 可在心理健康的人心里，他们的存在被抹去了，其他自我正在对他们施暴，让他们连一声都不敢吭。 所以，心理健康其实就意味着有极端的极权主义倾向，也就是说，这个人将来极有可能成为法西斯分子。 心理健康的人。他们病态的内心正在对我们的社会构成严重威胁。我就是这个意思。","zh-Hant":"稍微想想就能猜到，所謂「心理健康」的人，內心其實是由一套暴力壓制機制構成的。 不同情緒的自我應該有很多個，為了方便說明，假設只有兩個，一個叫「想死君」，一個叫「想活君」。 一般人偶爾總會想死的嘛。畢竟他們也有發言權。 老子想死啦，你們這群混帳！ 可是在心理健康的人心裡，他們的存在被抹去了，其他自我正在對他們施暴，讓他們連一聲都不敢吭。 所以，心理健康其實就意味著有極端的極權主義傾向，也就是說，這個人將來極有可能成為法西斯分子。 心理健康的人。他們病態的內心正對我們的社會構成嚴重威脅。我就是這個意思。"},
    "mask": "masks/1136.png",
    "lines": [
      {"x":27,"y":46,"width":411,"size":25,"en":"Think about it for a second. You can imagine\nhow the mind of a so-called “mentally healthy”\nperson is built on violent repression.","ja":"少し考えれば、いわゆる「心が健康な」\n人の内面は暴力的な抑圧構造でできていると\n想像がつきますよね。","zh-Hans":"稍微想想就能猜到，所谓「心理健康」的人，\n内心其实是由一套暴力压制机制\n构成的。","zh-Hant":"稍微想想就能猜到，所謂「心理健康」的人，\n內心其實是由一套暴力壓制機制\n構成的。"},
      {"x":465,"y":46,"width":409,"size":25,"en":"There must be lots of selves with all kinds of\nfeelings, but let’s keep it simple and say there\nare two, “Wanna Die” and “Wanna Live.”","ja":"いろんな感情を持つ自我があるでしょうが、\n話を簡単にするため「死にたい君」と\n「生きたい君」の二人としましょう。","zh-Hans":"不同情绪的自我应该有很多个，\n为简单起见，假设只有两个，\n一个叫「想死君」，一个叫「想活君」。","zh-Hant":"不同情緒的自我應該有很多個，\n為了方便說明，假設只有兩個，\n一個叫「想死君」，一個叫「想活君」。"},
      {"x":27,"y":359,"width":408,"size":23,"en":"Normally you feel like dying now and then.\nThose guys get a say too, after all.","ja":"普通はたまに死にたくなるものです。\nあの子たちにも発言権がありますから。","zh-Hans":"一般人偶尔总会想死的嘛。\n毕竟他们也有发言权。","zh-Hant":"一般人偶爾總會想死的嘛。\n畢竟他們也有發言權。"},
      {"x":359,"y":455,"width":135,"size":20,"align":"middle","weight":700,"en":"I WANNA DIE,\nYOU FUCKS!","ja":"死にてえってんだよ\nクソ野郎ども","zh-Hans":"老子想死啊，\n你们这群狗东西！","zh-Hant":"老子想死啦，\n你們這群混帳！"},
      {"x":465,"y":358,"width":407,"size":25,"en":"But inside a mentally healthy person,\ntheir very existence is erased. The other\nselves are beating them so they can’t\nmake a peep.","ja":"ところが心が健康な人の中では、\n彼らは存在ごと消され、ほかの自我が\n彼らにぐうの音も出させまいと\n暴力を振るっているのです。","zh-Hans":"可在心理健康的人心里，\n他们的存在被抹去了，其他自我\n正在对他们施暴，让他们连一声\n都不敢吭。","zh-Hant":"可是在心理健康的人心裡，\n他們的存在被抹去了，其他自我\n正在對他們施暴，讓他們連一聲\n都不敢吭。"},
      {"x":27,"y":666,"width":407,"size":26,"en":"So being mentally healthy actually means\nhaving extreme totalitarian tendencies.\nIn other words, there’s a very good chance\nyou’ll become a fascist someday.","ja":"つまり心が健康だというのは、実は\n極端な全体主義的傾向を持っていて、\n将来ファシストになる可能性が極めて\n高いということです。","zh-Hans":"所以，心理健康其实就意味着\n有极端的极权主义倾向，\n也就是说，这个人将来极有可能\n成为法西斯分子。","zh-Hant":"所以，心理健康其實就意味著\n有極端的極權主義傾向，\n也就是說，這個人將來極有可能\n成為法西斯分子。"},
      {"x":465,"y":665,"width":409,"size":25,"en":"People with healthy minds. What I’m saying\nis that their sick inner lives pose a serious\nthreat to our society.","ja":"心が健康な人々。その病んだ内面が\n私たちの社会に深刻な脅威を\nもたらしているのです。","zh-Hans":"心理健康的人。他们病态的内心\n正在对我们的社会构成严重威胁。\n我就是这个意思。","zh-Hant":"心理健康的人。他們病態的內心\n正對我們的社會構成嚴重威脅。\n我就是這個意思。"}
    ]
  },
  "1378": {
    "height": 900,
    "masks": ["M27 127H101V155H27Z","M31 166H211V198H31Z","M83 202H374V238H83Z","M330 242H443V275H330Z","M460 166H593V193H460Z","M460 192H872V257H460Z","M460 255H868V286H460Z","M460 284H768V314H460Z","M674 313H768V320H674Z","M33 468H442V581H33Z","M238 580H442V585H238Z","M468 585H862V624H468Z"],
    "original": "#289 What does 괜찮아 너 잘하고 있어 mean? It means : (Although you're worse than others, and everyone knows that) You're fine. (So don't break down the social system) This idiom is often used. Because the suicide rate in Korean society is very high Thank you for reading",
    "transcript": {"ko":"#289 What does 괜찮아 너 잘하고 있어 mean? It means : (Although you're worse than others, and everyone knows that) You're fine. (So don't break down the social system) This idiom is often used. Because the suicide rate in Korean society is very high Thank you for reading","en":"#289 What does 괜찮아 너 잘하고 있어 “It’s okay, you’re doing great” mean? It means : (Although you're worse than others, and everyone knows that) You're fine. (So don't break down the social system) This idiom is often used. Because the suicide rate in Korean society is very high Thank you for reading","ja":"#289 韓国語の 괜찮아 너 잘하고 있어 「大丈夫、よくやってるよ」 ってどういう意味？ 意味はこうです。 （君は人より劣ってるし、みんなそれを知ってるけど） 君は大丈夫。 （だから社会の仕組みを壊さないでね） この慣用句はよく使われます。韓国社会は自殺率がとても高いからです。 読んでくれてありがとう","zh-Hans":"#289 韩语里的 괜찮아 너 잘하고 있어 「没事的，你做得很好」 是什么意思？ 意思是： （虽然你比别人差，而且大家都知道这一点） 你没问题。 （所以别破坏社会体系） 这句惯用语很常用。因为韩国社会的自杀率非常高。 感谢阅读","zh-Hant":"#289 韓文裡的 괜찮아 너 잘하고 있어 「沒事的，你做得很好」 是什麼意思？ 意思是： （雖然你比別人差，而且大家都知道這一點） 你沒問題。 （所以別破壞社會體制） 這句慣用語很常用。因為韓國社會的自殺率非常高。 感謝閱讀"},
    "lines": [
      {"x":29,"y":153,"width":139,"size":30,"weight":700,"en":"#289","ja":"#289","zh-Hans":"#289","zh-Hant":"#289"},
      {"x":34,"y":190,"width":406,"size":26,"weight":700,"en":"What does","ja":"韓国語の","zh-Hans":"韩语里的","zh-Hant":"韓文裡的"},
      {"x":232,"y":215,"width":404,"size":23,"align":"middle","weight":700,"en":"괜찮아 너 잘하고 있어","ja":"괜찮아 너 잘하고 있어","zh-Hans":"괜찮아 너 잘하고 있어","zh-Hant":"괜찮아 너 잘하고 있어"},
      {"x":232,"y":241,"width":405,"size":23,"align":"middle","en":"“It’s okay, you’re doing great”","ja":"「大丈夫、よくやってるよ」","zh-Hans":"「没事的，你做得很好」","zh-Hant":"「沒事的，你做得很好」"},
      {"x":440,"y":270,"width":373,"size":26,"weight":700,"align":"end","en":"mean?","ja":"ってどういう意味？","zh-Hans":"是什么意思？","zh-Hant":"是什麼意思？"},
      {"x":463,"y":188,"width":405,"size":24,"en":"It means :","ja":"意味はこうです。","zh-Hans":"意思是：","zh-Hant":"意思是："},
      {"x":463,"y":217,"width":407,"size":25,"en":"(Although you're worse than others,\nand everyone knows that)","ja":"（君は人より劣ってるし、\nみんなそれを知ってるけど）","zh-Hans":"（虽然你比别人差，\n而且大家都知道这一点）","zh-Hant":"（雖然你比別人差，\n而且大家都知道這一點）"},
      {"x":463,"y":275,"width":394,"size":28,"weight":700,"en":"You're fine.","ja":"君は大丈夫。","zh-Hans":"你没问题。","zh-Hant":"你沒問題。"},
      {"x":463,"y":308,"width":312,"size":22,"en":"(So don't break down the social system)","ja":"（だから社会の仕組みを壊さないでね）","zh-Hans":"（所以别破坏社会体系）","zh-Hant":"（所以別破壞社會體制）"},
      {"x":36,"y":495,"width":402,"size":32,"en":"This idiom is often used.\nBecause the suicide rate in\nKorean society is very high","ja":"この慣用句はよく使われます。\n韓国社会は自殺率がとても\n高いからです。","zh-Hans":"这句惯用语很常用。\n因为韩国社会的自杀率\n非常高。","zh-Hant":"這句慣用語很常用。\n因為韓國社會的自殺率\n非常高。"},
      {"x":665,"y":615,"width":395,"size":36,"align":"middle","weight":700,"en":"Thank you for reading","ja":"読んでくれてありがとう","zh-Hans":"感谢阅读","zh-Hant":"感謝閱讀"}
    ]
  },
  "0716": {
    "height": 1610.958904109589,
    "original": "난 지금 존나 씨발 인생을 건 결정을 눈앞에 두고 있다 이건 바퀴벌레약인데 냄새만 맡아도 개존맛 그냥 이대로 뒤져도 될 거 같음 그냥 먹고 뒤질까 어차피 계속 살아봤자 바퀴벌레 무슨 의미가 있겠는가 먹고 뒤져도 바퀴벌레지만, 자기가 원하는 삶을 산 바퀴벌레가 되겠지 어차피 바퀴벌레로 살다가 뒤질 거라면 이 정도의 즐거움은 느껴보고 뒤지는 게 좋다는 게 내 생각이다 생에 대한 욕구만큼 덧없는 게 또 있을까 그 욕구는 나를 위한 게 아니라 순전히 종(種)을 위한 거잖아 바퀴벌레라는 거대한 집단의 의지로 태어나 억지로 이 삶을 강요당했지만 언제나 집단의 의지에 굴복할 필요는 없지",
    "transcript": {"ko":"난 지금 존나 씨발 인생을 건 결정을 눈앞에 두고 있다 이건 바퀴벌레약인데 냄새만 맡아도 개존맛 그냥 이대로 뒤져도 될 거 같음 그냥 먹고 뒤질까 어차피 계속 살아봤자 바퀴벌레 무슨 의미가 있겠는가 먹고 뒤져도 바퀴벌레지만, 자기가 원하는 삶을 산 바퀴벌레가 되겠지 어차피 바퀴벌레로 살다가 뒤질 거라면 이 정도의 즐거움은 느껴보고 뒤지는 게 좋다는 게 내 생각이다 생에 대한 욕구만큼 덧없는 게 또 있을까 그 욕구는 나를 위한 게 아니라 순전히 종(種)을 위한 거잖아 바퀴벌레라는 거대한 집단의 의지로 태어나 억지로 이 삶을 강요당했지만 언제나 집단의 의지에 굴복할 필요는 없지","en":"I’m about to make the biggest fucking decision of my life. That’s roach poison. Just the smell is so fucking good I could die happy right now. Should I just eat it and croak? What’s the point of going on living as a cockroach anyway? I’d still die a roach, but at least I’d be a roach who lived the way he wanted. I figure if I’m gonna live and die a roach either way, I might as well have this one little pleasure before I go. Is anything as empty as the will to live? That urge isn’t for my sake. It’s purely for the species. The will of the vast roach collective brought me into being and forced this life on me, but I don’t always have to bow to the collective will.","ja":"今、俺のクソみてえな人生を懸けた決断を迫られてる。 これ、ゴキブリ用の毒餌。匂いだけでクソうめえ。もうこのまま死んでもいい。 いっそ食って死ぬか。どうせ生き続けたってゴキブリだ。何の意味がある？ 食って死んでもゴキブリだけど、生きたいように生きたゴキブリにはなる。 どうせゴキブリとして生きて死ぬなら、これくらいの楽しみは味わってからくたばったほうがいいと思うんだ。 生きたいって欲ほどむなしいものがあるか？あれは俺のためじゃない。もっぱら種のための欲だろ。 ゴキブリという巨大な集団の意志で生まれ、この生を無理やり押しつけられたが、 いつも集団の意志に屈することはない。","zh-Hans":"老子现在他妈的得做个赌上整条命的决定。 这是蟑螂药。光闻味儿就他妈香死了，感觉现在就这么死了也值了。 干脆吃了死了算了？反正活下去也就是只蟑螂，有什么意思？ 吃了死了也是只蟑螂，但好歹是只按自己心意活过的蟑螂。 反正生是蟑螂死也是蟑螂，要我说，还不如先享受一下这点乐子再去死。 还有比求生欲更虚无的东西吗？那欲望又不是为了我，纯粹是为了整个物种啊。 是蟑螂这个庞大集体的意志让我出生，硬逼着我过这种日子， 可我也没必要每次都屈服于集体意志。","zh-Hant":"老子現在他媽的得做個賭上整條命的決定。 這是蟑螂藥。光聞就他媽的香爆了，感覺現在就這樣死了也值得。 乾脆吃了死一死算了？反正活下去也就是隻蟑螂，有什麼意思？ 吃了死了也是隻蟑螂，但好歹是隻照自己意思活過的蟑螂。 反正生是蟑螂死也是蟑螂，照我看，還不如先享受一下這點樂子再去死。 還有比求生慾更虛無的東西嗎？那股慾望又不是為了我，純粹是為了整個物種啊。 是蟑螂這個龐大集體的意志讓我出生，硬逼著我過這種日子， 可我也沒必要每次都屈服於集體意志。"},
    "mask": "masks/0716.png",
    "lines": [
      {"x":33,"y":193,"width":391,"size":30,"weight":700,"en":"I’m about to make the biggest\nfucking decision of my life.","ja":"今、俺のクソみてえな人生を\n懸けた決断を迫られてる。","zh-Hans":"老子现在他妈的得做个\n赌上整条命的决定。","zh-Hant":"老子現在他媽的得做個\n賭上整條命的決定。"},
      {"x":473,"y":188,"width":402,"size":25,"en":"That’s roach poison. Just the smell is so\nfucking good I could die happy right now.","ja":"これ、ゴキブリ用の毒餌。匂いだけで\nクソうめえ。もうこのまま死んでもいい。","zh-Hans":"这是蟑螂药。光闻味儿就他妈香死了，\n感觉现在就这么死了也值了。","zh-Hant":"這是蟑螂藥。光聞就他媽的香爆了，\n感覺現在就這樣死了也值得。"},
      {"x":29,"y":521,"width":398,"size":28,"en":"Should I just eat it and croak?\nWhat’s the point of going on living\nas a cockroach anyway?","ja":"いっそ食って死ぬか。\nどうせ生き続けたってゴキブリだ。\n何の意味がある？","zh-Hans":"干脆吃了死了算了？\n反正活下去也就是只蟑螂，\n有什么意思？","zh-Hant":"乾脆吃了死一死算了？\n反正活下去也就是隻蟑螂，\n有什麼意思？"},
      {"x":471,"y":521,"width":400,"size":26,"en":"I’d still die a roach, but at least I’d be\na roach who lived the way he wanted.","ja":"食って死んでもゴキブリだけど、\n生きたいように生きたゴキブリにはなる。","zh-Hans":"吃了死了也是只蟑螂，但好歹是只\n按自己心意活过的蟑螂。","zh-Hant":"吃了死了也是隻蟑螂，但好歹是隻\n照自己意思活過的蟑螂。"},
      {"x":28,"y":847,"width":403,"size":25,"en":"I figure if I’m gonna live and die a roach\neither way, I might as well have this\none little pleasure before I go.","ja":"どうせゴキブリとして生きて死ぬなら、\nこれくらいの楽しみは味わってから\nくたばったほうがいいと思うんだ。","zh-Hans":"反正生是蟑螂死也是蟑螂，\n要我说，还不如先享受一下\n这点乐子再去死。","zh-Hant":"反正生是蟑螂死也是蟑螂，\n照我看，還不如先享受一下\n這點樂子再去死。"},
      {"x":477,"y":851,"width":398,"size":24,"en":"Is anything as empty as the will to live?\nThat urge isn’t for my sake. It’s purely\nfor the species.","ja":"生きたいって欲ほどむなしいものがあるか？\nあれは俺のためじゃない。もっぱら\n種のための欲だろ。","zh-Hans":"还有比求生欲更虚无的东西吗？\n那欲望又不是为了我，纯粹是为了\n整个物种啊。","zh-Hant":"還有比求生慾更虛無的東西嗎？\n那股慾望又不是為了我，純粹是為了\n整個物種啊。"},
      {"x":30,"y":1181,"width":402,"size":22,"en":"The will of the vast roach collective brought me\ninto being and forced this life on me,","ja":"ゴキブリという巨大な集団の意志で生まれ、\nこの生を無理やり押しつけられたが、","zh-Hans":"是蟑螂这个庞大集体的意志让我出生，\n硬逼着我过这种日子，","zh-Hant":"是蟑螂這個龐大集體的意志讓我出生，\n硬逼著我過這種日子，"},
      {"x":474,"y":1187,"width":403,"size":22,"en":"but I don’t always have to bow to the collective will.","ja":"いつも集団の意志に屈することはない。","zh-Hans":"可我也没必要每次都屈服于集体意志。","zh-Hant":"可我也沒必要每次都屈服於集體意志。"}
    ]
  },
  "0717": {
    "height": 1610.958904109589,
    "original": "아니 굴복하지 않는 게 맞는 거지 나는 씨발 바퀴벌레이기 전에 먼저 나 개체 자신이니까 바퀴벌레가 3억5천만년 동안 존재해오면 뭐해 어차피 씨발 나는 한 1년 살다가 뒤질 텐데 살아남으려고 개지랄 떨면서 아등바등 버텨봐야 고작 몇 개월 더 살겠어? 그딴 몸부림은 존나게 의미없다구 후손을 남겨서 뭐함 어차피 내 삶도 아닌데 아니지 씨발 나같은 바퀴벌레의 삶을 살게 하고 싶냐? 내가 이 약을 먹고 뒤짐으로써 이 고통의 굴레에서 벗어나는 생명들이 도대체 몇이나 될지 감도 안 잡히는군 그러고보면 3억5천만년 전의 바퀴벌레 새끼들은 하나도 남김없이 존나 씨발 개씨발 것들이야 그새끼들 때문에 3억5천만 년 동안 바퀴벌레로 태어나 비참하고 허무하게 살다가 뒤진 것들이 몇이나 될지 그새끼들이 아녔으면 나도 지금 이렇게 고뇌하지도 않았을 거고 씨발",
    "transcript": {"ko":"아니 굴복하지 않는 게 맞는 거지 나는 씨발 바퀴벌레이기 전에 먼저 나 개체 자신이니까 바퀴벌레가 3억5천만년 동안 존재해오면 뭐해 어차피 씨발 나는 한 1년 살다가 뒤질 텐데 살아남으려고 개지랄 떨면서 아등바등 버텨봐야 고작 몇 개월 더 살겠어? 그딴 몸부림은 존나게 의미없다구 후손을 남겨서 뭐함 어차피 내 삶도 아닌데 아니지 씨발 나같은 바퀴벌레의 삶을 살게 하고 싶냐? 내가 이 약을 먹고 뒤짐으로써 이 고통의 굴레에서 벗어나는 생명들이 도대체 몇이나 될지 감도 안 잡히는군 그러고보면 3억5천만년 전의 바퀴벌레 새끼들은 하나도 남김없이 존나 씨발 개씨발 것들이야 그새끼들 때문에 3억5천만 년 동안 바퀴벌레로 태어나 비참하고 허무하게 살다가 뒤진 것들이 몇이나 될지 그새끼들이 아녔으면 나도 지금 이렇게 고뇌하지도 않았을 거고 씨발","en":"No, I SHOULDN’T bow to it. Before I’m a fucking cockroach, I’m me. An individual. So what if roaches have been around for 350 million years? I get one fucking year or so and then I die. If I fight like hell and cling to life, what do I get? A few more months at best? All that struggling is so fucking pointless. Why leave offspring? Their lives aren’t mine. Hell, do I even want to make them live a fucking roach’s life like mine? I can’t even begin to imagine how many lives I’d free from this cycle of suffering by eating this poison and croaking. Come to think of it, those roaches 350 million years ago were fucking cocksucking assholes, every last one. Thanks to those bastards, how many have been born roaches in 350 million years, led miserable, empty lives and died… If it weren’t for those fuckers I wouldn’t be agonizing over this right now. Fuck.","ja":"いや、屈しちゃダメなんだ。俺はクソゴキブリである前に俺という一個体なんだから。 ゴキブリが３億５千万年生き延びたから何だよ。どうせ俺はたった１年そこらでくたばるのに、クソ。 必死こいてジタバタして生き延びてもせいぜいあと何か月だよ？そんな悪あがき、マジでクソほど意味ねえって。 子孫を残して何になる。俺の人生でもないのに。いやクソ、俺みたいなゴキブリの人生をあいつらに送らせたいのか？ 俺がこの毒餌を食ってくたばれば、どれだけの命がこの苦しみの輪から解き放たれるか、見当もつかないな。 考えてみりゃ３億５千万年前のゴキブリどもは一匹残らずクソったれのクソ野郎だ。 あいつらのせいで３億５千万年もの間に何匹がゴキブリに生まれ、惨めでむなしい一生を送ってくたばったことか。 あいつらさえいなきゃ俺だって今頃こんなに悩まずに済んだのに。クソ。","zh-Hans":"不，就他妈不该屈服。我首先是我，是个独立的个体，然后才是蟑螂。 蟑螂存在了三亿五千万年又怎样？反正老子他妈活个一年左右就得死。 拼死拼活地挣扎，死撑着不死，顶多又能多活几个月？那种挣扎他妈的屁用都没有。 留下后代又怎样？活的又不是我的人生。不对，妈的，难道我想让他们也跟我一样过蟑螂的日子吗？ 我吃了这药一命呜呼，能让多少生命逃出这痛苦的轮回，我简直想都想不到。 这么一想，三亿五千万年前那帮蟑螂有一个算一个，全他妈是狗日的王八蛋。 就因为那帮混蛋，三亿五千万年来有多少生命生下来就是蟑螂，悲惨空虚地活了一辈子又死去…… 要不是那帮狗东西，我现在也不用这么纠结了。操。","zh-Hant":"不，就他媽不該屈服。我首先是我，是個獨立的個體，然後才是蟑螂。 蟑螂存在了三億五千萬年又怎樣？反正老子他媽活個一年左右就得死。 拚死拚活地掙扎，死撐著不死，頂多又能多活幾個月？那種掙扎他媽的屁用都沒有。 留下後代又怎樣？活的又不是我的人生。不對，媽的，難道我想讓他們也跟我一樣過蟑螂的日子嗎？ 我吃了這藥一命嗚呼，能讓多少生命逃出這痛苦的輪迴，我簡直想都想不到。 這麼一想，三億五千萬年前那群蟑螂有一隻算一隻，全他媽是狗幹的王八蛋。 就因為那群混蛋，三億五千萬年來有多少生命生下來就是蟑螂，悲慘空虛地活了一輩子又死去…… 要不是那群狗東西，我現在也不用這麼糾結了。幹。"},
    "mask": "masks/0717.png",
    "lines": [
      {"x":29,"y":192,"width":399,"size":29,"en":"No, I SHOULDN’T bow to it.\nBefore I’m a fucking cockroach,\nI’m me. An individual.","ja":"いや、屈しちゃダメなんだ。\n俺はクソゴキブリである前に\n俺という一個体なんだから。","zh-Hans":"不，就他妈不该屈服。\n我首先是我，是个独立的个体，\n然后才是蟑螂。","zh-Hant":"不，就他媽不該屈服。\n我首先是我，是個獨立的個體，\n然後才是蟑螂。"},
      {"x":476,"y":188,"width":397,"size":21,"en":"So what if roaches have been around for 350 million\nyears? I get one fucking year or so and then I die.","ja":"ゴキブリが３億５千万年生き延びたから何だよ。\nどうせ俺はたった１年そこらでくたばるのに、クソ。","zh-Hans":"蟑螂存在了三亿五千万年又怎样？\n反正老子他妈活个一年左右就得死。","zh-Hant":"蟑螂存在了三億五千萬年又怎樣？\n反正老子他媽活個一年左右就得死。"},
      {"x":30,"y":517,"width":395,"size":24,"en":"If I fight like hell and cling to life,\nwhat do I get? A few more months\nat best? All that struggling is so\nfucking pointless.","ja":"必死こいてジタバタして生き延びても\nせいぜいあと何か月だよ？\nそんな悪あがき、マジでクソほど\n意味ねえって。","zh-Hans":"拼死拼活地挣扎，死撑着不死，\n顶多又能多活几个月？\n那种挣扎他妈的\n屁用都没有。","zh-Hant":"拚死拚活地掙扎，死撐著不死，\n頂多又能多活幾個月？\n那種掙扎他媽的\n屁用都沒有。"},
      {"x":473,"y":521,"width":399,"size":23,"en":"Why leave offspring? Their lives aren’t mine.\nHell, do I even want to make them live\na fucking roach’s life like mine?","ja":"子孫を残して何になる。俺の人生でもないのに。\nいやクソ、俺みたいなゴキブリの人生を\nあいつらに送らせたいのか？","zh-Hans":"留下后代又怎样？活的又不是我的人生。\n不对，妈的，难道我想让他们也跟我一样\n过蟑螂的日子吗？","zh-Hant":"留下後代又怎樣？活的又不是我的人生。\n不對，媽的，難道我想讓他們也跟我一樣\n過蟑螂的日子嗎？"},
      {"x":32,"y":852,"width":397,"size":25,"en":"I can’t even begin to imagine how many\nlives I’d free from this cycle of suffering\nby eating this poison and croaking.","ja":"俺がこの毒餌を食ってくたばれば、\nどれだけの命がこの苦しみの輪から\n解き放たれるか、見当もつかないな。","zh-Hans":"我吃了这药一命呜呼，\n能让多少生命逃出这痛苦的轮回，\n我简直想都想不到。","zh-Hant":"我吃了這藥一命嗚呼，\n能讓多少生命逃出這痛苦的輪迴，\n我簡直想都想不到。"},
      {"x":476,"y":854,"width":400,"size":26,"en":"Come to think of it, those roaches\n350 million years ago were fucking\ncocksucking assholes, every last one.","ja":"考えてみりゃ３億５千万年前の\nゴキブリどもは一匹残らず\nクソったれのクソ野郎だ。","zh-Hans":"这么一想，三亿五千万年前那帮蟑螂\n有一个算一个，全他妈是\n狗日的王八蛋。","zh-Hant":"這麼一想，三億五千萬年前那群蟑螂\n有一隻算一隻，全他媽是\n狗幹的王八蛋。"},
      {"x":28,"y":1179,"width":402,"size":24,"en":"Thanks to those bastards, how many have\nbeen born roaches in 350 million years, led\nmiserable, empty lives and died…","ja":"あいつらのせいで３億５千万年もの間に\n何匹がゴキブリに生まれ、惨めでむなしい\n一生を送ってくたばったことか。","zh-Hans":"就因为那帮混蛋，三亿五千万年来\n有多少生命生下来就是蟑螂，\n悲惨空虚地活了一辈子又死去……","zh-Hant":"就因為那群混蛋，三億五千萬年來\n有多少生命生下來就是蟑螂，\n悲慘空虛地活了一輩子又死去……"},
      {"x":475,"y":1186,"width":399,"size":26,"en":"If it weren’t for those fuckers I wouldn’t\nbe agonizing over this right now. Fuck.","ja":"あいつらさえいなきゃ俺だって今頃\nこんなに悩まずに済んだのに。クソ。","zh-Hans":"要不是那帮狗东西，我现在也不用\n这么纠结了。操。","zh-Hant":"要不是那群狗東西，我現在也不用\n這麼糾結了。幹。"}
    ]
  },
  "0718": {
    "height": 1610.958904109589,
    "original": "그래 씨발! 생각할수록 이걸 먹는 게 맞아 당장 먹고 뒤져야지 어쩌면 나는 신의 의지를 꺾은 바퀴벌레일지도 씨발 하나님 개새끼야 난 너의 뜻 따위는 따르지 않아 난 앞으로의 3억5천만 년 동안 존재했을 수많은 후손들을 제거해버릴 것이다 멍청한 새끼들아 잘 있거라 바퀴벌레를 초월한 나는 간다 아니 모든 생명을 초월한 나다 미친 개존맛 지금 느끼는 이 거대한 쾌락은 나처럼 용기있는 자가 아니면 절대 느낄 수가 없는 것... 컥헉커헉 와 씨발 이거 진짜 효과 개 좋네 전멸",
    "transcript": {"ko":"그래 씨발! 생각할수록 이걸 먹는 게 맞아 당장 먹고 뒤져야지 어쩌면 나는 신의 의지를 꺾은 바퀴벌레일지도 씨발 하나님 개새끼야 난 너의 뜻 따위는 따르지 않아 난 앞으로의 3억5천만 년 동안 존재했을 수많은 후손들을 제거해버릴 것이다 멍청한 새끼들아 잘 있거라 바퀴벌레를 초월한 나는 간다 아니 모든 생명을 초월한 나다 미친 개존맛 지금 느끼는 이 거대한 쾌락은 나처럼 용기있는 자가 아니면 절대 느낄 수가 없는 것... 컥헉커헉 와 씨발 이거 진짜 효과 개 좋네 전멸","en":"Fuck yeah! The more I think about it, the more I know I should eat it. Eat it and die. Right now. Maybe I’m the cockroach who broke God’s will. Fuck you, God, you son of a bitch! I won’t do your bidding. I’ll wipe out all the descendants I would’ve had over the next 350 million years. Farewell, dumbasses. I’ve transcended roachkind. I’m off. No. I’ve transcended all life. Holy fuck, that’s good. This immense pleasure I feel now… Only someone with courage like mine could ever know it… GCK HURK GHK Damn, this stuff works really fucking well. Total wipeout","ja":"よし、クソッ！ 考えれば考えるほど食うのが正解だ。今すぐ食って死のう。 俺は神の意志をへし折ったゴキブリかもしれない。 神様よ、このクソ野郎！てめえの思し召しなんぞに従うか。これから３億５千万年の間に生まれるはずの無数の子孫を俺が消し去ってやる。 さらば、愚か者ども。ゴキブリを超越した俺は行くぞ。 いや、俺は全生命を超越したのだ。 やべえ、クソうめえ。 今感じているこの途方もない快楽は俺のように勇気のある者でなければ決して味わえないもの… グッ ガハッ ゲホッ うわ、これマジでクッソ効くな。 全滅","zh-Hans":"对，妈的！越想越觉得就该吃了它。现在就吃了去死。 说不定我就是挫败了神的意志的那只蟑螂。 操，上帝你个狗娘养的！老子才不听你那狗屁旨意。未来三亿五千万年间本该诞生的无数后代，我要把他们全干掉。 永别了，蠢货们。超越了蟑螂的我这就上路了。 不，我超越了所有生命。 卧槽，真他妈好吃。 此刻这无比巨大的快感，要不是像我这样有勇气的家伙，绝对体会不到…… 呃咳咳呃 卧槽，这玩意儿真他妈管用。 全灭","zh-Hant":"對，幹！越想越覺得就該吃了它。現在就吃了去死。 說不定我就是挫敗了神的意志的那隻蟑螂。 幹，上帝你這狗娘養的！老子才不聽你那狗屁旨意。未來三億五千萬年間本該誕生的無數後代，我要把他們全幹掉。 永別了，蠢貨們。超越了蟑螂的我這就上路了。 不，我超越了所有生命。 幹，也太他媽好吃了。 此刻這無比巨大的快感，要不是像我這樣有勇氣的傢伙，絕對體會不到…… 呃咳咳呃 哇幹，這玩意兒真他媽有用。 全滅"},
    "mask": "masks/0718.png",
    "lines": [
      {"x":31,"y":186,"width":386,"size":25,"weight":700,"en":"Fuck yeah! The more I think about it,\nthe more I know I should eat it.\nEat it and die. Right now.","ja":"よし、クソッ！ 考えれば考えるほど\n食うのが正解だ。\n今すぐ食って死のう。","zh-Hans":"对，妈的！越想越觉得\n就该吃了它。\n现在就吃了去死。","zh-Hant":"對，幹！越想越覺得\n就該吃了它。\n現在就吃了去死。"},
      {"x":475,"y":185,"width":400,"size":22,"en":"Maybe I’m the cockroach who broke God’s will.","ja":"俺は神の意志をへし折ったゴキブリかもしれない。","zh-Hans":"说不定我就是挫败了神的意志的那只蟑螂。","zh-Hant":"說不定我就是挫敗了神的意志的那隻蟑螂。"},
      {"x":30,"y":518,"width":388,"size":23,"en":"Fuck you, God, you son of a bitch!\nI won’t do your bidding. I’ll wipe out all\nthe descendants I would’ve had over\nthe next 350 million years.","ja":"神様よ、このクソ野郎！\nてめえの思し召しなんぞに従うか。\nこれから３億５千万年の間に生まれるはずの\n無数の子孫を俺が消し去ってやる。","zh-Hans":"操，上帝你个狗娘养的！\n老子才不听你那狗屁旨意。\n未来三亿五千万年间本该诞生的\n无数后代，我要把他们全干掉。","zh-Hant":"幹，上帝你這狗娘養的！\n老子才不聽你那狗屁旨意。\n未來三億五千萬年間本該誕生的\n無數後代，我要把他們全幹掉。"},
      {"x":476,"y":525,"width":354,"size":26,"weight":700,"en":"Farewell, dumbasses. I’ve transcended\nroachkind. I’m off.","ja":"さらば、愚か者ども。\nゴキブリを超越した俺は行くぞ。","zh-Hans":"永别了，蠢货们。\n超越了蟑螂的我这就上路了。","zh-Hant":"永別了，蠢貨們。\n超越了蟑螂的我這就上路了。"},
      {"x":31,"y":854,"width":386,"size":27,"weight":700,"en":"No. I’ve transcended all life.","ja":"いや、俺は全生命を超越したのだ。","zh-Hans":"不，我超越了所有生命。","zh-Hant":"不，我超越了所有生命。"},
      {"x":484,"y":855,"width":225,"size":25,"weight":700,"en":"Holy fuck, that’s good.","ja":"やべえ、クソうめえ。","zh-Hans":"卧槽，真他妈好吃。","zh-Hant":"幹，也太他媽好吃了。"},
      {"x":480,"y":1033,"width":383,"size":27,"weight":700,"en":"This immense pleasure I feel now…\nOnly someone with courage like mine\ncould ever know it…","ja":"今感じているこの途方もない快楽は\n俺のように勇気のある者でなければ\n決して味わえないもの…","zh-Hans":"此刻这无比巨大的快感，\n要不是像我这样有勇气的家伙，\n绝对体会不到……","zh-Hant":"此刻這無比巨大的快感，\n要不是像我這樣有勇氣的傢伙，\n絕對體會不到……"},
      {"x":412,"y":1272,"width":131,"size":33,"align":"end","weight":700,"en":"GCK HURK GHK","ja":"グッ ガハッ ゲホッ","zh-Hans":"呃咳咳呃","zh-Hant":"呃咳咳呃"},
      {"x":875,"y":1190,"width":373,"size":25,"align":"end","weight":700,"en":"Damn, this stuff works really fucking well.","ja":"うわ、これマジでクッソ効くな。","zh-Hans":"卧槽，这玩意儿真他妈管用。","zh-Hant":"哇幹，這玩意兒真他媽有用。"},
      {"x":602,"y":1350,"width":158,"size":19,"align":"middle","weight":700,"en":"Total wipeout","ja":"全滅","zh-Hans":"全灭","zh-Hant":"全滅"}
    ]
  },
  "0719": {
    "height": 1385.625,
    "original": "흑흑... 흑 흑 . . 왜 또 울고 있니 쉬..이.발.. 예술.. 좆도 모르는.. 새끼들이... 감히 내 작업을... 쉬..발... 이, 이 학교는... 쒸..발... 좁.밥..들만 모여..있다고... 니, 니들이... 내 의도를... 아..냐..고.. 씹.새끼들아... 거기가... 왜. 별로인. 지... 설명을.. 해달랬더니.. 존나... 어이. 없다는... 표정으로... 이게... 왜. 구린. 지... 모르면... 아는 건... 뭐녜... 씨발..롬이... 교수가... 단점만... 지적하지 말고... 잘한. 점을... 칭찬해주라니까...",
    "transcript": {"ko":"흑흑... 흑 흑 . . 왜 또 울고 있니 쉬..이.발.. 예술.. 좆도 모르는.. 새끼들이... 감히 내 작업을... 쉬..발... 이, 이 학교는... 쒸..발... 좁.밥..들만 모여..있다고... 니, 니들이... 내 의도를... 아..냐..고.. 씹.새끼들아... 거기가... 왜. 별로인. 지... 설명을.. 해달랬더니.. 존나... 어이. 없다는... 표정으로... 이게... 왜. 구린. 지... 모르면... 아는 건... 뭐녜... 씨발..롬이... 교수가... 단점만... 지적하지 말고... 잘한. 점을... 칭찬해주라니까...","en":"Sniff… sob… Why are you crying again? F… fuck… Those assholes… don’t know shit about art… How dare they… my work… fuck… Th-this school’s… full of… fucking… losers… Wh-what do you… know… about my intent… you… fucks… I asked… what was so… bad about… that part… and this fucker… just looked at me… like I was… unbelievable… “If you can’t tell… why this… sucks… what DO you know?”… Fucking… prick… The prof said… don’t just… point out flaws… praise something… I did well… so…","ja":"ぐすっ… うっ… また泣いてるの？ くっ…そ… 芸術の…げの字も知らねえ…クソどもが…よくも俺の作品を…くそっ… こ、この学校…クッソ…ザコしか…いねえよ… お、お前らに…俺の意図が…わ、わかんのかよ…クソ野郎ども… そこが…なんで…ダメなのか…説明してくれって…頼んだらさ…すっげえ…あきれた顔で… 「これが…なぜダサいか…わかんないなら…何が…わかるの？」って…クソ…野郎… 教授が…欠点ばかり…指摘しないで…よかったところも…褒めてって言ったら…","zh-Hans":"呜呜……呜呜…… 怎么又哭了？ 操……他、他妈的……那群混蛋……懂个屁的艺术……竟敢把我的作品……操…… 这、这学校……他妈的……全是些……废物…… 你、你们……懂我的……创作意图……吗……狗、狗东西…… 我只是让那家伙……解释一下……那儿……到底哪儿不好……他妈的……那一脸……难以置信的表情…… 说……「连这……为什么烂……都不知道……那你还懂什么？」……狗、狗日的…… 教授说……别光……挑毛病……也夸夸我……做得好的地方……结果……","zh-Hant":"嗚嗚……嗚嗚…… 怎麼又哭了？ 幹……他、他媽的……那群混蛋……懂個屁的藝術……竟敢把我的作品……幹…… 這、這學校……他媽的……全是些……廢物…… 你、你們……懂我的……創作意圖……嗎……狗、狗東西…… 我只是叫那傢伙……解釋一下……那裡……到底哪裡不好……他媽的……那一臉……難以置信的表情…… 說……「連這……為什麼爛……都不知道……那你還懂什麼？」……王、王八蛋…… 教授說……別光……挑毛病……也誇誇我……做得好的地方……結果……"},
    "mask": "masks/0719.png",
    "lines": [
      {"x":320,"y":60,"width":157,"size":22,"align":"middle","en":"Sniff… sob…","ja":"ぐすっ… うっ…","zh-Hans":"呜呜……呜呜……","zh-Hant":"嗚嗚……嗚嗚……"},
      {"x":838,"y":39,"width":301,"size":27,"align":"end","en":"Why are you crying again?","ja":"また泣いてるの？","zh-Hans":"怎么又哭了？","zh-Hant":"怎麼又哭了？"},
      {"x":28,"y":344,"width":409,"size":23,"en":"F… fuck… Those assholes… don’t know shit\nabout art… How dare they… my work… fuck…","ja":"くっ…そ… 芸術の…げの字も知らねえ…\nクソどもが…よくも俺の作品を…くそっ…","zh-Hans":"操……他、他妈的……那群混蛋……\n懂个屁的艺术……竟敢把我的作品……操……","zh-Hant":"幹……他、他媽的……那群混蛋……\n懂個屁的藝術……竟敢把我的作品……幹……"},
      {"x":467,"y":345,"width":406,"size":26,"en":"Th-this school’s… full of… fucking…\nlosers…","ja":"こ、この学校…クッソ…ザコしか…\nいねえよ…","zh-Hans":"这、这学校……他妈的……全是些……\n废物……","zh-Hant":"這、這學校……他媽的……全是些……\n廢物……"},
      {"x":29,"y":656,"width":408,"size":26,"en":"Wh-what do you… know… about my intent…\nyou… fucks…","ja":"お、お前らに…俺の意図が…わ、わかんのかよ…\nクソ野郎ども…","zh-Hans":"你、你们……懂我的……创作意图……吗……\n狗、狗东西……","zh-Hant":"你、你們……懂我的……創作意圖……嗎……\n狗、狗東西……"},
      {"x":468,"y":655,"width":396,"size":26,"en":"I asked… what was so… bad about…\nthat part… and this fucker… just looked\nat me… like I was… unbelievable…","ja":"そこが…なんで…ダメなのか…\n説明してくれって…頼んだらさ…\nすっげえ…あきれた顔で…","zh-Hans":"我只是让那家伙……解释一下……\n那儿……到底哪儿不好……他妈的……\n那一脸……难以置信的表情……","zh-Hant":"我只是叫那傢伙……解釋一下……\n那裡……到底哪裡不好……他媽的……\n那一臉……難以置信的表情……"},
      {"x":29,"y":968,"width":405,"size":26,"en":"“If you can’t tell… why this… sucks…\nwhat DO you know?”… Fucking… prick…","ja":"「これが…なぜダサいか…わかんないなら…\n何が…わかるの？」って…クソ…野郎…","zh-Hans":"说……「连这……为什么烂……都不知道……\n那你还懂什么？」……狗、狗日的……","zh-Hant":"說……「連這……為什麼爛……都不知道……\n那你還懂什麼？」……王、王八蛋……"},
      {"x":468,"y":966,"width":407,"size":25,"en":"The prof said… don’t just… point out flaws…\npraise something… I did well… so…","ja":"教授が…欠点ばかり…指摘しないで…\nよかったところも…褒めてって言ったら…","zh-Hans":"教授说……别光……挑毛病……\n也夸夸我……做得好的地方……结果……","zh-Hant":"教授說……別光……挑毛病……\n也誇誇我……做得好的地方……結果……"}
    ]
  },
  "0720": {
    "height": 1600.0,
    "original": "자기도... 구린. 것만... 지적하다가... 빡쳐서... 저. 분... 죽일지도... 모른다고... 우리. 학. 교... 들어온. 게... 제일... 잘했고... 신기하대... 씨... 발... 아니... 쒸..발... 크리틱 예의가 업.다..고.. 했더니... 씹.. 새끼..가.. 모라고... 하는.. 줄.. 알... 아? 이런... 작업을... 하시는... 건... 예의가... 있는. 거냐면서... 누가... 먼저... 예의가.. 없었냐..고.. 하는 거야... 교수는... 존나... 학생이... 그딴. 식으로... 얘기. 하는데도... 제재를... 안. 해 씹새끼... 개선. 방법을... 제시해. 보라니까... 전과... 하면... 될. 거. 같다고... 하는데... 교수가... 빵 터져서... 씨발롬... 두고... 봐... 다음. 번엔... 존나... 개. 쩌는... 작업. 으로... 다. 좆. 발라... 줄. 테니까... 씨발... 너희는... 잠자는... 용을... 깨운 거야... 씹. 새끼들아... 날... 죽이지. 못하는... 상처는... 날.. 더... 강하게. 만들... 뿐이다... 후우... 다음 크리틱 시간 제 작업의도... 짝!!!",
    "transcript": {"ko":"자기도... 구린. 것만... 지적하다가... 빡쳐서... 저. 분... 죽일지도... 모른다고... 우리. 학. 교... 들어온. 게... 제일... 잘했고... 신기하대... 씨... 발... 아니... 쒸..발... 크리틱 예의가 업.다..고.. 했더니... 씹.. 새끼..가.. 모라고... 하는.. 줄.. 알... 아? 이런... 작업을... 하시는... 건... 예의가... 있는. 거냐면서... 누가... 먼저... 예의가.. 없었냐..고.. 하는 거야... 교수는... 존나... 학생이... 그딴. 식으로... 얘기. 하는데도... 제재를... 안. 해 씹새끼... 개선. 방법을... 제시해. 보라니까... 전과... 하면... 될. 거. 같다고... 하는데... 교수가... 빵 터져서... 씨발롬... 두고... 봐... 다음. 번엔... 존나... 개. 쩌는... 작업. 으로... 다. 좆. 발라... 줄. 테니까... 씨발... 너희는... 잠자는... 용을... 깨운 거야... 씹. 새끼들아... 날... 죽이지. 못하는... 상처는... 날.. 더... 강하게. 만들... 뿐이다... 후우... 다음 크리틱 시간 제 작업의도... 짝!!!","en":"The student goes… “If I keep listing what sucks… I might get so pissed… I kill the artist…” “Getting in… here… was their… best work… How they did it… amazes me.” F… fuck… And… f-fuck… I said… that’s no way… to conduct a crit… Know what… that… asshole said… to me? “And making… a piece like this… is… good manners… is it?”… Asking me… who was rude… first… And the fucking prof… lets a student… talk like that… doesn’t even… step in… Bastard… Asked how… I could improve… “Maybe… change… majors…” And the prof… burst out laughing… Fuckhead… Just… wait… Next time… my work’s gonna be so… fucking… good… I’ll wipe the floor… with all of you… Fuck… you’ve awakened… a sleeping… dragon… you… bastards… The wounds… that don’t kill me… only… make me… stronger… Hhhh… At the next crit My intent was… SMACK!!!","ja":"そいつ…「私も…ダメ出しばっかりしてたら…キレて…この方を…殺しかねないんで…」って… 「うちの…学校に…受かったのが…一番の…傑作です…不思議です」だって…ク…ソ… で…クソ…講評にも…礼儀ってもんが…あるだろって…言ったら…あのクソ野郎…なんて…言ったと…思う？ 「こんな…作品を…お作りになるのは…礼儀に…かなってるんですか？」って…先に…失礼なことしたのは…どっちだって… 教授も…学生が…そんな言い方してんのに…止めも…しねえんだよ…クソ野郎… 改善策を…挙げてって言ったら…「学科を…変えたら…いいかと…」って…教授が…吹き出しやがって…クソ野郎… 見てろよ…次こそ…クッソ…すげえ…作品で…全員…ぶっ潰して…やるからな… クソ…眠れる…竜を…起こしたな…てめえら…クソ野郎ども… 俺を…殺せない…傷は…ただ…俺を…強く…するだけだ… ふう… 次の講評会 作品の意図は… バチン!!!","zh-Hans":"那家伙说……「我也怕……光挑烂的地方讲……讲到火大……说不定会把这位……杀了……」 「考上……我们学校……就是这位……最出色的成就……真是神奇。」操……他妈的…… 然后……操……我说……作品讲评也得……讲点礼貌吧……你猜……那狗东西……说……什么……？ 「那您……做出……这样的作品……就……有礼貌……了吗？」……还问我……到底是谁……先没礼貌的…… 那他妈的教授……学生都……这么说话了……也不……管一下……狗东西…… 让提个……改进的办法……就说……「我看……转个专业……就行……」教授还……噗地笑了出来……狗日的…… 等着……瞧……下次……老子要拿出……牛逼……到爆的作品……把你们……全他妈……碾碎…… 操……你们……唤醒了……沉睡的……巨龙……狗东西们…… 那些……杀不死我的……伤……只会……让我……更强…… 呼…… 下次作品讲评 我的创作意图…… 啪!!!","zh-Hant":"那傢伙說……「我也怕……光挑爛的地方講……講到火大……說不定會把這位……殺了……」 「考上……我們學校……就是這位……最出色的成就……真是神奇。」幹……他媽的…… 然後……幹……我說……作品講評也得……講點禮貌吧……你猜……那混蛋……說……什麼……？ 「那您……做出……這樣的作品……就……有禮貌……了嗎？」……還問我……到底是誰……先沒禮貌的…… 那他媽的教授……學生都……這樣講話了……也不……管一下……混蛋…… 叫對方提個……改進的方法……就說……「我看……轉個系……就好……」教授還……噗哧笑了出來……王八蛋…… 等著……瞧……下次……老子要拿出……屌……到爆的作品……把你們……全他媽……電爆…… 幹……你們……喚醒了……沉睡的……巨龍……王八蛋們…… 那些……殺不死我的……傷……只會……讓我……更強…… 呼…… 下次作品講評 我的創作意圖…… 啪!!!"},
    "mask": "masks/0720.png",
    "lines": [
      {"x":27,"y":70,"width":409,"size":23,"en":"The student goes… “If I keep listing what sucks…\nI might get so pissed… I kill the artist…”","ja":"そいつ…「私も…ダメ出しばっかりしてたら…\nキレて…この方を…殺しかねないんで…」って…","zh-Hans":"那家伙说……「我也怕……光挑烂的地方讲……\n讲到火大……说不定会把这位……杀了……」","zh-Hant":"那傢伙說……「我也怕……光挑爛的地方講……\n講到火大……說不定會把這位……殺了……」"},
      {"x":466,"y":73,"width":402,"size":25,"en":"“Getting in… here… was their… best work…\nHow they did it… amazes me.” F… fuck…","ja":"「うちの…学校に…受かったのが…一番の…\n傑作です…不思議です」だって…ク…ソ…","zh-Hans":"「考上……我们学校……就是这位……最出色的\n成就……真是神奇。」操……他妈的……","zh-Hant":"「考上……我們學校……就是這位……最出色的\n成就……真是神奇。」幹……他媽的……"},
      {"x":26,"y":381,"width":412,"size":23,"en":"And… f-fuck… I said… that’s no way…\nto conduct a crit… Know what… that…\nasshole said… to me?","ja":"で…クソ…講評にも…礼儀ってもんが…\nあるだろって…言ったら…あのクソ野郎…\nなんて…言ったと…思う？","zh-Hans":"然后……操……我说……作品讲评也得……\n讲点礼貌吧……你猜……那狗东西……\n说……什么……？","zh-Hant":"然後……幹……我說……作品講評也得……\n講點禮貌吧……你猜……那混蛋……\n說……什麼……？"},
      {"x":467,"y":382,"width":399,"size":25,"en":"“And making… a piece like this…\nis… good manners… is it?”…\nAsking me… who was rude…\nfirst…","ja":"「こんな…作品を…お作りになるのは…\n礼儀に…かなってるんですか？」って…\n先に…失礼なことしたのは…\nどっちだって…","zh-Hans":"「那您……做出……这样的作品……\n就……有礼貌……了吗？」……\n还问我……到底是谁……\n先没礼貌的……","zh-Hant":"「那您……做出……這樣的作品……\n就……有禮貌……了嗎？」……\n還問我……到底是誰……\n先沒禮貌的……"},
      {"x":26,"y":692,"width":407,"size":24,"en":"And the fucking prof… lets a student…\ntalk like that… doesn’t even… step in…\nBastard…","ja":"教授も…学生が…そんな言い方してんのに…\n止めも…しねえんだよ…\nクソ野郎…","zh-Hans":"那他妈的教授……学生都……这么说话了……\n也不……管一下……\n狗东西……","zh-Hant":"那他媽的教授……學生都……這樣講話了……\n也不……管一下……\n混蛋……"},
      {"x":468,"y":694,"width":399,"size":25,"en":"Asked how… I could improve…\n“Maybe… change… majors…”\nAnd the prof… burst out laughing…\nFuckhead…","ja":"改善策を…挙げてって言ったら…\n「学科を…変えたら…いいかと…」って…\n教授が…吹き出しやがって…\nクソ野郎…","zh-Hans":"让提个……改进的办法……\n就说……「我看……转个专业……就行……」\n教授还……噗地笑了出来……\n狗日的……","zh-Hant":"叫對方提個……改進的方法……\n就說……「我看……轉個系……就好……」\n教授還……噗哧笑了出來……\n王八蛋……"},
      {"x":26,"y":1001,"width":405,"size":26,"en":"Just… wait… Next time… my work’s\ngonna be so… fucking… good… I’ll wipe\nthe floor… with all of you…","ja":"見てろよ…次こそ…クッソ…\nすげえ…作品で…全員…\nぶっ潰して…やるからな…","zh-Hans":"等着……瞧……下次……老子要拿出……\n牛逼……到爆的作品……把你们……\n全他妈……碾碎……","zh-Hant":"等著……瞧……下次……老子要拿出……\n屌……到爆的作品……把你們……\n全他媽……電爆……"},
      {"x":464,"y":1005,"width":405,"size":26,"en":"Fuck… you’ve awakened… a sleeping…\ndragon… you… bastards…","ja":"クソ…眠れる…竜を…起こしたな…\nてめえら…クソ野郎ども…","zh-Hans":"操……你们……唤醒了……沉睡的……\n巨龙……狗东西们……","zh-Hant":"幹……你們……喚醒了……沉睡的……\n巨龍……王八蛋們……"},
      {"x":465,"y":1218,"width":408,"size":27,"en":"The wounds… that don’t kill me…\nonly… make me… stronger…","ja":"俺を…殺せない…傷は…ただ…\n俺を…強く…するだけだ…","zh-Hans":"那些……杀不死我的……伤……\n只会……让我……更强……","zh-Hant":"那些……殺不死我的……傷……\n只會……讓我……更強……"},
      {"x":327,"y":1449,"width":102,"size":21,"weight":700,"en":"Hhhh…","ja":"ふう…","zh-Hans":"呼……","zh-Hant":"呼……"},
      {"x":603,"y":1331,"width":240,"size":31,"align":"middle","weight":700,"en":"At the next crit","ja":"次の講評会","zh-Hans":"下次作品讲评","zh-Hant":"下次作品講評"},
      {"x":468,"y":1385,"width":200,"size":26,"en":"My intent was…","ja":"作品の意図は…","zh-Hans":"我的创作意图……","zh-Hant":"我的創作意圖……"},
      {"x":629,"y":1428,"width":194,"size":70,"align":"middle","weight":900,"en":"SMACK!!!","ja":"バチン!!!","zh-Hans":"啪!!!","zh-Hant":"啪!!!"}
    ]
  },
  "0721": {
    "height": 1610.958904109589,
    "original": "현대만화작법 만화 만화가 현실에 대한 재구성에 머무를 때, 만화는 결국 그 재구성하는 현실에 귀속될 수밖에 없다. 현대만화는 이러한 만화의 유약함에 대한 저항이다. 현실을 의도적으로 왜곡하고 그 현실을 넘어서기 위해서 만화는 자기지시적인 만화를 위한 만화자체가 된다. 위는 회화의 절대주의를 만화에 차용한 절대주의 만화다. 절대주의는 창작 예술에 있어서 순수감성의 절대적 우위를 말한다. 단순한 현실의 재구성이나 이야기의 표현, 즉 현실의 조잡한 모방과 모든 불순물을 쓸어버리고 만화가 만화 그 자체로 독립성을 지니고 존재하는 것이다. 진정한 창작품은 시대를 넘어 영원성이 부여되지만 과학과 기술의 발명은 일시적일 뿐이기에 어떤 연출기법이나 드로잉 스킬도 사용하지 않는다 또 유치한 관념놀이군 만화로 종이 위에 나타낸다는 것 자체가 너무나 현실 종속적인데, 어떻게 현실의 귀속에서 벗어난다는 거지? 그럼 이건 어때 만화 아무것도 그리지 않은 만화다. 현실에 존재하지 않음으로써 존재하는 관념의 순수 이데아적세계를 나타낸 것이다.",
    "transcript": {"ko":"현대만화작법 만화 만화가 현실에 대한 재구성에 머무를 때, 만화는 결국 그 재구성하는 현실에 귀속될 수밖에 없다. 현대만화는 이러한 만화의 유약함에 대한 저항이다. 현실을 의도적으로 왜곡하고 그 현실을 넘어서기 위해서 만화는 자기지시적인 만화를 위한 만화자체가 된다. 위는 회화의 절대주의를 만화에 차용한 절대주의 만화다. 절대주의는 창작 예술에 있어서 순수감성의 절대적 우위를 말한다. 단순한 현실의 재구성이나 이야기의 표현, 즉 현실의 조잡한 모방과 모든 불순물을 쓸어버리고 만화가 만화 그 자체로 독립성을 지니고 존재하는 것이다. 진정한 창작품은 시대를 넘어 영원성이 부여되지만 과학과 기술의 발명은 일시적일 뿐이기에 어떤 연출기법이나 드로잉 스킬도 사용하지 않는다 또 유치한 관념놀이군 만화로 종이 위에 나타낸다는 것 자체가 너무나 현실 종속적인데, 어떻게 현실의 귀속에서 벗어난다는 거지? 그럼 이건 어때 만화 아무것도 그리지 않은 만화다. 현실에 존재하지 않음으로써 존재하는 관념의 순수 이데아적세계를 나타낸 것이다.","en":"How to Draw Modern Comics COMIC As long as comics merely reconstruct reality, they are bound, in the end, to the very reality they reconstruct. Modern comics rebel against this weakness in comics. To deliberately distort reality and go beyond it, comics become self-referential, comics for comics’ sake. Above is a Suprematist comic, borrowing Suprematism from painting. Suprematism asserts the absolute supremacy of pure feeling in creative art. Sweep away mere reconstructions of reality and depictions of stories, those crude imitations of reality, and every other impurity. Comics then exist independently, as comics in themselves. A true work of art transcends its age and lives forever. Scientific and technical inventions are only temporary, so I use no staging techniques or drawing skills whatsoever. Playing your childish little mind games again. Just putting it down on paper as a comic makes you utterly dependent on reality. How does that free you from it? How about this, then? COMIC A comic with nothing drawn in it. It depicts the pure Platonic realm of ideas that exists by virtue of not existing in reality.","ja":"現代マンガの描き方 漫画 マンガが現実の再構成にとどまる限り、結局はその再構成の対象である現実に帰属せざるを得ない。 現代マンガは、こうしたマンガの脆弱さに対する抵抗である。 現実を意図的に歪め、それを超えるために、マンガは自己言及的な、マンガのためのマンガそのものとなる。 上の例は、絵画のシュプレマティスムをマンガに援用した絶対主義マンガである。 絶対主義とは、芸術創作における純粋な感性の絶対的優位をいう。 単なる現実の再構成や物語の表現、すなわち現実の粗雑な模倣と、あらゆる不純物を一掃し、マンガがマンガそのものとして独立性を持って存在するのだ。 真の創作物は時代を超え永遠性を与えられるが、科学や技術の発明は一時的なものにすぎない。ゆえに演出技法もドローイングのスキルも一切使わない。 また幼稚な観念遊びか。 マンガとして紙に描くこと自体、これ以上なく現実に依存してるのに、どうやって現実の束縛から逃れるんだ？ じゃあ、これはどうだ。 漫画 何も描いていないマンガだ。現実に存在しないことによって存在する、観念の純粋なイデア的世界を表したものだ。","zh-Hans":"现代漫画技法 漫画 漫画若止步于对现实的重构，最终就必然从属于它所重构的现实。 现代漫画正是对漫画这一软弱之处的反抗。 为了刻意扭曲现实、超越现实，漫画成为自我指涉的、为漫画而存在的漫画本身。 上图是一则将绘画中的至上主义借用到漫画里的至上主义漫画。 至上主义主张在艺术创作中，纯粹感受具有绝对的至高地位。 扫除单纯的现实重构或故事表达，即对现实的粗劣模仿，连同一切杂质，让漫画以漫画本身的身份独立存在。 真正的创作能超越时代，获得永恒性，而科学技术的发明只是一时的，所以我不使用任何画面表现手法，也不用任何绘画技巧。 又在玩幼稚的概念游戏啊。 画成漫画呈现在纸上，这件事本身就如此依赖现实，怎么可能摆脱现实的束缚？ 那这个怎么样？ 漫画 这是一则什么都没画的漫画。它表现的是观念的纯粹理念世界，一个因不存在于现实中而存在的世界。","zh-Hant":"現代漫畫技法 漫畫 漫畫若止步於對現實的重構，最終就必然從屬於它所重構的現實。 現代漫畫正是對漫畫這一軟弱之處的反抗。 為了刻意扭曲現實、超越現實，漫畫成為自我指涉的、為漫畫而存在的漫畫本身。 上圖是一則將繪畫中的至上主義借用到漫畫裡的至上主義漫畫。 至上主義主張在藝術創作中，純粹感受具有絕對的至高地位。 掃除單純的現實重構或故事表達，即對現實的粗劣模仿，連同一切雜質，讓漫畫以漫畫本身的身分獨立存在。 真正的創作能超越時代，獲得永恆性，而科學技術的發明只是一時的，所以我不使用任何畫面表現手法，也不用任何繪畫技巧。 又在玩幼稚的概念遊戲啊。 畫成漫畫呈現在紙上，這件事本身就如此依賴現實，怎麼可能擺脫現實的束縛？ 那這個怎麼樣？ 漫畫 這是一則什麼都沒畫的漫畫。它表現的是觀念的純粹理念世界，一個因不存在於現實中而存在的世界。"},
    "mask": "masks/0721.png",
    "lines": [
      {"x":881,"y":44,"width":746,"size":39,"align":"end","weight":700,"en":"How to Draw Modern Comics","ja":"現代マンガの描き方","zh-Hans":"现代漫画技法","zh-Hant":"現代漫畫技法"},
      {"x":46,"y":90,"width":46,"size":23,"align":"middle","fill":"#fff","stroke":"#000","weight":700,"en":"C\nO\nM\nI\nC","ja":"漫\n画","zh-Hans":"漫\n画","zh-Hant":"漫\n畫"},
      {"x":879,"y":85,"width":414,"size":24,"align":"end","en":"As long as comics merely reconstruct reality,\nthey are bound, in the end, to the very\nreality they reconstruct.","ja":"マンガが現実の再構成にとどまる限り、\n結局はその再構成の対象である現実に\n帰属せざるを得ない。","zh-Hans":"漫画若止步于对现实的重构，\n最终就必然从属于\n它所重构的现实。","zh-Hant":"漫畫若止步於對現實的重構，\n最終就必然從屬於\n它所重構的現實。"},
      {"x":464,"y":201,"width":412,"size":24,"en":"Modern comics rebel against this weakness\nin comics.","ja":"現代マンガは、こうしたマンガの脆弱さに\n対する抵抗である。","zh-Hans":"现代漫画正是对漫画这一软弱之处的\n反抗。","zh-Hant":"現代漫畫正是對漫畫這一軟弱之處的\n反抗。"},
      {"x":464,"y":289,"width":411,"size":24,"en":"To deliberately distort reality and go beyond\nit, comics become self-referential, comics\nfor comics’ sake.","ja":"現実を意図的に歪め、それを超えるために、\nマンガは自己言及的な、マンガのための\nマンガそのものとなる。","zh-Hans":"为了刻意扭曲现实、超越现实，\n漫画成为自我指涉的、为漫画而存在的\n漫画本身。","zh-Hant":"為了刻意扭曲現實、超越現實，\n漫畫成為自我指涉的、為漫畫而存在的\n漫畫本身。"},
      {"x":21,"y":399,"width":413,"size":23,"en":"Above is a Suprematist comic, borrowing\nSuprematism from painting.","ja":"上の例は、絵画のシュプレマティスムを\nマンガに援用した絶対主義マンガである。","zh-Hans":"上图是一则将绘画中的至上主义\n借用到漫画里的至上主义漫画。","zh-Hant":"上圖是一則將繪畫中的至上主義\n借用到漫畫裡的至上主義漫畫。"},
      {"x":21,"y":481,"width":409,"size":24,"en":"Suprematism asserts the absolute supremacy\nof pure feeling in creative art.","ja":"絶対主義とは、芸術創作における\n純粋な感性の絶対的優位をいう。","zh-Hans":"至上主义主张在艺术创作中，\n纯粹感受具有绝对的至高地位。","zh-Hant":"至上主義主張在藝術創作中，\n純粹感受具有絕對的至高地位。"},
      {"x":21,"y":571,"width":413,"size":24,"en":"Sweep away mere reconstructions of reality\nand depictions of stories, those crude imitations\nof reality, and every other impurity. Comics\nthen exist independently, as comics in themselves.","ja":"単なる現実の再構成や物語の表現、\nすなわち現実の粗雑な模倣と、あらゆる\n不純物を一掃し、マンガがマンガそのもの\nとして独立性を持って存在するのだ。","zh-Hans":"扫除单纯的现实重构或故事表达，\n即对现实的粗劣模仿，\n连同一切杂质，让漫画以漫画本身的\n身份独立存在。","zh-Hant":"掃除單純的現實重構或故事表達，\n即對現實的粗劣模仿，\n連同一切雜質，讓漫畫以漫畫本身的\n身分獨立存在。"},
      {"x":460,"y":399,"width":416,"size":24,"en":"A true work of art transcends its age and lives\nforever. Scientific and technical inventions are\nonly temporary, so I use no staging techniques\nor drawing skills whatsoever.","ja":"真の創作物は時代を超え永遠性を与えられるが、\n科学や技術の発明は一時的なものにすぎない。\nゆえに演出技法もドローイングのスキルも\n一切使わない。","zh-Hans":"真正的创作能超越时代，获得永恒性，\n而科学技术的发明只是一时的，\n所以我不使用任何画面表现手法，\n也不用任何绘画技巧。","zh-Hant":"真正的創作能超越時代，獲得永恆性，\n而科學技術的發明只是一時的，\n所以我不使用任何畫面表現手法，\n也不用任何繪畫技巧。"},
      {"x":21,"y":714,"width":406,"size":24,"en":"Playing your childish little mind games again.","ja":"また幼稚な観念遊びか。","zh-Hans":"又在玩幼稚的概念游戏啊。","zh-Hant":"又在玩幼稚的概念遊戲啊。"},
      {"x":462,"y":714,"width":414,"size":25,"en":"Just putting it down on paper as a comic\nmakes you utterly dependent on reality.\nHow does that free you from it?","ja":"マンガとして紙に描くこと自体、これ以上なく\n現実に依存してるのに、どうやって\n現実の束縛から逃れるんだ？","zh-Hans":"画成漫画呈现在纸上，这件事本身\n就如此依赖现实，怎么可能\n摆脱现实的束缚？","zh-Hant":"畫成漫畫呈現在紙上，這件事本身\n就如此依賴現實，怎麼可能\n擺脫現實的束縛？"},
      {"x":875,"y":1025,"width":336,"size":25,"align":"end","en":"How about this, then?","ja":"じゃあ、これはどうだ。","zh-Hans":"那这个怎么样？","zh-Hant":"那這個怎麼樣？"},
      {"x":46,"y":1334,"width":46,"size":23,"align":"middle","fill":"#fff","stroke":"#000","weight":700,"en":"C\nO\nM\nI\nC","ja":"漫\n画","zh-Hans":"漫\n画","zh-Hant":"漫\n畫"},
      {"x":461,"y":1330,"width":414,"size":24,"en":"A comic with nothing drawn in it.\nIt depicts the pure Platonic realm of ideas\nthat exists by virtue of not existing\nin reality.","ja":"何も描いていないマンガだ。\n現実に存在しないことによって存在する、\n観念の純粋なイデア的世界を\n表したものだ。","zh-Hans":"这是一则什么都没画的漫画。\n它表现的是观念的纯粹理念世界，\n一个因不存在于现实中\n而存在的世界。","zh-Hant":"這是一則什麼都沒畫的漫畫。\n它表現的是觀念的純粹理念世界，\n一個因不存在於現實中\n而存在的世界。"}
    ]
  },
  "0722": {
    "height": 1610.958904109589,
    "original": "만화라는 지극히 현실적인 형식 안에 현실에는 존재하지 않는 순수 관념을 담아냈다고? 그것은 네가 표현해내고자 한 순간부터 오염된 거야 이 만화는 아무것도 담지 못하는 빈 상자일 뿐이야 그럼 이건 어때 펜과 종이 나는 현실에서 무언가를 표현하려는 아무 행동도 하지 않았다. 그것은 현실에 존재하지 않음으로써 존재하게 되는 관념의 순수 이데아적 세계를 상징하는 것이다. 멍청아. '현실에 존재하는 너'의 머릿속에 있는 것이 어떻게 현실을 벗어나지? 야이 개새끼야 니가 아무리 발버둥쳐봐도 너는 그 유치한 인형놀이에서 절대 못 벗어나 니가 아무리 멀리 달려나가도 결국 현실의 조잡한 모방일 뿐이야 씨발 맞짱까자",
    "transcript": {"ko":"만화라는 지극히 현실적인 형식 안에 현실에는 존재하지 않는 순수 관념을 담아냈다고? 그것은 네가 표현해내고자 한 순간부터 오염된 거야 이 만화는 아무것도 담지 못하는 빈 상자일 뿐이야 그럼 이건 어때 펜과 종이 나는 현실에서 무언가를 표현하려는 아무 행동도 하지 않았다. 그것은 현실에 존재하지 않음으로써 존재하게 되는 관념의 순수 이데아적 세계를 상징하는 것이다. 멍청아. '현실에 존재하는 너'의 머릿속에 있는 것이 어떻게 현실을 벗어나지? 야이 개새끼야 니가 아무리 발버둥쳐봐도 너는 그 유치한 인형놀이에서 절대 못 벗어나 니가 아무리 멀리 달려나가도 결국 현실의 조잡한 모방일 뿐이야 씨발 맞짱까자","en":"You put a pure idea that doesn’t exist in reality into something as real as the comic form? You contaminated it the moment you tried to express it. This comic’s just an empty box that can’t hold a thing. How about this, then? Pen and paper I have taken no action in reality to express anything at all. This symbolizes the pure Platonic realm of ideas that comes into existence by virtue of not existing in reality. Idiot. YOU exist in reality. How can something inside your head escape reality? You son of a bitch. Struggle all you want, you’ll never get past that childish game of playing with dolls. No matter how far you run, it’s still just a crude imitation of reality. Fuck it. Fight me.","ja":"現実には存在しない純粋な観念を、マンガっていう極めて現実的な形式に収めたって？ 表現しようとした瞬間にもう汚染されてるんだよ。 このマンガは何も入らない空き箱にすぎない。 じゃあ、これはどうだ。 ペンと紙 俺は現実で何かを表現しようという行為を一切していない。これは現実に存在しないことによって存在することになる、観念の純粋なイデア的世界を象徴しているのだ。 バカか。「現実に存在するお前」の頭の中にあるものが、どうやって現実を抜け出すんだ？ てめえ、このクソ野郎。 いくらあがいたって、お前はあの幼稚なお人形遊びから絶対抜け出せないよ。 どんなに遠くまで走っていっても、結局は現実の粗雑な模倣にすぎない。 クソ、タイマン張れ。","zh-Hans":"你把现实中不存在的纯粹观念，装进漫画这种再现实不过的形式里了？ 你想把它表达出来的那一刻，它就已经被污染了。 这漫画不过是个什么也装不下的空盒子。 那这个怎么样？ 笔和纸 我在现实中没做任何试图表达什么的举动。这象征着观念的纯粹理念世界，一个正因为不存在于现实中才得以存在的世界。 蠢货。「存在于现实中的你」脑子里的东西，怎么可能脱离现实？ 你个狗娘养的。 你再怎么挣扎，也永远摆脱不了那种幼稚的玩娃娃游戏。 不管你跑多远，到头来也不过是对现实的粗劣模仿。 操，来单挑。","zh-Hant":"你把現實中不存在的純粹觀念，裝進漫畫這種再現實不過的形式裡了？ 你想把它表達出來的那一刻，它就已經被汙染了。 這漫畫不過是個什麼也裝不下的空盒子。 那這個怎麼樣？ 筆和紙 我在現實中沒做任何試圖表達什麼的舉動。這象徵著觀念的純粹理念世界，一個正因為不存在於現實中才得以存在的世界。 白痴。「存在於現實中的你」腦子裡的東西，怎麼可能脫離現實？ 你這狗娘養的。 你再怎麼掙扎，也永遠擺脫不了那種幼稚的玩偶遊戲。 不管你跑多遠，到頭來也不過是對現實的粗劣模仿。 幹，來單挑。"},
    "mask": "masks/0722.png",
    "lines": [
      {"x":19,"y":85,"width":419,"size":26,"en":"You put a pure idea that doesn’t exist\nin reality into something as real as\nthe comic form?","ja":"現実には存在しない純粋な観念を、\nマンガっていう極めて現実的な形式に\n収めたって？","zh-Hans":"你把现实中不存在的纯粹观念，\n装进漫画这种再现实不过的\n形式里了？","zh-Hant":"你把現實中不存在的純粹觀念，\n裝進漫畫這種再現實不過的\n形式裡了？"},
      {"x":103,"y":212,"width":331,"size":25,"en":"You contaminated it the moment\nyou tried to express it.","ja":"表現しようとした瞬間に\nもう汚染されてるんだよ。","zh-Hans":"你想把它表达出来的那一刻，\n它就已经被污染了。","zh-Hant":"你想把它表達出來的那一刻，\n它就已經被汙染了。"},
      {"x":151,"y":315,"width":286,"size":24,"en":"This comic’s just an empty box\nthat can’t hold a thing.","ja":"このマンガは何も入らない\n空き箱にすぎない。","zh-Hans":"这漫画不过是个什么也\n装不下的空盒子。","zh-Hant":"這漫畫不過是個什麼也\n裝不下的空盒子。"},
      {"x":436,"y":404,"width":344,"size":27,"align":"end","en":"How about this, then?","ja":"じゃあ、これはどうだ。","zh-Hans":"那这个怎么样？","zh-Hant":"那這個怎麼樣？"},
      {"x":711,"y":665,"width":278,"size":25,"align":"middle","en":"Pen and paper","ja":"ペンと紙","zh-Hans":"笔和纸","zh-Hant":"筆和紙"},
      {"x":21,"y":715,"width":415,"size":25,"en":"I have taken no action in reality to express\nanything at all.\nThis symbolizes the pure Platonic realm of\nideas that comes into existence by virtue\nof not existing in reality.","ja":"俺は現実で何かを表現しようという行為を\n一切していない。\nこれは現実に存在しないことによって\n存在することになる、観念の純粋な\nイデア的世界を象徴しているのだ。","zh-Hans":"我在现实中没做任何试图表达什么的举动。\n这象征着观念的纯粹理念世界，\n一个正因为不存在于现实中\n才得以存在的世界。","zh-Hant":"我在現實中沒做任何試圖表達什麼的舉動。\n這象徵著觀念的純粹理念世界，\n一個正因為不存在於現實中\n才得以存在的世界。"},
      {"x":461,"y":713,"width":415,"size":24,"en":"Idiot. YOU exist in reality. How can something\ninside your head escape reality?","ja":"バカか。「現実に存在するお前」の頭の中に\nあるものが、どうやって現実を抜け出すんだ？","zh-Hans":"蠢货。「存在于现实中的你」脑子里的东西，\n怎么可能脱离现实？","zh-Hant":"白痴。「存在於現實中的你」腦子裡的東西，\n怎麼可能脫離現實？"},
      {"x":436,"y":1029,"width":382,"size":28,"align":"end","en":"You son of a bitch.","ja":"てめえ、このクソ野郎。","zh-Hans":"你个狗娘养的。","zh-Hant":"你這狗娘養的。"},
      {"x":460,"y":1027,"width":417,"size":27,"en":"Struggle all you want, you’ll never get past\nthat childish game of playing with dolls.","ja":"いくらあがいたって、お前はあの幼稚な\nお人形遊びから絶対抜け出せないよ。","zh-Hans":"你再怎么挣扎，也永远摆脱不了\n那种幼稚的玩娃娃游戏。","zh-Hant":"你再怎麼掙扎，也永遠擺脫不了\n那種幼稚的玩偶遊戲。"},
      {"x":20,"y":1335,"width":414,"size":26,"en":"No matter how far you run, it’s still just\na crude imitation of reality.","ja":"どんなに遠くまで走っていっても、\n結局は現実の粗雑な模倣にすぎない。","zh-Hans":"不管你跑多远，到头来也不过是\n对现实的粗劣模仿。","zh-Hant":"不管你跑多遠，到頭來也不過是\n對現實的粗劣模仿。"},
      {"x":877,"y":1337,"width":315,"size":28,"align":"end","en":"Fuck it. Fight me.","ja":"クソ、タイマン張れ。","zh-Hans":"操，来单挑。","zh-Hant":"幹，來單挑。"}
    ]
  }
};
