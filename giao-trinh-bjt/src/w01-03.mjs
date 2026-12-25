// Quiz rows: [prompt, [correct, wrong, wrong, wrong], why]. The correct choice is always written first; build.mjs shuffles.
// Table rows: [Japanese, Vietnamese, reading?]
export default [
  // ---------------- Tuần 1 ----------------
  {
    w: 1, d: 1, title: 'Hành động này của ai?', goal: 'Chọn đúng tôn kính ngữ hay khiêm nhường ngữ bằng một câu hỏi.',
    t: [
      'Gần như mọi câu kính ngữ trong BJT giải được bằng một câu hỏi: ai làm hành động này? Khách hoặc cấp trên làm thì dùng tôn kính ngữ (尊敬語). Mình hoặc phía mình làm thì dùng khiêm nhường ngữ (謙譲語).',
      'Khi làm bài: nhìn động từ ở chỗ trống, tự ghi 相 (họ) hay 自 (mình), loại ngay các lựa chọn sai phía, rồi mới đọc nghĩa.',
    ],
    r: [
      ['ご覧になる ↔ 拝見する', 'xem: họ ↔ mình', 'ごらん ↔ はいけん'],
      ['おっしゃる ↔ 申し上げる', 'nói: họ ↔ mình', '↔ もうしあげる'],
      ['お越しになる ↔ 伺う・参る', 'đến: họ ↔ mình', 'おこし ↔ うかがう・まいる'],
      ['召し上がる ↔ いただく', 'ăn, uống: họ ↔ mình', 'めしあがる'],
      ['ご存じです ↔ 存じております', 'biết: họ ↔ mình', 'ごぞんじ ↔ ぞんじて'],
      ['お持ちになる ↔ お持ちする', 'mang, cầm. Khuôn chung: お〜になる (họ) ↔ お〜する (mình)', 'おもち'],
    ],
    x: '伺う hạ mình trước người hoặc nơi mình đến; 参る chỉ lịch sự với người nghe. 「駅へ伺います」 sai vì nhà ga không phải đối tượng cần kính trọng, phải là 「駅へ参ります」.',
    q: [
      ['部長、先ほどお送りした資料はもう＿＿＿か。', ['ご覧になりました', '拝見しました', 'お見せしました', '拝見なさいました'], 'Người xem là trưởng bộ phận nên dùng tôn kính ngữ ご覧になる. 拝見する là mình xem; thêm なさる vào vẫn sai.'],
      ['お客様、お荷物は私が＿＿＿。', ['お持ちします', 'お持ちになります', '持たれます', 'お持ちください'], 'Người mang là 私 nên dùng お〜する. お持ちになる và 持たれる là khách mang.'],
      ['明日は九時に成田空港へ＿＿＿。', ['参ります', '伺います', 'いらっしゃいます', 'お越しになります'], 'Sân bay không phải đối tượng để hạ mình nên không dùng 伺う. Hai lựa chọn còn lại là hành động của người khác.'],
    ],
    e: [['App', 'BJT › Theo dạng: bấm "Xem cách làm" ở cả 9 dạng, đọc lướt một lượt.', 10]],
  },
  {
    w: 1, d: 2, title: 'Trong công ty, ngoài công ty', goal: 'Nói về sếp mình trước mặt khách mà không sai kính ngữ.',
    t: [
      'Trước người ngoài công ty, mọi người trong công ty mình, kể cả giám đốc, đều là "phía mình": bỏ さん, không gắn chức danh sau tên, dùng khiêm nhường ngữ.',
      'Đổi người nghe thì đổi cách nói. Cùng một việc của trưởng phòng Tanaka: nói với khách thì hạ xuống, nói với đồng nghiệp trong công ty thì giữ lịch sự.',
    ],
    r: [
      ['課長の田中はただいま外出しております。', 'Nói với khách: trưởng phòng Tanaka bên em đang ra ngoài.', 'がいしゅつ'],
      ['田中課長は今、外出されています。', 'Nói trong công ty: trưởng phòng Tanaka đang ra ngoài.'],
      ['田中に申し伝えます。', 'Nói với khách: tôi sẽ nhắn lại Tanaka.', 'もうしつたえます'],
      ['田中課長にお伝えします。', 'Nói trong công ty: tôi sẽ nhắn trưởng phòng Tanaka.'],
      ['弊社の山本がご説明に伺います。', 'Nói với khách: Yamamoto bên tôi sẽ đến giải thích.', 'へいしゃ・うかがいます'],
    ],
    x: 'Người nhà của sếp là ngoại lệ. Vợ trưởng phòng gọi đến thì với chị ấy, trưởng phòng là người cần kính trọng: 「田中課長はただいま席を外していらっしゃいます」.',
    q: [
      ['取引先から電話です。「鈴木部長はいらっしゃいますか。」鈴木部長は会議中です。何と言いますか。', ['申し訳ございません。鈴木はただいま会議中でございます。', '申し訳ございません。鈴木部長は会議中でいらっしゃいます。', '申し訳ございません。鈴木さんは会議に出ておられます。', '申し訳ございません。部長の鈴木様は会議中でございます。'], 'Với đối tác, người của mình chỉ gọi họ trần và không dùng tôn kính ngữ.'],
      ['取引先に、同僚の佐藤への伝言を頼まれました。何と言いますか。', ['かしこまりました。佐藤に申し伝えます。', 'かしこまりました。佐藤さんに申し上げます。', 'かしこまりました。佐藤にお伝えになります。', 'かしこまりました。佐藤に伝えてください。'], '申し伝える là chuyển lời cho người phía mình. 申し上げる hạ mình trước Sato, tức là nâng Sato lên trước mặt khách.'],
      ['田中課長の奥様から電話がありました。課長は席にいません。何と言いますか。', ['田中課長はただいま席を外していらっしゃいます。', '田中はただいま席を外しております。', '課長の田中は席におりません。', '田中はただいま出ております。'], 'Người nghe là người nhà của trưởng phòng nên phải kính trọng trưởng phòng. Ba câu kia là cách nói với khách ngoài.'],
    ],
    e: [],
  },
  {
    w: 1, d: 3, title: 'Nghe câu hỏi trước, nghe hội thoại sau', goal: 'Bắt đúng việc phải làm trước tiên trong bài nghe dài.',
    t: [
      'Câu 総合聴解 cho nghe câu hỏi trước khi phát hội thoại. Ghi ngay ba thứ: hỏi về ai (男 hay 女), hỏi điều gì (làm gì, coi trọng gì, chốt thế nào), và từ chỉ thứ tự (まず, このあと).',
      'Câu "việc làm trước tiên" gặp nhiều nhất. Đáp án thường nằm ở nửa sau, ngay sau một tín hiệu chặn lại.',
    ],
    r: [
      ['その前に', 'trước việc đó đã: việc nói SAU cụm này mới là việc làm TRƯỚC', 'そのまえに'],
      ['それより', 'việc vừa nhắc bị gạt đi, làm việc sau đây'],
      ['〜てからでないと', 'phải xong ~ đã thì mới được'],
      ['とりあえず', 'tạm thời cứ làm việc này trước'],
      ['それは後でいいから', 'việc đó để sau cũng được', 'あとで'],
      ['先に〜だけ', 'làm trước riêng phần ~', 'さきに'],
    ],
    x: 'Người ta hay nói việc to trước (làm báo giá) rồi mới chèn việc nhỏ phải làm ngay (hỏi kho). Lựa chọn "làm báo giá" gần như luôn có mặt để bẫy.',
    q: [
      ['女「見積書を作って。あ、その前に、在庫があるか倉庫に確認してくれる？」男の人は、まず何をしますか。', ['倉庫に在庫を確認する', '見積書を作る', '倉庫へ見積書を送る', '在庫を注文する'], 'その前に đảo thứ tự: hỏi kho trước, làm báo giá sau.'],
      ['女「会場の予約は私がやるから、君は案内状の文面を考えておいて。宛名の印刷は来週でいいよ。」男の人は、これから何をしますか。', ['案内状の文面を考える', '会場を予約する', '宛名を印刷する', '案内状を発送する'], 'Đặt hội trường là việc của người nữ, in địa chỉ thì để tuần sau.'],
      ['男「部長の承認をもらってからでないと発注できないよね。今日は戻らないそうだから、先に仕様だけ確認しておこうか。」二人は、これから何をしますか。', ['仕様を確認する', '部長の承認をもらう', '部品を発注する', '部長に電話する'], 'Trưởng bộ phận không về nên chưa xin duyệt được; việc làm được ngay là xem lại thông số.'],
    ],
    e: [],
  },
  {
    w: 1, d: 4, title: 'Nhận ra loại giấy tờ trong ba giây', goal: 'Nhìn tài liệu là biết ai gửi cho ai, để làm gì.',
    t: [
      'Phần nghe đọc cho vài giây nhìn tài liệu trước khi băng chạy. Việc đầu tiên: đây là giấy gì, ai gửi cho ai. Biết loại giấy là đoán được câu hỏi.',
      'Một giao dịch sinh ra giấy tờ theo thứ tự cố định dưới đây. Nghe tới một tờ là đoán được bước trước và bước sau.',
    ],
    r: [
      ['見積書', 'báo giá: bên bán gửi bên mua', 'みつもりしょ'],
      ['注文書・発注書', 'đơn đặt hàng: bên mua gửi bên bán', 'ちゅうもんしょ・はっちゅうしょ'],
      ['注文請書', 'giấy nhận đơn: bên bán gửi bên mua', 'ちゅうもんうけしょ'],
      ['納品書', 'phiếu giao hàng, đi kèm hàng', 'のうひんしょ'],
      ['受領書・検収書', 'bên mua xác nhận đã nhận, đã nghiệm thu', 'じゅりょうしょ・けんしゅうしょ'],
      ['請求書', 'giấy đòi tiền: bên bán gửi bên mua', 'せいきゅうしょ'],
      ['領収書', 'biên lai: đã nhận tiền', 'りょうしゅうしょ'],
    ],
    x: '請求書 và 領収書 ngược nhau: một cái là chưa trả tiền, một cái là đã trả. Có dòng お支払期限 (hạn trả) là 請求書.',
    q: [
      ['「お支払期限：2027年2月28日」「下記のとおりご請求申し上げます」と書いてあります。何の書類ですか。', ['請求書', '領収書', '納品書', '見積書'], 'Có hạn thanh toán và chữ ご請求: giấy đòi tiền, tiền chưa trả.'],
      ['注文を受けた会社が「確かにご注文を承りました」と返す書類は何ですか。', ['注文請書', '注文書', '受領書', '請求書'], '請ける là nhận làm. 注文書 là của bên đặt hàng; 受領書 là xác nhận đã nhận hàng.'],
      ['「有効期限：発行日より30日」「数量により単価が変わります」と書いてあります。何の書類ですか。', ['見積書', '納品書', '領収書', '検収書'], 'Giá còn thay đổi theo số lượng và có hạn hiệu lực: báo giá, chưa đặt hàng.'],
    ],
    e: [],
  },
  {
    w: 1, d: 5, title: 'Từ chỉ vị trí và chỉ đường', goal: 'Nghe chỉ dẫn là đặt được tay lên đúng chỗ trên sơ đồ.',
    t: [
      'Câu 総合聴読解 đánh số 1–4 ngay trên sơ đồ, lịch, danh mục. Mất điểm phần lớn vì không kịp dịch từ chỉ vị trí. Nhóm từ dưới đây phải hiểu ngay, không dịch trong đầu.',
    ],
    r: [
      ['突き当たりを右に曲がる', 'đi hết đường thì rẽ phải', 'つきあたり・まがる'],
      ['二つ目の角の手前', 'ngay trước góc thứ hai, chưa tới góc', 'かど・てまえ'],
      ['道なりに進む', 'đi men theo đường, không rẽ', 'みちなり・すすむ'],
      ['斜め向かい・はす向かい', 'chéo đối diện, bên kia đường', 'ななめむかい・はすむかい'],
      ['大通りに面している', 'quay mặt ra đường lớn', 'おおどおり・めんしている'],
      ['入ってすぐ ↔ 一番奥', 'ngay lối vào ↔ trong cùng', 'いちばんおく'],
      ['AとBに挟まれた', 'kẹp giữa A và B', 'はさまれた'],
    ],
    x: '「信号の手前」 là chưa đi qua đèn, 「信号の先」 là đã đi qua đèn. Nhầm hai chữ này là sai cả đường đi.',
    q: [
      ['「銀行のはす向かいです。」どこにありますか。', ['通りの反対側で、銀行の斜め前', '通りの反対側で、銀行の真正面', '銀行と同じ側で、すぐ隣', '銀行の建物の裏側'], 'はす向かい = 斜め向かい: bên kia đường nhưng lệch sang một bên.'],
      ['「二つ目の信号の手前を左に入ってください。」どこで曲がりますか。', ['二つ目の信号に着く前', '二つ目の信号を過ぎた後', '一つ目の信号の手前', '三つ目の信号の手前'], '手前 tính từ phía người đi tới: rẽ trước khi chạm đèn thứ hai.'],
      ['「エレベーターを降りて、廊下の突き当たりです。」どこですか。', ['廊下の一番奥', '廊下の途中', 'エレベーターのすぐ隣', 'エレベーターの向かい'], '突き当たり là chỗ đi tới cuối không đi tiếp được nữa.'],
    ],
    e: [],
  },
  // ---------------- Tuần 2 ----------------
  {
    w: 2, d: 1, title: 'Cụm cố định khi nghe điện thoại', goal: 'Học cả cụm danh từ, trợ từ, động từ; phân biệt かねる và かねない.',
    t: [
      'Câu 語彙・文法 hay hỏi cụm cố định: một danh từ chỉ đi với đúng một động từ và một trợ từ. Học cả cụm, đừng học từ lẻ.',
      'Hai đuôi dễ lẫn: 〜かねる là không thể (từ chối lịch sự), 〜かねない là có nguy cơ xảy ra điều xấu.',
    ],
    r: [
      ['電話に出る ／ 電話を取り次ぐ', 'nghe máy ／ chuyển máy', 'とりつぐ'],
      ['席を外しております', 'đang không có ở bàn', 'せきをはずして'],
      ['ご伝言を承ります', 'tôi xin nhận lời nhắn', 'でんごん・うけたまわります'],
      ['折り返しお電話を差し上げます', 'tôi sẽ gọi lại ạ', 'おりかえし・さしあげます'],
      ['お電話が遠いようなのですが', 'máy hơi khó nghe ạ (không nói "tiếng nhỏ")', 'とおい'],
      ['私ではわかりかねます', 'tôi không nắm được việc này'],
      ['誤解を招きかねない', 'có thể gây hiểu lầm', 'ごかいをまねき'],
    ],
    x: 'わかりかねます nghĩa là KHÔNG biết, dù trong câu không có ない. Ngược lại 〜かねない có ない nhưng nghĩa là CÓ THỂ xảy ra.',
    q: [
      ['その件につきましては、私では＿＿＿ので、担当の者に代わります。', ['わかりかねます', 'わかりかねません', 'わかりえます', 'わかりきっています'], 'Chuyển máy cho người phụ trách vì mình không nắm được: わかりかねます.'],
      ['確認を怠ると、大きな事故に＿＿＿。', ['つながりかねない', 'つながりかねる', 'つながりがたい', 'つながりようがない'], 'Bỏ bước kiểm tra thì có nguy cơ thành tai nạn: 〜かねない.'],
      ['恐れ入ります。お電話が少々＿＿＿ようなのですが。', ['遠い', '小さい', '低い', '弱い'], 'Câu cố định là お電話が遠い: đổ cho đường dây, không chê khách nói nhỏ.'],
    ],
    e: [],
  },
  {
    w: 2, d: 2, title: 'Câu đệm: chọn theo việc sắp nói', goal: 'Dùng đúng câu đệm cho nhờ, hỏi, từ chối, báo tin không vui.',
    t: [
      'Câu đệm (クッション言葉) không chỉ để lịch sự. Nó báo trước câu sau là nhờ, hỏi, từ chối hay tin không vui. Bẫy của đề là câu đệm rất lịch sự nhưng sai việc.',
    ],
    r: [
      ['恐れ入りますが', 'trước khi nhờ một việc nhỏ', 'おそれいりますが'],
      ['お手数をおかけしますが', 'trước khi nhờ việc khiến họ tốn công', 'おてすう'],
      ['差し支えなければ', 'trước khi hỏi chuyện riêng, việc họ có quyền không trả lời', 'さしつかえなければ'],
      ['あいにくですが', 'trước tin không như ý: đi vắng, hết hàng, kín lịch'],
      ['申し訳ございませんが', 'trước khi từ chối, hoặc khi mình có lỗi', 'もうしわけ'],
      ['せっかくですが', 'trước khi từ chối lời mời, lời đề nghị tốt của họ'],
      ['失礼ですが', 'trước khi hỏi tên, công ty của người gọi', 'しつれい'],
    ],
    x: 'あいにく không dùng khi lỗi do mình. Giao nhầm hàng mà mở đầu bằng あいにく nghe như đổ cho vận xui, phải là 申し訳ございません.',
    q: [
      ['（お客様から佐藤さんに電話。佐藤さんは今日休みです）＿＿＿、佐藤は本日休みを取っております。', ['あいにくですが', '差し支えなければ', 'せっかくですが', 'お手数ですが'], 'Báo tin người cần gặp vắng mặt: あいにく. せっかく dùng khi từ chối ý tốt của họ.'],
      ['（お客様に、注文を取り消す理由をたずねます）＿＿＿、理由をお聞かせいただけますでしょうか。', ['差し支えなければ', 'あいにくですが', 'せっかくですが', 'お言葉ですが'], 'Lý do là chuyện khách có quyền không nói: 差し支えなければ. お言葉ですが mở đầu lời cãi lại.'],
      ['（取引先から食事に誘われましたが、行けません）＿＿＿、その日は先約がございまして。', ['せっかくですが', '失礼ですが', '差し支えなければ', 'お手数ですが'], 'Từ chối lời mời tốt của họ: せっかくですが.'],
    ],
    e: [['App', 'Công sở › Điện thoại: che câu tiếng Nhật, tự nói rồi mở ra so.', 10]],
  },
  {
    w: 2, d: 3, title: 'Bắt chỗ người nói đổi ý', goal: 'Nghe từ chuyển hướng là gạch điều vừa ghi.',
    t: [
      'Hội thoại dài luôn có ít nhất một lần đổi hướng. Nghe thấy từ chuyển hướng thì gạch điều vừa ghi, lấy điều nói sau.',
    ],
    r: [
      ['それが…', 'mở đầu tin trái với mong đợi'],
      ['いや、待って', 'khoan đã: ý trước bị rút lại', 'まって'],
      ['やっぱり', 'rốt cuộc vẫn chọn ~: quay về ý cũ'],
      ['というより', 'đúng hơn là ~: sửa cách hiểu'],
      ['かえって', 'ngược lại còn ~: tưởng tốt hoá xấu'],
      ['〜と思ったんですが', 'đã nghĩ vậy nhưng…: ý đó đã bỏ', 'おもった'],
    ],
    x: 'やっぱり quay về ý nói TRƯỚC, không phải ý mới nhất. Gạch nhẹ thôi, đừng xoá phương án đầu tiên khỏi ghi chú.',
    q: [
      ['「A社のほうが安いんですけど、納期を考えると…。うん、やっぱり最初に話したB社にしましょう。」どこに決めましたか。', ['B社', 'A社', 'A社とB社の両方', 'まだ決まっていない'], 'やっぱり quay về phương án nói đầu tiên là B社.'],
      ['「電車のほうが早いと思ったんですが、乗り換えが多くて、かえって時間がかかりました。」どうでしたか。', ['電車は思ったより時間がかかった', '電車は予想どおり早かった', '乗り換えは少なかった', '電車には乗らなかった'], 'かえって báo kết quả ngược với dự tính.'],
      ['「会議の準備、終わりました？」「それが…、プロジェクターが壊れていまして。」準備はどうなっていますか。', ['まだ終わっていない', 'すべて終わった', '会議が中止になった', 'プロジェクターが直った'], 'それが… mở đầu tin xấu: chưa xong vì máy chiếu hỏng.'],
    ],
    e: [],
  },
  {
    w: 2, d: 4, title: 'Tờ nhắn điện thoại, bảng lịch trắng', goal: 'Đọc được ký hiệu và chữ viết tắt trong văn phòng.',
    t: [
      'Tờ nhắn (伝言メモ) và bảng lịch của phòng (行動予定表) dùng chữ viết tắt. Biết ký hiệu là trả lời được trước khi nghe hết băng.',
    ],
    r: [
      ['NR（ノーリターン）・直帰', 'xong việc về thẳng nhà', 'ちょっき'],
      ['直行', 'đi thẳng tới nơi làm việc, không qua công ty', 'ちょっこう'],
      ['午前半休 ／ 午後半休', 'nghỉ nửa buổi sáng ／ nửa buổi chiều', 'はんきゅう'],
      ['折り返しTEL要', 'cần gọi lại', 'おりかえし・よう'],
      ['午後一', 'đầu giờ chiều, khoảng 1 giờ', 'ごごいち'],
      ['終日', 'cả ngày', 'しゅうじつ'],
      ['3時まで ／ 3時までに', 'kéo dài tới 3 giờ ／ hạn là 3 giờ'],
    ],
    x: '「3時まで外出」 là 3 giờ mới về, trước đó không gặp được. 「3時までに電話」 là gọi lúc nào cũng được, miễn trước 3 giờ.',
    q: [
      ['ホワイトボードに「佐藤　13:00〜　大和精機　NR」とあります。今は16時です。佐藤さんはどうしますか。', ['今日は会社に戻らない', 'もうすぐ会社に戻る', '16時から大和精機へ行く', '今日は一日休んでいる'], 'NR là không quay lại công ty.'],
      ['「明日は直行で、昼過ぎに出社します。」明日の朝、どうしますか。', ['会社に寄らずに訪問先へ行く', '会社に寄ってから訪問先へ行く', '会社で昼まで働く', '家で昼まで休む'], '直行 là đi thẳng từ nhà tới nơi hẹn.'],
      ['「15時までに折り返しTEL要」メモを受け取った人はどうしますか。', ['15時になる前に電話をかける', '15時まで電話を待つ', '15時ちょうどに電話を切る', '15時を過ぎてから電話をかける'], 'までに là hạn chót: gọi trước 15 giờ.'],
    ],
    e: [],
  },
  {
    w: 2, d: 5, title: 'Chỗ ngồi trên, chỗ ngồi dưới', goal: 'Đặt đúng khách và sếp vào sơ đồ phòng họp, xe, thang máy.',
    t: [
      'Sơ đồ phòng họp, xe, thang máy là đề quen của phần nghe đọc. Quy tắc gốc: xa cửa là chỗ trên (上座), gần cửa là chỗ dưới (下座).',
    ],
    r: [
      ['応接室', 'xa cửa nhất là chỗ của khách; ghế dài dành cho khách', 'おうせつしつ'],
      ['タクシー', 'sau ghế lái là chỗ trên cùng; cạnh tài xế là chỗ dưới cùng'],
      ['取引先の人が運転する車', 'ghế cạnh người lái (助手席) lại thành chỗ trên', 'じょしゅせき'],
      ['エレベーター', 'trước bảng nút là chỗ dưới; phía trong cùng là chỗ trên'],
      ['会議室', 'gần chủ toạ là chỗ trên, gần cửa là chỗ dưới', 'かいぎしつ'],
      ['新幹線の三人掛け', 'cửa sổ là chỗ trên, rồi tới lối đi, ghế giữa là chỗ dưới', 'さんにんがけ'],
    ],
    x: 'Đề hay cho thêm lý do để phá quy tắc: khách muốn nhìn rõ màn hình, khách đau chân cần gần cửa. Nghe hết lý do rồi mới chọn vị trí.',
    q: [
      ['タクシーに、部長と課長とあなたの三人で乗ります。部長の席はどこですか。', ['運転席の後ろ', '助手席', '助手席の後ろ', '後ろの席の真ん中'], 'Trên taxi, chỗ trên cùng là ngay sau ghế lái. Bạn ngồi ghế cạnh tài xế.'],
      ['応接室で、お客様にはどの席をすすめますか。', ['入口から一番遠い席', '入口に一番近い席', '電話に一番近い席', 'お茶を出しやすい席'], 'Xa cửa nhất là 上座, dành cho khách.'],
      ['「お客様は、スクリーンがよく見える席がいいとおっしゃっています。」席はどうしますか。', ['スクリーンが見やすい席にご案内する', '必ず入口から一番遠い席にご案内する', '入口に一番近い席にご案内する', 'スクリーンに背を向ける席にご案内する'], 'Mong muốn của khách đứng trên quy tắc chỗ ngồi.'],
    ],
    e: [['App', 'Công sở › Tình huống 12 "Nghe không rõ trong họp online": đóng vai một lượt.', 10]],
  },
  {
    w: 2, d: 6, title: 'Email nội bộ: tìm việc phải làm', goal: 'Đọc câu hỏi trước, tìm đúng một câu trả lời trong 90 giây.',
    t: [
      'Mỗi văn bản 総合読解 chỉ hỏi một câu. Đọc câu hỏi trước rồi đi tìm câu trả lời, không dịch cả bài. Mục tiêu: dưới 90 giây mỗi văn bản.',
      'Trong email công việc, việc phải làm nằm sau các cụm cố định dưới đây.',
    ],
    r: [
      ['つきましては', 'vì vậy: câu sau là điều nhờ người đọc làm'],
      ['〜までにご返信ください', 'hạn trả lời', 'へんしん'],
      ['〜のほど、よろしくお願いいたします', 'điều đứng trước のほど là điều được nhờ'],
      ['なお', 'thông tin thêm: hạn, lưu ý'],
      ['ただし', 'ngoại lệ: rất hay là đáp án'],
      ['取り急ぎ、ご報告まで', 'chỉ báo tin, không nhờ gì', 'とりいそぎ'],
    ],
    x: 'Việc người gửi sẽ làm (「当方で手配いたします」) hay bị đưa vào lựa chọn như việc của người nhận. Kiểm chủ ngữ trước khi chọn.',
    q: [
      ['「会議室はこちらで予約いたします。つきましては、参加人数を金曜までにお知らせください。」受け取った人は何をしますか。', ['参加人数を知らせる', '会議室を予約する', '参加者を集めて会議を開く', '金曜に会議室へ行く'], 'Đặt phòng là việc của người gửi (こちらで). Việc của người nhận nằm sau つきましては.'],
      ['「取り急ぎ、納品完了のご報告まで。」このメールの目的は何ですか。', ['納品が終わったことを知らせる', '納品を急ぐように頼む', '報告書を送るように頼む', '納品の日を相談する'], '取り急ぎ〜まで: báo gấp cho biết, không nhờ gì.'],
      ['「参加費は無料です。ただし、資料代として500円を申し受けます。」参加する人は、どうなりますか。', ['500円を払う', '何も払わない', '500円を受け取る', '自分で資料を用意する'], '申し受けます là chúng tôi xin nhận: người tham gia phải trả 500 yên tiền tài liệu.'],
    ],
    e: [],
  },
  // ---------------- Tuần 3 ----------------
  {
    w: 3, d: 1, title: 'につき・により・に際し・にあたり', goal: 'Phân biệt nhóm trợ từ ghép mở đầu thông báo.',
    t: [
      'Văn bản công việc có một nhóm trợ từ ghép riêng. Chúng khác nhau ở quan hệ: lý do, nguyên nhân, dịp, hay mốc thời gian.',
    ],
    r: [
      ['改装中につき', 'vì đang sửa chữa (lý do, trên biển báo, thông báo)', 'かいそうちゅう'],
      ['台風により', 'do bão (nguyên nhân khách quan)', 'たいふう'],
      ['ご利用に際し', 'khi sử dụng (kèm lưu ý)', 'さいし'],
      ['開会にあたり', 'nhân dịp khai mạc (mốc trang trọng)', 'かいかい'],
      ['本日をもちまして', 'tính tới hết hôm nay (mốc kết thúc)', 'ほんじつ'],
      ['届き次第', 'ngay khi tới (việc làm tiếp theo)', 'とどきしだい'],
    ],
    x: '次第 có hai nghĩa: 「確認でき次第ご連絡します」 là ngay khi xác nhận xong; 「ご連絡を差し上げた次第です」 là vì vậy nên tôi liên lạc.',
    q: [
      ['当店は3月31日＿＿＿閉店いたします。', ['をもちまして', 'につき', 'に際し', '次第'], 'Mốc kết thúc chính thức: 〜をもちまして.'],
      ['詳細が決まり＿＿＿、改めてご連絡いたします。', ['次第', 'につき', 'にあたり', 'により'], 'Động từ dạng ます bỏ ます + 次第: ngay khi quyết định xong.'],
      ['新工場の完成＿＿＿、一言ごあいさつ申し上げます。', ['にあたり', '次第', 'をもちまして', 'によらず'], 'Nhân một dịp trang trọng: にあたり.'],
    ],
    e: [],
  },
  {
    w: 3, d: 2, title: 'Thang nhờ vả và một chữ せ', goal: 'Chọn đúng bậc lịch sự, và đúng người làm hành động.',
    t: [
      'Cùng một lời nhờ có nhiều bậc. Câu 発言聴解 kiểm tra bạn chọn đúng bậc với đúng người, và quan trọng hơn: ai là người làm.',
    ],
    r: [
      ['〜てもらえる？', 'đồng nghiệp thân, cấp dưới'],
      ['〜ていただけますか', 'cấp trên, khách (lịch sự chuẩn)'],
      ['〜ていただけないでしょうか', 'nhờ việc hơi khó'],
      ['〜ていただけますと幸いです', 'nhờ trong email', 'さいわい'],
      ['お〜願えませんでしょうか', 'rất trang trọng', 'ねがえません'],
      ['〜させていただけないでしょうか', 'xin phép cho MÌNH làm'],
    ],
    x: '「送っていただけますか」 là họ gửi; 「送らせていただけますか」 là mình gửi. Một chữ せ đổi người làm, và đề gài gần như mỗi lần.',
    q: [
      ['（体調が悪いので、上司に）すみません、今日は早めに＿＿＿でしょうか。', ['帰らせていただけない', '帰っていただけない', 'お帰りいただけない', 'お帰り願えない'], 'Mình là người về nên cần させて. Ba lựa chọn kia là nhờ sếp về.'],
      ['お客様に、サインした契約書を送り返してもらいたいです。何と言いますか。', ['契約書をご返送いただけますでしょうか。', '契約書を返送させていただけますでしょうか。', '契約書をご返送いたしましょうか。', '契約書をご返送してもよろしいでしょうか。'], 'Khách là người gửi lại: ご返送いただく. Các câu kia mình là người gửi.'],
      ['ご都合のよい日を＿＿＿幸いです。', ['お知らせいただけますと', 'お知らせさせていただけますと', 'お知らせいたしますと', 'お知らせしますと'], 'Đối phương báo ngày rảnh cho mình: お知らせいただく.'],
    ],
    e: [['Viết', 'Viết email 4 dòng nhờ khách gửi lại một tài liệu, dùng 〜ていただけますと幸いです, rồi nhờ Claude sửa.', 10]],
  },
  {
    w: 3, d: 3, title: 'Lời từ chối không có chữ "không"', goal: 'Nghe ra ý từ chối nói vòng.',
    t: [
      'Người Nhật ít nói できません với đối tác. Họ nêu khó khăn rồi bỏ lửng. Nghe thấy các cụm dưới đây thì ghi ngay dấu ✕ vào phương án đang bàn.',
    ],
    r: [
      ['ちょっと難しいですね', 'gần như là từ chối', 'むずかしい'],
      ['今回は見送らせていただきます', 'lần này chúng tôi xin không làm', 'みおくらせて'],
      ['検討させていただきます', 'chưa hứa gì', 'けんとう'],
      ['〜にくい状況でして', 'tình hình khó mà ~', 'じょうきょう'],
      ['上の者とも相談しないと', 'chưa quyết được, xin hoãn', 'うえのもの・そうだん'],
      ['お気持ちはありがたいんですが', 'từ chối lời đề nghị', 'きもち'],
    ],
    x: '検討します kèm hạn cụ thể (「来週中にお返事します」) là xem xét thật. Không hạn, không bước tiếp theo thì coi như từ chối khéo.',
    q: [
      ['「来月からの値下げの件ですが…。」「うーん、原料も上がっていますし、今はちょっと…。」答えた人は、どう考えていますか。', ['値下げには応じられない', '来月から値下げする', '値下げの額を相談したい', '原料の値段を調べたい'], 'Nêu khó khăn rồi bỏ lửng ちょっと… là từ chối.'],
      ['「ぜひ持ち帰って検討させてください。火曜までにはお返事いたします。」この人は、どうするつもりですか。', ['火曜までに返事をする', '今ここで断る', '今ここで承諾する', '返事をしない'], 'Có hạn rõ ràng: xem xét thật và sẽ trả lời.'],
      ['「せっかくのお話ですが、今回は見送らせていただくことになりました。」どうなりましたか。', ['提案を受けないことにした', '駅まで見送りに行くことにした', '提案を受けることにした', '返事を来週まで延ばした'], '見送る ở đây là bỏ qua, không làm lần này.'],
    ],
    e: [],
  },
  {
    w: 3, d: 4, title: 'Dòng người nhận: 御中, 様, 各位, 殿', goal: 'Nhìn dòng đầu là biết văn bản gửi cho ai.',
    t: [
      'Nhìn dòng đầu của email hay phong bì là biết ai gửi cho ai, từ đó đoán được loại văn bản và mục đích.',
    ],
    r: [
      ['株式会社青空　営業部　御中', 'gửi công ty, bộ phận (không có tên người)', 'おんちゅう'],
      ['営業部　佐藤様', 'gửi một người cụ thể'],
      ['お取引先各位', 'gửi chung nhiều người, không thêm 様', 'かくい'],
      ['人事部長殿', 'văn bản nội bộ trang trọng', 'どの'],
      ['添付 ／ 同封 ／ 別送', 'đính kèm email ／ cùng phong bì ／ gửi riêng', 'てんぷ／どうふう／べっそう'],
      ['貴社 ／ 御社', 'quý công ty: khi viết ／ khi nói', 'きしゃ／おんしゃ'],
      ['弊社 ／ 当社', 'công ty chúng tôi: nói với khách ／ trong nội bộ, thông cáo', 'へいしゃ／とうしゃ'],
    ],
    x: '御中 và 様 không đi cùng nhau. Đã có tên người thì chỉ dùng 様: 「営業部　佐藤様」. 各位様 cũng thừa.',
    q: [
      ['会社の総務部あてに送ります。正しい宛名はどれですか。', ['株式会社青空　総務部　御中', '株式会社青空　総務部　様', '株式会社青空　総務部　各位様', '株式会社青空　御中　総務部　様'], 'Gửi cho bộ phận, không có tên người: 御中, và chỉ viết một lần.'],
      ['「お取引先各位」で始まる文書は、どんな文書ですか。', ['多くの取引先に同じ内容を知らせる文書', '一人の担当者にあてた返事', '社内だけに回す連絡', '一社だけに出す見積もり'], '各位 là quý vị: thông báo chung.'],
      ['（メールで）見積書を＿＿＿いたしましたので、ご確認ください。', ['添付', '同封', '封入', '押印'], 'Email thì 添付. 同封 và 封入 là bỏ vào phong bì.'],
    ],
    e: [],
  },
  {
    w: 3, d: 5, title: 'Bố cục thư: chèn câu vào đúng chỗ', goal: 'Thuộc năm khối của thư trang trọng để làm dạng chèn câu.',
    t: [
      'Có dạng cho bản nháp thư đánh số 【1】–【4】 rồi hỏi câu mới chèn vào đâu. Thư trang trọng có các khối theo thứ tự cố định; nhớ khối là chèn được.',
    ],
    r: [
      ['拝啓', 'lời mở đầu (頭語)', 'はいけい'],
      ['時下ますますご清栄のこととお慶び申し上げます', 'lời chào, lời chúc (前文)', 'じか・せいえい・およろこび'],
      ['さて、このたび…', 'vào việc chính (主文)'],
      ['つきましては…', 'điều nhờ, kéo theo việc chính'],
      ['まずは書面にてご案内申し上げます', 'câu khép lại (末文)', 'しょめん'],
      ['敬具', 'lời kết, đi đôi với 拝啓 (結語)', 'けいぐ'],
      ['記 … 以上', 'phần ghi riêng ngày, giờ, địa điểm', 'き・いじょう'],
    ],
    x: 'Lời đầu và lời kết đi theo cặp: 拝啓―敬具, 前略―草々. Mở bằng 拝啓 mà khép bằng 草々 thì chính chỗ đó cần sửa.',
    q: [
      ['手紙で「さて」の後に来るのは何ですか。', ['手紙の本題', '季節のあいさつ', '結びのあいさつ', '差出人の名前'], 'さて báo hết lời chào, vào việc chính.'],
      ['「前略」で始めた手紙は、どんな言葉で結びますか。', ['草々', '敬具', '以上', '拝啓'], 'Cặp cố định 前略―草々.'],
      ['会場の住所と日時は、案内状のどこに書きますか。', ['「記」の下', '「拝啓」のすぐ後', '「さて」のすぐ前', '時候のあいさつの中'], 'Thông tin cụ thể tách ra dưới chữ 記, khép bằng 以上.'],
    ],
    e: [['App', 'Công sở › Tình huống 1 "Xác nhận điểm mơ hồ trong spec": đóng vai một lượt.', 10]],
  },
  {
    w: 3, d: 6, title: 'Đọc thư 拝啓: bỏ lời chào, tìm câu then chốt', goal: 'Nói được mục đích một bức thư trang trọng trong một phút.',
    t: [
      'Thư dài 200–300 chữ nhưng chỉ một, hai câu chứa ý chính. Nhảy thẳng tới さて, đọc tới つきましては, rồi liếc phần 記.',
      'Mục đích của thư nằm ở động từ cuối của câu chính.',
    ],
    r: [
      ['ご案内申し上げます', 'thư mời, giới thiệu', 'あんない'],
      ['お知らせいたします', 'thư thông báo'],
      ['お詫び申し上げます', 'thư xin lỗi', 'おわび'],
      ['御礼申し上げます', 'thư cảm ơn', 'おんれい'],
      ['ご辞退申し上げます', 'thư từ chối', 'じたい'],
      ['ご査収ください', 'gửi kèm giấy tờ, xin nhận và kiểm', 'さしゅう'],
    ],
    x: 'Câu 「今後とも変わらぬお引き立てを…」 có trong mọi thư, kể cả thư từ chối. Đừng chọn "xin tiếp tục ủng hộ" làm mục đích.',
    q: [
      ['「慎重に検討いたしましたが、誠に残念ながら、今回は貴意に沿いかねる結論に至りました。」この手紙の目的は何ですか。', ['申し出を断る', '申し出を受け入れる', '検討の時間を延ばす', '条件の変更を頼む'], '貴意に沿いかねる: không thể theo ý quý vị, tức là từ chối.'],
      ['「弊社は下記のとおり移転することとなりました。お近くにお越しの際は、ぜひお立ち寄りください。」目的は何ですか。', ['移転を知らせる', '移転の手伝いを頼む', '訪問の日を決める', '移転先を探してもらう'], 'Câu chính là 移転することとなりました. Lời mời ghé chơi chỉ là xã giao.'],
      ['「つきましては、ご多忙のところ恐縮ですが、同封のはがきにて4月10日までに出欠をお知らせください。」受け取った人は何をしますか。', ['はがきで出欠を返事する', '電話で出席を伝える', '4月10日に会場へ行く', 'はがきを買って送る'], 'Việc phải làm nằm sau つきましては: báo có dự hay không, bằng tấm thiếp gửi kèm.'],
    ],
    e: [],
  },
];
