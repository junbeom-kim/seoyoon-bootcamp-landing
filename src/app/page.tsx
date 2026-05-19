const curriculum = [
  {
    week: "WEEK 01",
    title: "내 계정 진단 + 콘셉트 설계",
    points: [
      "현재 계정 데이터 진단 시트 작성",
      "타겟 페르소나 정의 워크북",
      "5초 안에 팔로우 누르게 만드는 프로필 공식",
    ],
  },
  {
    week: "WEEK 02",
    title: "콘텐츠 IP 만들기",
    points: [
      "내 콘텐츠 IP 3축 결정",
      "포맷 가설 5개 → 검증 → 1개 선정",
      "썸네일 글자 8가지 공식",
    ],
  },
  {
    week: "WEEK 03",
    title: "릴스 알고리즘 해킹",
    points: [
      "후크 0.7초 안에 결정짓는 4가지 패턴",
      "릴스 도달률 분석 → 황금 비율 찾기",
      "주간 콘텐츠 캘린더 자동화 템플릿",
    ],
  },
  {
    week: "WEEK 04",
    title: "팔로워 → 진성 팬 전환",
    points: [
      "DM 자동 응답 시퀀스 설계",
      "스토리·라이브 핵심 활용법",
      "댓글로 관계 만드는 8가지 트리거",
    ],
  },
  {
    week: "WEEK 05",
    title: "수익 모델 붙이기",
    points: [
      "DM 한 통으로 시작하는 1:1 코칭 판매",
      "PDF·노션 디지털 상품 7일 안에 만들기",
      "협찬·광고 단가 산정법",
    ],
  },
  {
    week: "WEEK 06",
    title: "스케일업 시스템",
    points: [
      "주 2시간으로 운영하는 콘텐츠 시스템",
      "AI 도구로 80% 자동화",
      "6개월 후까지의 성장 로드맵",
    ],
  },
];

const proofs = [
  { metric: "70,432", label: "박서윤 본인 팔로워" },
  { metric: "2,341", label: "지난 4기 졸업생" },
  { metric: "94%", label: "1만 팔로워 달성률" },
  { metric: "32일", label: "평균 첫 광고 협찬 수신" },
];

const testimonials = [
  {
    handle: "@dohee_workout",
    before: 312,
    after: 14820,
    quote:
      "3년간 못 넘은 1만의 벽을 6주 만에 부쉈어요. 콘텐츠 IP 정의 워크북이 진짜 게임체인저였습니다.",
  },
  {
    handle: "@cafe_unknown",
    before: 87,
    after: 11203,
    quote:
      "동네 카페 계정이었는데, 광고 협찬 문의가 매주 2~3건씩 와요. 본업 매출도 늘었습니다.",
  },
  {
    handle: "@minji_codes",
    before: 1402,
    after: 23105,
    quote:
      "감으로 하던 콘텐츠 제작이 이제 시스템이에요. 주 2시간으로 운영 중인데 팔로워는 계속 늘어납니다.",
  },
];

