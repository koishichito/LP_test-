/* ============================================================
   Option A — 正統・重厚
   Navy hero with photo, horizontal benefit columns,
   step flow with phone mocks, trust numbers, FAQ, footer.
============================================================ */
(function(){
  const root = document.getElementById('page-A');
  root.innerHTML = `
<style>
  #page-A{
    --a-navy:#0E2A4E; --a-navy-2:#153a68; --a-ink:#091a30;
    --a-gold:#C6A15B; --a-gold-2:#A58441;
    --a-wine:#8B2A2A;
    --a-ivory:#F6F1E8; --a-paper:#FFFFFF; --a-line:#e3dccb;
    background:var(--a-ivory);color:#1A1A1A;
    font-family:"Noto Sans JP",sans-serif;
  }
  #page-A .wrap{max-width:1240px;margin:0 auto;padding:0 32px}
  #page-A h1,#page-A h2,#page-A h3{font-family:"Noto Serif JP",serif;font-weight:600;letter-spacing:.02em}

  /* ---------- Header ---------- */
  #page-A .hdr{
    position:absolute;top:0;left:0;right:0;z-index:5;
    display:flex;align-items:center;justify-content:space-between;
    padding:20px 40px;color:#fff;
  }
  #page-A .hdr .logo{font-family:"Cormorant Garamond",serif;font-size:22px;letter-spacing:.06em}
  #page-A .hdr .logo b{color:var(--a-gold);font-weight:500}
  #page-A .hdr nav{display:flex;gap:36px;font-size:13px;letter-spacing:.1em}
  #page-A .hdr nav a{color:#dfe6ef;text-decoration:none;opacity:.85}
  #page-A .hdr nav a:hover{color:var(--a-gold);opacity:1}
  #page-A .hdr .cta-top{
    padding:10px 18px;border:1px solid rgba(198,161,91,.6);color:var(--a-gold);
    font-size:12px;letter-spacing:.15em;text-decoration:none;border-radius:2px;
  }

  /* ---------- Hero ---------- */
  #page-A .hero{
    position:relative;min-height:640px;
    background:linear-gradient(90deg, rgba(9,26,48,.92) 0%, rgba(14,42,78,.82) 45%, rgba(14,42,78,.55) 100%), var(--a-navy);
    color:#fff;overflow:hidden;
  }
  #page-A .hero::after{
    content:"";position:absolute;inset:0;right:0;left:45%;
    background:
      linear-gradient(90deg,rgba(14,42,78,.7),transparent 30%),
      repeating-linear-gradient(135deg, rgba(0,0,0,.08) 0 2px, transparent 2px 10px),
      linear-gradient(160deg,#a39480 0%, #6c7a87 60%, #3f4d5f 100%);
  }
  #page-A .hero::before{
    content:"MEDICAL × HOSPITAL MATCHING";position:absolute;top:80px;right:40px;
    color:var(--a-gold);font-family:"Inter",monospace;font-size:10px;letter-spacing:.35em;z-index:3;
  }
  #page-A .hero .inner{position:relative;z-index:2;padding:160px 40px 90px;max-width:1240px;margin:0 auto}
  #page-A .hero .eyebrow{
    display:inline-flex;align-items:center;gap:12px;
    color:var(--a-gold);font-family:"Inter",sans-serif;font-size:11px;letter-spacing:.3em;margin-bottom:26px;
  }
  #page-A .hero .eyebrow::before{content:"";width:32px;height:1px;background:var(--a-gold)}
  #page-A .hero h1{
    font-size:44px;line-height:1.4;font-weight:500;margin:0 0 8px;
    text-wrap:pretty;max-width:780px;
  }
  #page-A .hero h1 em{font-style:normal;color:var(--a-gold);border-bottom:1px solid var(--a-gold);padding-bottom:4px}
  #page-A .hero .sub{
    max-width:560px;margin:28px 0 44px;font-size:15px;line-height:1.9;color:#cfd6df;font-weight:300;
  }
  #page-A .hero .ctas{display:flex;gap:16px;flex-wrap:wrap}
  #page-A .btn{
    display:inline-flex;align-items:center;gap:14px;
    padding:18px 32px;font-size:14px;letter-spacing:.12em;
    text-decoration:none;border-radius:2px;font-weight:500;
    transition:transform .2s,box-shadow .2s;cursor:pointer;border:0;
  }
  #page-A .btn:hover{transform:translateY(-1px);box-shadow:0 14px 30px rgba(0,0,0,.25)}
  #page-A .btn-gold{background:var(--a-gold);color:#1a1a1a}
  #page-A .btn-gold:hover{background:var(--a-gold-2)}
  #page-A .btn-wine{background:var(--a-wine);color:#fff}
  #page-A .btn .small{font-size:10px;letter-spacing:.2em;opacity:.7;font-weight:400}
  #page-A .btn .arr{font-family:"Cormorant Garamond",serif;font-size:18px}

  #page-A .hero .scroll-hint{
    position:absolute;left:40px;bottom:30px;z-index:3;
    color:#8a97a6;font-family:"Inter",sans-serif;font-size:10px;letter-spacing:.3em;
    display:flex;align-items:center;gap:12px;
  }
  #page-A .hero .scroll-hint::before{content:"";width:40px;height:1px;background:#8a97a6}
  /* ---------- Benefits split ---------- */
  #page-A .benefits{padding:110px 0 100px;background:var(--a-ivory);position:relative}
  #page-A .benefits::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--a-line)}
  #page-A .benefits .grid{display:grid;grid-template-columns:1fr 1px 1fr;gap:60px;align-items:start}
  #page-A .benefits .divider{background:var(--a-line)}
  #page-A .benefits .col > h3{
    display:flex;align-items:baseline;gap:16px;margin:0 0 36px;font-size:22px;color:var(--a-navy);
  }
  #page-A .benefits .col > h3 .num{
    font-family:"Cormorant Garamond",serif;font-size:40px;color:var(--a-gold);font-weight:400;line-height:1
  }
  #page-A .benefits .col > h3 .en{
    color:#8a8577;font-family:"Inter",sans-serif;font-size:11px;letter-spacing:.25em;margin-left:auto
  }
  #page-A .benefits .items{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
  #page-A .benefits .item{background:var(--a-paper);padding:28px 22px;border:1px solid var(--a-line);position:relative}
  #page-A .benefits .item .ico{
    width:48px;height:48px;margin-bottom:18px;display:grid;place-items:center;
    background:var(--a-navy);color:var(--a-gold);border-radius:2px;
    font-family:"Cormorant Garamond",serif;font-size:22px;
  }
  #page-A .benefits .item h4{margin:0 0 10px;font-size:15px;color:var(--a-navy);font-family:"Noto Serif JP",serif}
  #page-A .benefits .item p{margin:0;font-size:12px;line-height:1.9;color:#55514a}

  /* ---------- Stats ---------- */
  #page-A .stats{background:var(--a-navy);color:#fff;padding:80px 0;position:relative;overflow:hidden}
  #page-A .stats::before{
    content:"TRUST IN NUMBERS";position:absolute;top:24px;left:50%;transform:translateX(-50%);
    font-family:"Inter",sans-serif;font-size:10px;letter-spacing:.4em;color:rgba(198,161,91,.7);
  }
  #page-A .stats .row{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin-top:30px}
  #page-A .stats .cell{padding:20px 24px;text-align:center;border-right:1px solid rgba(198,161,91,.2)}
  #page-A .stats .cell:last-child{border-right:0}
  #page-A .stats .n{
    font-family:"Cormorant Garamond",serif;font-weight:500;font-size:58px;color:var(--a-gold);line-height:1;
  }
  #page-A .stats .n .unit{font-size:22px;margin-left:4px;color:#e7d2a8}
  #page-A .stats .lbl{margin-top:10px;font-size:12px;letter-spacing:.15em;color:#cfd6df}

  /* ---------- Steps ---------- */
  #page-A .steps{padding:110px 0 100px;background:var(--a-paper)}
  #page-A .section-head{text-align:center;margin-bottom:56px}
  #page-A .section-head .en{
    font-family:"Inter",sans-serif;font-size:11px;letter-spacing:.3em;color:var(--a-gold);display:block;margin-bottom:12px;
  }
  #page-A .section-head h2{font-size:32px;color:var(--a-navy);margin:0}
  #page-A .section-head .line{width:40px;height:1px;background:var(--a-gold);margin:18px auto 0}

  #page-A .step-row{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;align-items:start}
  #page-A .step{position:relative}
  #page-A .step .phone{
    width:100%;aspect-ratio:9/18;background:#f1ebdc;border:1px solid var(--a-line);border-radius:22px;
    padding:14px;display:flex;flex-direction:column;gap:8px;
    box-shadow:0 20px 40px rgba(14,42,78,.08);
  }
  #page-A .step .phone .bar{height:18px;background:var(--a-navy);border-radius:3px;display:flex;align-items:center;padding:0 8px;color:var(--a-gold);font-size:8px;letter-spacing:.2em;font-family:"Inter",monospace}
  #page-A .step .phone .body{
    flex:1;background:#fff;border-radius:3px;padding:10px;display:flex;flex-direction:column;gap:8px;
    border:1px solid #ece4d3;
  }
  #page-A .step .phone .avatar{width:42px;height:42px;border-radius:50%;background:var(--a-navy);color:var(--a-gold);display:grid;place-items:center;font-family:"Cormorant Garamond",serif;font-size:18px;margin:0 auto}
  #page-A .step .phone .lines{display:flex;flex-direction:column;gap:4px;margin-top:4px}
  #page-A .step .phone .lines span{height:5px;background:#ece4d3;border-radius:2px}
  #page-A .step .phone .lines span:nth-child(1){width:90%}
  #page-A .step .phone .lines span:nth-child(2){width:70%}
  #page-A .step .phone .lines span:nth-child(3){width:80%}
  #page-A .step .phone .chip{margin-top:auto;padding:6px;background:var(--a-gold);color:#111;text-align:center;font-size:8px;letter-spacing:.2em;border-radius:2px}
  #page-A .step .phone.v2 .body{background:var(--a-navy);border:0}
  #page-A .step .phone.v2 .avatar{background:var(--a-gold);color:var(--a-navy)}
  #page-A .step .phone.v2 .lines span{background:rgba(255,255,255,.12)}
  #page-A .step .phone.v2 .chip{background:var(--a-wine);color:#fff}
  #page-A .step .phone.v3 .chip{background:var(--a-wine);color:#fff}

  #page-A .step .cap{margin-top:20px;text-align:center}
  #page-A .step .cap .num{
    font-family:"Cormorant Garamond",serif;font-size:14px;color:var(--a-gold);letter-spacing:.2em;display:block;
  }
  #page-A .step .cap h4{margin:4px 0 8px;color:var(--a-navy);font-size:15px}
  #page-A .step .cap p{margin:0;font-size:11px;color:#55514a;line-height:1.8}
  #page-A .step::after{
    content:"";position:absolute;top:40%;right:-16px;width:16px;height:1px;background:var(--a-gold);
  }
  #page-A .step:last-child::after{display:none}

  /* ---------- Voices ---------- */
  #page-A .voices{padding:100px 0;background:var(--a-ivory)}
  #page-A .voice-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:28px}
  #page-A .voice{
    background:var(--a-paper);border:1px solid var(--a-line);padding:36px;position:relative;
  }
  #page-A .voice .quote{
    font-family:"Cormorant Garamond",serif;font-size:56px;line-height:1;color:var(--a-gold);
    position:absolute;top:18px;right:22px;opacity:.8;
  }
  #page-A .voice blockquote{margin:0 0 22px;font-family:"Noto Serif JP",serif;font-size:16px;line-height:2;color:var(--a-navy)}
  #page-A .voice .who{display:flex;align-items:center;gap:14px;padding-top:18px;border-top:1px solid var(--a-line)}
  #page-A .voice .who .av{width:44px;height:44px;border-radius:50%;background:#d7cfbd;display:grid;place-items:center;color:#6b6455;font-family:"Cormorant Garamond",serif}
  #page-A .voice .who .name{font-size:13px;color:var(--a-navy);font-weight:500}
  #page-A .voice .who .meta{font-size:11px;color:#8a8577;letter-spacing:.1em}

  /* ---------- FAQ ---------- */
  #page-A .faq{padding:100px 0;background:var(--a-paper)}
  #page-A .faq .list{max-width:820px;margin:0 auto}
  #page-A .faq details{
    border-bottom:1px solid var(--a-line);padding:22px 0;
  }
  #page-A .faq details[open] summary .plus{transform:rotate(45deg)}
  #page-A .faq summary{
    cursor:pointer;display:flex;align-items:center;gap:20px;list-style:none;
    font-family:"Noto Serif JP",serif;color:var(--a-navy);font-size:15px;font-weight:500;
  }
  #page-A .faq summary::-webkit-details-marker{display:none}
  #page-A .faq summary .q{
    font-family:"Cormorant Garamond",serif;color:var(--a-gold);font-size:22px;
  }
  #page-A .faq summary .plus{margin-left:auto;color:var(--a-gold);transition:transform .2s;font-size:20px}
  #page-A .faq details p{margin:16px 0 0 44px;color:#55514a;font-size:13px;line-height:1.9}

  /* ---------- CTA ---------- */
  #page-A .cta-band{
    padding:90px 40px;background:var(--a-navy);color:#fff;text-align:center;position:relative;overflow:hidden;
  }
  #page-A .cta-band::before,#page-A .cta-band::after{
    content:"";position:absolute;top:50%;width:40%;height:1px;background:linear-gradient(90deg,transparent,rgba(198,161,91,.5),transparent);
  }
  #page-A .cta-band::before{left:0}
  #page-A .cta-band::after{right:0}
  #page-A .cta-band .en{font-family:"Inter",sans-serif;font-size:11px;letter-spacing:.3em;color:var(--a-gold)}
  #page-A .cta-band h2{font-size:36px;margin:16px 0 14px}
  #page-A .cta-band p{color:#cfd6df;font-size:14px;margin:0 0 36px}
  #page-A .cta-band .ctas{display:flex;justify-content:center;gap:20px;flex-wrap:wrap}

  /* ---------- Footer ---------- */
  #page-A .ft{background:#081830;color:#8a97a6;padding:60px 0 28px;font-size:12px}
  #page-A .ft .cols{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:32px}
  #page-A .ft h5{color:var(--a-gold);font-size:11px;letter-spacing:.25em;margin:0 0 14px;font-family:"Inter",sans-serif;text-transform:uppercase;font-weight:500}
  #page-A .ft a{color:#8a97a6;text-decoration:none;display:block;padding:4px 0}
  #page-A .ft a:hover{color:var(--a-gold)}
  #page-A .ft .brand{font-family:"Cormorant Garamond",serif;color:#fff;font-size:22px;letter-spacing:.06em}
  #page-A .ft .brand b{color:var(--a-gold);font-weight:500}
  #page-A .ft .copy{border-top:1px solid rgba(255,255,255,.08);margin-top:40px;padding-top:20px;text-align:center;font-size:10px;letter-spacing:.2em;color:#5a6472}
</style>

<!-- ============= HERO ============= -->
<div class="hero">
  <header class="hdr">
    <div class="logo">Matching<b>Demo</b></div>
    <nav>
      <a href="#">Features</a>
      <a href="#">How it Works</a>
      <a href="#">Pricing</a>
      <a href="#">Contact</a>
    </nav>
    <a href="#" class="cta-top">LOGIN</a>
  </header>
  <div class="inner">
    <div class="eyebrow">SPECIALIST &nbsp;×&nbsp; LOCAL HOSPITAL</div>
    <h1>
      あなたの専門性が、<br>
      <em>必要とされている場所</em>へ。<br>
      専門医と地方医療を繋ぐ、<br>
      使命達成型マッチング。
    </h1>
    <p class="sub">
      理想のキャリアを、求める人材を、スマホひとつで。<br>
      地域医療の最前線と、志ある医師を、最短で結びます。
    </p>
    <div class="ctas">
      <a href="#" class="btn btn-gold">
        <span>医師の方はこちら<br><span class="small">無料登録</span></span>
        <span class="arr">→</span>
      </a>
      <a href="#" class="btn btn-wine">
        <span>病院の方はこちら<br><span class="small">利用開始</span></span>
        <span class="arr">→</span>
      </a>
    </div>
  </div>
  <div class="scroll-hint">SCROLL</div>
</div>

<!-- ============= BENEFITS ============= -->
<section class="benefits">
  <div class="wrap">
    <div class="grid">
      <div class="col doctor">
        <h3>
          <span class="num">01</span>
          医師向けのメリット
          <span class="en">FOR DOCTORS</span>
        </h3>
        <div class="items">
          <div class="item">
            <div class="ico">理</div>
            <h4>理想の仕事</h4>
            <p>勤務条件や診療科目、地域を細かく指定して、自分に合うポジションを発掘できます。</p>
          </div>
          <div class="item">
            <div class="ico">速</div>
            <h4>スピード</h4>
            <p>条件に合う求人を即時通知。応募から面談成立まで最短3日で進行します。</p>
          </div>
          <div class="item">
            <div class="ico">秘</div>
            <h4>プライバシー</h4>
            <p>匿名プロフィールで相談可能。現職に知られずキャリアを探れます。</p>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <div class="col hospital">
        <h3>
          <span class="num">02</span>
          病院向けのメリット
          <span class="en">FOR HOSPITALS</span>
        </h3>
        <div class="items">
          <div class="item">
            <div class="ico">効</div>
            <h4>効率的に募集</h4>
            <p>必要なスキルで絞り込み、地域外からもダイレクトにアプローチ。工数を削減します。</p>
          </div>
          <div class="item">
            <div class="ico">減</div>
            <h4>コスト削減</h4>
            <p>紹介会社を経由せず、採用コストを従来比で最大60%まで圧縮できます。</p>
          </div>
          <div class="item">
            <div class="ico">質</div>
            <h4>品質な人材</h4>
            <p>実績と評価を可視化。経歴と口コミに裏づけられた医師と繋がれます。</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============= STATS ============= -->
<section class="stats">
  <div class="wrap">
    <div class="row">
      <div class="cell"><div class="n" data-count="3240">0</div><div class="lbl">登録医師数</div></div>
      <div class="cell"><div class="n" data-count="480">0</div><div class="lbl">提携病院数</div></div>
      <div class="cell"><div class="n" data-count="92"><span>%</span></div><div class="lbl">マッチング成立率</div></div>
      <div class="cell"><div class="n"><span class="unit">日</span></div><div class="lbl">平均マッチ日数</div></div>
    </div>
  </div>
</section>

<!-- ============= STEPS ============= -->
<section class="steps">
  <div class="wrap">
    <div class="section-head">
      <span class="en">HOW IT WORKS</span>
      <h2>利用の流れ</h2>
      <div class="line"></div>
    </div>
    <div class="step-row">
      <div class="step">
        <div class="phone">
          <div class="bar">MATCHING</div>
          <div class="body">
            <div class="avatar">医</div>
            <div class="lines"><span></span><span></span><span></span></div>
            <div class="chip">プロフィール登録</div>
          </div>
        </div>
        <div class="cap">
          <span class="num">STEP 01</span>
          <h4>医師がプロフ登録</h4>
          <p>専門分野・希望条件・実績を入力。所要10分。</p>
        </div>
      </div>
      <div class="step">
        <div class="phone v2">
          <div class="bar">MATCHING</div>
          <div class="body">
            <div class="avatar">病</div>
            <div class="lines"><span></span><span></span><span></span></div>
            <div class="chip">医師を検索</div>
          </div>
        </div>
        <div class="cap">
          <span class="num">STEP 02</span>
          <h4>病院が募集を開始</h4>
          <p>診療科目と条件を登録し、最適な医師を検索。</p>
        </div>
      </div>
      <div class="step">
        <div class="phone">
          <div class="bar">MATCHING</div>
          <div class="body">
            <div class="avatar">◆</div>
            <div class="lines"><span></span><span></span><span></span></div>
            <div class="chip">メッセージ開始</div>
          </div>
        </div>
        <div class="cap">
          <span class="num">STEP 03</span>
          <h4>メッセージで相互確認</h4>
          <p>チャットで条件を擦り合わせ、面談日程を調整。</p>
        </div>
      </div>
      <div class="step">
        <div class="phone v3">
          <div class="bar">MATCHING</div>
          <div class="body">
            <div class="avatar">◎</div>
            <div class="lines"><span></span><span></span><span></span></div>
            <div class="chip">マッチ成立</div>
          </div>
        </div>
        <div class="cap">
          <span class="num">STEP 04</span>
          <h4>面談と契約</h4>
          <p>オンライン面談を経て、雇用契約を締結。</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============= VOICES ============= -->
<section class="voices">
  <div class="wrap">
    <div class="section-head">
      <span class="en">VOICES</span>
      <h2>利用者の声</h2>
      <div class="line"></div>
    </div>
    <div class="voice-grid">
      <div class="voice">
        <span class="quote">"</span>
        <blockquote>地元に戻って、自分の専門性で地域に貢献したい——そんな漠然とした想いを、最短距離で形にしてくれた。面談の段取りまで全て透明で、不安なく転職できました。</blockquote>
        <div class="who">
          <div class="av">T</div>
          <div>
            <div class="name">循環器内科医 / 38歳</div>
            <div class="meta">東京都 → 長野県の地域医療センターへ</div>
          </div>
        </div>
      </div>
      <div class="voice">
        <span class="quote">"</span>
        <blockquote>紹介会社では5か月かかっても条件が合わなかった。ここでは最初の1か月で3名と面談でき、今まさに当院に必要だった方に出会えました。コスト以上の価値です。</blockquote>
        <div class="who">
          <div class="av">K</div>
          <div>
            <div class="name">事務長 / 300床規模の地方総合病院</div>
            <div class="meta">青森県・総合内科の常勤を採用</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============= FAQ ============= -->
<section class="faq">
  <div class="wrap">
    <div class="section-head">
      <span class="en">FAQ</span>
      <h2>よくあるご質問</h2>
      <div class="line"></div>
    </div>
    <div class="list">
      <details open>
        <summary><span class="q">Q.</span>登録に費用はかかりますか？<span class="plus">+</span></summary>
        <p>医師の方は完全無料でご利用いただけます。病院様は基本プラン（月額制）に加え、成約時の成功報酬は発生しません。詳細はPricingをご確認ください。</p>
      </details>
      <details>
        <summary><span class="q">Q.</span>現職の病院に知られずに利用できますか？<span class="plus">+</span></summary>
        <p>匿名プロフィールを標準搭載しています。実名・所属は、医師本人が応募した場合のみ病院側に開示される設計です。</p>
      </details>
      <details>
        <summary><span class="q">Q.</span>常勤・非常勤どちらでも利用できますか？<span class="plus">+</span></summary>
        <p>常勤／非常勤／スポット／オンコールなど、雇用形態を問わずご利用いただけます。希望条件で絞り込めます。</p>
      </details>
      <details>
        <summary><span class="q">Q.</span>対応地域はどこまでですか？<span class="plus">+</span></summary>
        <p>全国47都道府県の医療機関に対応しています。とくに医師偏在の課題を抱える地方圏での成約実績を多く有します。</p>
      </details>
    </div>
  </div>
</section>

<!-- ============= CTA ============= -->
<div class="cta-band">
  <span class="en">JOIN US</span>
  <h2>必要とされる場所で、働くという選択。</h2>
  <p>まずは無料で、あなたに合う仕事・人材を見てみませんか。</p>
  <div class="ctas">
    <a href="#" class="btn btn-gold"><span>医師の方はこちら<br><span class="small">無料登録</span></span><span class="arr">→</span></a>
    <a href="#" class="btn btn-wine"><span>病院の方はこちら<br><span class="small">利用開始</span></span><span class="arr">→</span></a>
  </div>
</div>

<!-- ============= FOOTER ============= -->
<footer class="ft">
  <div class="wrap">
    <div class="cols">
      <div>
        <div class="brand">Matching<b>Demo</b></div>
        <p style="margin:14px 0 0;max-width:320px;line-height:1.9">専門医と地方医療を繋ぐ、使命達成型マッチングサービス。医師偏在という社会課題に、テクノロジーで向き合います。</p>
      </div>
      <div>
        <h5>Service</h5>
        <a href="#">医師の方へ</a>
        <a href="#">病院の方へ</a>
        <a href="#">導入事例</a>
        <a href="#">料金プラン</a>
      </div>
      <div>
        <h5>Company</h5>
        <a href="#">会社概要</a>
        <a href="#">ニュース</a>
        <a href="#">採用情報</a>
      </div>
      <div>
        <h5>Contact</h5>
        <a href="#">お問い合わせ</a>
        <a href="#">FAQ</a>
        <a href="#">プライバシー</a>
      </div>
    </div>
    <div class="copy">© 2026 MatchingDemo. All Rights Reserved.</div>
  </div>
</footer>
  `;

  // count-up on stats when visible
  const stats = root.querySelectorAll('.stats .n[data-count]');
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const start = performance.now();
      const dur = 1200;
      const step = t=>{
        const k = Math.min(1,(t-start)/dur);
        const v = Math.floor(target * (1 - Math.pow(1-k,3)));
        el.textContent = v.toLocaleString();
        if(k<1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  },{threshold:.4});
  stats.forEach(s=>io.observe(s));

  // fixed number for 平均マッチ日数
  const cells = root.querySelectorAll('.stats .cell .n');
  cells[2].innerHTML = '92<span class="unit">%</span>';
  cells[3].innerHTML = '14<span class="unit">日</span>';
})();
