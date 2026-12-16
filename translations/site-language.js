// Korean labels also serve as the fallback copy.
const ArchiveLanguage = (() => {
  const codes = ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant'];
  const preference = 'hg_translation_language';
  const messages = {
    '혐규만화': ['Hyeomgyu Comics','ヒョムギュ漫画','Hyeomgyu 漫画','Hyeomgyu 漫畫'],
    '언어': ['Language','言語','语言','語言'],
    '혐규만화 처음으로': ['Hyeomgyu Comics home','ヒョムギュ漫画のトップ','漫画首页','漫畫首頁'],
    '혐규 홈페이지': ['Hyeomgyu’s homepage','ヒョムギュのホームページ','Hyeomgyu 主页','Hyeomgyu 首頁'],
    '검색': ['Search','検索','搜索','搜尋'],
    '열람': ['Browse','一覧','浏览','瀏覽'],
    '영상': ['Videos','動画','视频','影片'],
    '목록': ['List','一覧','列表','清單'],
    '이전': ['Prev','前へ','上一篇','上一篇'],
    '다음': ['Next','次へ','下一篇','下一篇'],
    '다른 거': ['Shuffle','別の漫画','换一篇','換一篇'],
    '비슷한 거': ['Similar','似た漫画','相似','相似'],
    '북마크': ['Bookmark','しおり','收藏','收藏'],
    '저장': ['Save','保存','保存','儲存'],
    '대사나 낱말': ['Dialogue or keyword','セリフ・キーワード（日本語は1文字から）','台词或关键词（汉字可搜单字）','台詞或關鍵字（漢字可搜單字）'],
    '더 보기': ['Show more','もっと見る','查看更多','顯示更多'],
    '후원하기': ['Support the artist','作者を応援する','支持作者','支持作者'],
    '후원하기.': ['Support the artist?','作者を応援する？','支持作者吗？','支持作者嗎？'],
    '하기.': ['Yes.','する。','支持。','支持。'],
    '안 하기.': ['No.','しない。','不了。','不用。'],
    '후원 방법 선택': ['Choose how to support','応援方法を選ぶ','选择赞助方式','選擇贊助方式'],
    '위챗페이 · 알리페이': ['WeChat Pay · Alipay','WeChat Pay・Alipay','微信支付 · 支付宝','微信支付 · 支付寶'],
    '카카오페이': ['Kakao Pay','Kakao Pay','Kakao Pay','Kakao Pay'],
    '닫기': ['Close','閉じる','关闭','關閉'],
    '한국어 원본': ['Korean original','韓国語原版','韩语原版','韓文原版'],
    '번역을 불러오지 못했어요': ['Couldn’t load the translation.','翻訳を読み込めませんでした。','翻译加载失败。','翻譯載入失敗。'],
    '저장하지 못했어요': ['Couldn’t save the image.','画像を保存できませんでした。','图片保存失败。','圖片儲存失敗。'],
    '유튜브에서 보기 ↗': ['Watch on YouTube ↗','YouTubeで見る ↗','在 YouTube 上观看 ↗','在 YouTube 上觀看 ↗'],
    '이미지를 못 불러왔어요': ['Couldn’t load the image.','画像を読み込めませんでした。','图片加载失败。','圖片載入失敗。'],
    '{n}편 다 봤어요. 처음부터 다시 나와요': ['You’ve seen all {n}. Starting over.','全{n}話を読みました。最初から表示します。','{n} 篇都看过了，从头开始。','{n} 篇都看過了，從頭開始。'],
    '{n}편': ['{n} comics','{n}話','{n} 篇','{n} 篇'],
    '{n}개': ['{n} videos','{n}本','{n} 个视频','{n} 部影片'],
    '번역된 것만': ['Translated only','翻訳済みのみ','只看已翻译','只看已翻譯'],
    '번역된 만화가 없어요': ['No translations yet.','翻訳済みの漫画はまだありません。','暂无已翻译的漫画。','暫無已翻譯的漫畫。'],
    '안 본 것만': ['Unread only','未読のみ','只看未读','只看未讀'],
    '북마크만': ['Bookmarks only','ブックマークのみ','只看收藏','只看收藏'],
    '유튜브 채널 ↗': ['YouTube channel ↗','YouTubeチャンネル ↗','YouTube 频道 ↗','YouTube 頻道 ↗'],
    '북마크 링크 복사': ['Copy bookmark link','ブックマークのリンクをコピー','复制收藏链接','複製收藏連結'],
    '북마크 링크를 복사했어요': ['Bookmark link copied.','リンクをコピーしました。','已复制收藏链接。','已複製收藏連結。'],
    '내 북마크에 담기': ['Add to my bookmarks','自分のブックマークに追加','加入我的收藏','加入我的收藏'],
    '북마크에 담았어요': ['Added to bookmarks.','ブックマークに追加しました。','已加入收藏。','已加入收藏。'],
    '두 글자 이상 넣어 주세요': ['Enter at least two characters.','日本語は1文字から、その他は2文字以上入力してください。','请输入一个汉字或至少两个其他字符。','請輸入一個漢字或至少兩個其他字元。'],
    '“{q}”가 들어간 만화가 없어요': ['No comics found for “{q}”.','「{q}」を含む漫画はありません。','没有找到含“{q}”的漫画。','找不到含「{q}」的漫畫。'],
    '대사나 낱말을 넣으면 바로 나와요': ['Type a line or keyword to search.','漢字・ひらがな・カタカナは1文字から検索できます。','输入台词或关键词，单个汉字也能搜。','輸入台詞或關鍵字，單個漢字也能搜尋。'],
    '북마크한 만화가 없어요. 만화 아래 ☆를 누르면 여기 모여요': ['No bookmarks yet. Tap ☆ below a comic to add it here.','まだブックマークがありません。漫画の下の☆で追加できます。','还没有收藏。点击漫画下方的 ☆ 即可添加。','還沒有收藏。點漫畫下方的 ☆ 就能加入。'],
    '안 본 만화가 없어요. 다 봤어요': ['You’ve read them all.','すべて読みました。','你已经全部看完了。','你已經全部看完了。'],
    '없어요': ['Nothing here.','何もありません。','这里还没有内容。','這裡還沒有內容。'],
    '{name} 영상 보기': ['Watch {name}','「{name}」を見る','观看《{name}》','觀看《{name}》'],
    '만화 열기': ['Open comic','漫画を開く','打开漫画','開啟漫畫'],
    '마지막이에요': ['That’s the last one.','これが最後です。','已经是最后一篇。','已經是最後一篇。'],
    '첫 번째예요': ['That’s the first one.','これが最初です。','已经是第一篇。','已經是第一篇。'],
    '복사해 두세요': ['Copy this link','このリンクをコピーしてください','请复制此链接','請複製這個連結'],
    '비슷한 만화': ['Similar comics','似ている漫画','相似漫画','相似漫畫'],
    '받은 북마크': ['Shared bookmarks','共有されたブックマーク','分享的收藏','分享的收藏'],
    '북마크 목록': ['Bookmarks','しおり','我的收藏','我的收藏'],
    '북마크에서 뺐어요': ['Bookmark removed.','ブックマークを外しました。','已取消收藏。','已取消收藏。'],
    '북마크했어요': ['Bookmarked.','ブックマークしました。','已收藏。','已收藏。'],
    '그 번호는 없어요': ['Comic number not found.','その番号の漫画はありません。','没有这个编号的漫画。','沒有這個編號的漫畫。'],
    '비슷한 걸 못 찾아서 아무거나': ['Other comics','ほかの漫画','其他漫画','其他漫畫'],
    '목록(list.csv)을 못 읽었어요. 잠시 뒤 새로고침 해 보세요.': ['Couldn’t load the archive. Try refreshing.','一覧を読み込めませんでした。再読み込みしてください。','目录加载失败，请刷新重试。','目錄載入失敗，請重新整理。'],
    '애착이론': ['Attachment Theory','愛着理論','依恋理论','依附理論'],
    '아무도 뺏지 않는': ['Something No One Takes Away','誰も奪わない','谁也不会夺走的','誰也不會奪走的'],
    '자존감이 너무 낮아서': ['Because My Self-Esteem Is So Low','自己肯定感が低すぎて','因为我太看不起自己','因為我太看不起自己'],
    '세상에서 가장 쉬운 치유': ['The Easiest Cure in the World','世界一簡単な癒やし','世上最简单的疗愈','世上最簡單的療癒'],
    '자세히 보아야 예쁘다': ['Beautiful When You Look Closely','よく見るときれい','仔细看才美','仔細看才美'],
    '웃어서 행복한 것이다': ['Smiling Makes You Happy','笑うから幸せなんだ','笑了才会幸福','笑了才會幸福'],
    '사랑 받을 가치': ['Worthy of Love','愛される価値','值得被爱','值得被愛'],
    '인생꿀팁': ['Life Hacks','人生のコツ','生活小妙招','生活小撇步'],
    '아이들에게 인권을 설명하는 동화책': ['A Storybook Explaining Human Rights to Children','子どもに人権を説明する絵本','给孩子讲人权的童话书','給孩子講人權的童話書'],
    'AI로 만듦': ['Made with AI','AIで作った','用 AI 制作','用 AI 製作'],
    '파렛트 자키': ['Pallet Jack','ハンドパレットトラック','托盘搬运车','拖板車']
  };
  function initial() {
    const explicit = new URLSearchParams(location.search).get('lang');
    if (codes.includes(explicit)) return explicit;
    try {
      const saved = localStorage.getItem(preference);
      if (codes.includes(saved)) return saved;
    } catch {}
    for (const locale of navigator.languages || [navigator.language]) {
      const tag = String(locale).toLowerCase();
      if (/^zh(?:-|$)/.test(tag)) {
        if (tag.includes('-hans')) return 'zh-Hans';
        return /-(hant|tw|hk|mo)\b/.test(tag) ? 'zh-Hant' : 'zh-Hans';
      }
      const base = tag.split('-')[0];
      if (codes.includes(base)) return base;
    }
    return 'ko';
  }
  let current = initial();
  function select(code) {
    if (!codes.includes(code)) return;
    current = code;
    try { localStorage.setItem(preference, code); } catch {}
  }
  function text(key, values = {}) {
    const translations = messages[key === 'ai로 만듦' ? 'AI로 만듦' : key];
    let phrase = translations?.[codes.indexOf(current)-1] || key;
    if (current === 'en' && values.n === 1) {
      if (key === '{n}편') phrase = '1 comic';
      if (key === '{n}개') phrase = '1 video';
    }
    return phrase.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
  }
  return {get current() { return current; }, select, text};
})();