const faqs = [
  {
    q: "수업은 어떻게 진행되나요?",
    a: "매주 60분 라이브 강의 + 주간 과제 + 단톡방 피드백. 라이브 못 들으셔도 다시보기 제공됩니다.",
  },
  {
    q: "이미 1만 명 이상인데도 도움이 될까요?",
    a: "WEEK 4~6 (전환·수익화·시스템화) 위주로 활용하시면 됩니다. 별도 상담 후 1:1 트랙도 가능합니다.",
  },
  {
    q: "환불 정책은요?",
    a: "WEEK 1 완료 전까지 100% 환불. 이후엔 진도율에 따른 부분 환불입니다.",
  },
  {
    q: "본업이 있어도 따라갈 수 있을까요?",
    a: "주당 4~6시간 투자 기준으로 설계되어 있습니다. 4기 졸업생의 73%가 본업 병행자였습니다.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Background gradient blobs */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden -z-10"
      >
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#A259FF]/20 blur-[120px]" />
        <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full bg-[#3EEEFF]/15 blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] rounded-full bg-[#C9FF3E]/10 blur-[120px]" />
      </div>

      {/* Sticky banner */}
      <div className="bg-[#C9FF3E] text-[#0A0A0F] py-2 text-center text-xs md:text-sm font-semibold tracking-wide">
        🔥 6기 얼리버드 마감 D-3 · 선착순 30명
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0F]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="font-black text-lg tracking-tight">
            <span className="gradient-text">0→10K</span>
            <span className="text-white/40 text-xs ml-2">by 박서윤</span>
          </a>
          <nav className="hidden md:flex gap-7 text-sm text-white/70">
            <a href="#curriculum" className="hover:text-white">커리큘럼</a>
            <a href="#proof" className="hover:text-white">성과</a>
            <a href="#pricing" className="hover:text-white">수강료</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <a
            href="#pricing"
            className="text-xs md:text-sm bg-white text-[#0A0A0F] px-4 py-2 rounded-full font-semibold hover:bg-[#C9FF3E] transition-colors"
          >
            지금 신청
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-24 pb-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.02] text-xs text-white/70 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9FF3E] pulse" />
            6기 모집 중 · 총 4,341명이 거쳐간 부트캠프
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight mb-8">
            감 잡지 말고
            <br />
            <span className="gradient-text glow-electric">
              시스템으로 키워라.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/65 leading-relaxed max-w-2xl mx-auto mb-12">
            0에서 1만 팔로워까지 6주.
            <br className="hidden md:block" />
            7만 팔로워 박서윤이 직접 알려주는 인스타 성장 시스템.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <a
              href="#pricing"
              className="group bg-[#C9FF3E] text-[#0A0A0F] px-8 py-4 rounded-full text-sm font-bold tracking-wide hover:scale-[1.03] transition-transform"
            >
              6기 얼리버드 신청 →
            </a>
            <a
              href="#curriculum"
              className="border border-white/20 text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-white/5 transition-colors"
            >
              커리큘럼 자세히
            </a>
          </div>
          <p className="text-xs text-white/40">
            7일 전액 환불 보장 · 무이자 3개월 결제 가능
          </p>
        </div>
      </section>

      {/* PROOF METRICS */}
      <section id="proof" className="px-6 py-20 border-y border-white/5 bg-white/[0.015]">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs tracking-[0.3em] text-white/40 mb-3 uppercase">
            By the numbers
          </p>
          <h2 className="text-center text-2xl md:text-3xl font-bold mb-12">
            숫자가 증명합니다.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {proofs.map((p) => (
              <div
                key={p.label}
                className="text-center p-6 rounded-2xl border border-white/10 bg-white/[0.02]"
              >
                <p className="text-3xl md:text-4xl font-black gradient-text mb-2">
                  {p.metric}
                </p>
                <p className="text-xs text-white/55 leading-relaxed">{p.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section id="curriculum" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs tracking-[0.3em] text-[#C9FF3E] mb-3 uppercase">
            6-Week Roadmap
          </p>
          <h2 className="text-center text-3xl md:text-5xl font-black mb-4 leading-tight">
            6주가 끝나면,
            <br />
            <span className="gradient-text">계정도, 너도 다르다.</span>
          </h2>
          <p className="text-center text-white/55 mb-16 max-w-xl mx-auto">
            한 주씩 따라가기만 하면 됩니다. 추측 없이, 데이터 위에서.
          </p>
          <div className="space-y-4">
            {curriculum.map((w, i) => (
              <div
                key={w.week}
                className="gradient-border rounded-2xl p-6 md:p-8 hover:scale-[1.01] transition-transform"
              >
                <div className="grid md:grid-cols-[140px_1fr] gap-4 md:gap-8">
                  <div>
                    <p className="text-xs tracking-widest text-[#C9FF3E] mb-2">
                      {w.week}
                    </p>
                    <p className="text-white/30 text-xs">
                      {i === 0 && "기반 다지기"}
                      {i === 1 && "콘텐츠 정의"}
                      {i === 2 && "성장 가속"}
                      {i === 3 && "관계 깊이"}
                      {i === 4 && "수익화"}
                      {i === 5 && "시스템화"}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold mb-4">
                      {w.title}
                    </h3>
                    <ul className="space-y-2">
                      {w.points.map((pt) => (
                        <li
                          key={pt}
                          className="text-sm text-white/70 flex gap-3 items-start"
                        >
                          <span className="text-[#C9FF3E] mt-1">→</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-white/[0.015] border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs tracking-[0.3em] text-white/40 mb-3 uppercase">
            Before / After
          </p>
          <h2 className="text-center text-3xl md:text-4xl font-black mb-16">
            졸업생들의 진짜 결과
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.handle}
                className="border border-white/10 rounded-2xl p-6 bg-[#15151C]/40"
              >
                <p className="font-mono text-sm text-white/60 mb-4">
                  {t.handle}
                </p>
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-xs text-white/40">Before</span>
                  <span className="text-white/60 font-bold">
                    {t.before.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-baseline gap-3 mb-5">
                  <span className="text-xs text-[#C9FF3E]">After</span>
                  <span className="gradient-text text-2xl font-black">
                    {t.after.toLocaleString()}
                  </span>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-xs tracking-[0.3em] text-[#C9FF3E] mb-3 uppercase">
            6기 모집
          </p>
          <h2 className="text-center text-3xl md:text-5xl font-black mb-4">
            지금 신청하면
          </h2>
          <p className="text-center text-white/55 mb-12">
            얼리버드 마감까지 <span className="text-[#C9FF3E] font-bold">D-3</span>
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-white/10 rounded-3xl p-8">
              <p className="text-xs tracking-widest text-white/40 mb-2">
                STANDARD
              </p>
              <h3 className="text-2xl font-bold mb-4">6주 부트캠프</h3>
              <p className="text-4xl font-black mb-2">990,000원</p>
              <p className="text-sm text-white/40 line-through mb-6">
                정상가 1,490,000원
              </p>
              <ul className="space-y-3 text-sm text-white/70 mb-8">
                <li className="flex gap-2"><span className="text-[#C9FF3E]">✓</span>주 1회 라이브 강의 6회</li>
                <li className="flex gap-2"><span className="text-[#C9FF3E]">✓</span>다시보기 평생 제공</li>
                <li className="flex gap-2"><span className="text-[#C9FF3E]">✓</span>주간 과제 + 단톡방 피드백</li>
                <li className="flex gap-2"><span className="text-[#C9FF3E]">✓</span>워크북·템플릿 18종</li>
              </ul>
              <a
                href="#"
                className="block text-center border border-white/20 text-white py-4 rounded-full text-sm font-semibold hover:bg-white/5"
              >
                Standard 신청
              </a>
            </div>
            <div className="gradient-border rounded-3xl p-8 relative">
              <div className="absolute -top-3 left-8 bg-[#C9FF3E] text-[#0A0A0F] px-3 py-1 rounded-full text-xs font-bold">
                BEST CHOICE
              </div>
              <p className="text-xs tracking-widest text-[#C9FF3E] mb-2">
                PREMIUM
              </p>
              <h3 className="text-2xl font-bold mb-4">1:1 멘토링 패키지</h3>
              <p className="text-4xl font-black mb-2 gradient-text">
                1,990,000원
              </p>
              <p className="text-sm text-white/40 line-through mb-6">
                정상가 2,990,000원
              </p>
              <ul className="space-y-3 text-sm text-white/80 mb-8">
                <li className="flex gap-2"><span className="text-[#C9FF3E]">✓</span>Standard 전체 포함</li>
                <li className="flex gap-2"><span className="text-[#C9FF3E]">✓</span>박서윤 1:1 멘토링 6회</li>
                <li className="flex gap-2"><span className="text-[#C9FF3E]">✓</span>내 계정 직접 컨설팅</li>
                <li className="flex gap-2"><span className="text-[#C9FF3E]">✓</span>수익화 시 90일 사후관리</li>
              </ul>
              <a
                href="#"
                className="block text-center bg-[#C9FF3E] text-[#0A0A0F] py-4 rounded-full text-sm font-bold hover:scale-[1.02] transition-transform"
              >
                Premium 신청
              </a>
            </div>
          </div>
          <p className="text-center text-xs text-white/40 mt-8">
            7일 전액 환불 · 무이자 3개월 결제 가능 · 사업자 비용 처리 가능
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-xs tracking-[0.3em] text-white/40 mb-3 uppercase">
            FAQ
          </p>
          <h2 className="text-center text-3xl md:text-4xl font-black mb-12">
            자주 묻는 질문
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group border border-white/10 rounded-xl px-6 py-5 hover:border-white/20"
              >
                <summary className="cursor-pointer font-semibold flex justify-between items-center text-sm md:text-base">
                  {f.q}
                  <span className="text-[#C9FF3E] group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm text-white/65 leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
            다음 6주, <br className="md:hidden" />
            <span className="gradient-text">달라진 너를 만나라.</span>
          </h2>
          <p className="text-white/60 mb-12 max-w-xl mx-auto">
            6기 신청 마감 후 다음 기수는 3개월 뒤입니다.
          </p>
          <a
            href="#pricing"
            className="inline-block bg-[#C9FF3E] text-[#0A0A0F] px-10 py-5 rounded-full font-bold tracking-wide hover:scale-[1.05] transition-transform"
          >
            6기 신청하기 →
          </a>
        </div>
      </section>

      <footer className="border-t border-white/5 py-10 px-6 text-xs text-white/40">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <p>© 2026 박서윤 부트캠프. All rights reserved.</p>
          <p>사업자등록번호 000-00-00000 · 통신판매업신고 0000-서울-0000</p>
        </div>
      </footer>
    </main>
  );
}
