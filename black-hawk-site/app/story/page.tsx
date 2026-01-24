import Link from 'next/link';

export default function StoryPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center bg-gradient-to-br from-earth-brown-800 to-earth-green-800 text-white">
        <div className="container-custom text-center">
          <h1 className="mb-6">ブランドストーリー</h1>
          <p className="text-xl md:text-2xl text-earth-beige-100 max-w-3xl mx-auto">
            オーストラリアの大地が育んだ、愛犬のための物語
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-8 text-earth-brown-900 text-center">
              Black Hawkの始まり
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-earth-brown-700 leading-relaxed mb-6">
                1990年代初頭、オーストラリアの広大な大地で、一人の獣医師が愛犬の健康について深く考えていました。
                当時、市場に出回っていたドッグフードの多くは、犬本来の栄養ニーズを満たしていないと感じていたのです。
              </p>
              <p className="text-earth-brown-700 leading-relaxed mb-6">
                そこで彼は、オーストラリアの豊かな自然の恵みと最新の栄養学の知見を組み合わせることで、
                真に愛犬の健康を考えたドッグフードを作ることを決意しました。
                これが、Black Hawkの誕生の瞬間でした。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-earth-beige-50">
        <div className="container-custom">
          <h2 className="mb-12 text-earth-brown-900 text-center">
            私たちの価値観
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Value 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-earth-green-100 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-earth-green-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-earth-brown-800">
                愛犬への愛情
              </h3>
              <p className="text-earth-brown-600 leading-relaxed">
                すべての製品開発の中心には、愛犬への深い愛情があります。
                私たちは、あなたの大切な家族が健康で幸せな生活を送れるよう、
                最高品質の製品を提供することに全力を注いでいます。
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-earth-beige-100 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-earth-beige-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-earth-brown-800">
                品質への妥協なき追求
              </h3>
              <p className="text-earth-brown-600 leading-relaxed">
                原材料の選定から製造プロセスまで、すべての段階で厳格な品質管理を実施。
                オーストラリアの厳しい品質基準をクリアした製品のみを、
                お客様にお届けしています。
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-earth-green-100 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-earth-green-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-earth-brown-800">
                科学に基づいた栄養設計
              </h3>
              <p className="text-earth-brown-600 leading-relaxed">
                獣医師、栄養学者、動物行動学者からなる専門チームが、
                最新の科学的知見に基づいて製品を開発。
                犬種、年齢、活動量に応じた最適な栄養バランスを実現しています。
              </p>
            </div>

            {/* Value 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-earth-beige-100 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-earth-beige-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-earth-brown-800">
                環境への責任
              </h3>
              <p className="text-earth-brown-600 leading-relaxed">
                オーストラリアの美しい自然を次世代に残すため、
                持続可能な原材料調達と環境に配慮した製造プロセスを実践。
                地球と愛犬、両方の未来を大切にしています。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Australian Heritage */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative h-96 bg-gradient-to-br from-earth-green-300 to-earth-beige-300 rounded-2xl shadow-xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-earth-brown-400 text-6xl">🦘</div>
              </div>
            </div>
            <div>
              <h2 className="mb-6 text-earth-brown-900">
                オーストラリアの恵み
              </h2>
              <p className="text-lg text-earth-brown-700 mb-6 leading-relaxed">
                オーストラリアは、世界でも有数の自然豊かな国として知られています。
                広大な牧草地で育つ健康な家畜、清浄な海域で獲れる新鮮な魚介類、
                そして多様な気候が育む豊富な農作物。
              </p>
              <p className="text-lg text-earth-brown-700 mb-6 leading-relaxed">
                Black Hawkは、このオーストラリアの恵みを最大限に活かし、
                厳選された地元産の原材料を使用しています。
                私たちの製品は、オーストラリアの大地が育んだ、
                自然の力そのものなのです。
              </p>
              <div className="bg-earth-green-50 p-6 rounded-xl">
                <h4 className="font-semibold text-earth-brown-800 mb-3">
                  オーストラリア産原材料へのこだわり
                </h4>
                <ul className="space-y-2 text-earth-brown-700">
                  <li className="flex items-start">
                    <span className="text-earth-green-600 mr-2">•</span>
                    放牧育ちのラム肉（ビタミンB群、亜鉛が豊富）
                  </li>
                  <li className="flex items-start">
                    <span className="text-earth-green-600 mr-2">•</span>
                    タスマニア産サーモン（オメガ3脂肪酸が豊富）
                  </li>
                  <li className="flex items-start">
                    <span className="text-earth-green-600 mr-2">•</span>
                    オーストラリア産カンガルー肉（低脂肪・高タンパク）
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-gradient-to-br from-earth-green-50 to-earth-beige-50">
        <div className="container-custom">
          <h2 className="mb-12 text-earth-brown-900 text-center">
            Black Hawkの歩み
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Timeline Item 1 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-earth-green-700">1990年代</span>
              </div>
              <div className="flex-grow border-l-4 border-earth-green-600 pl-6 pb-8">
                <h3 className="text-xl font-bold text-earth-brown-800 mb-2">
                  ブランド創設
                </h3>
                <p className="text-earth-brown-600 leading-relaxed">
                  オーストラリアで、獣医師の情熱から始まったBlack Hawk。
                  愛犬の真の健康を追求する旅が始まりました。
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-earth-green-700">2000年代</span>
              </div>
              <div className="flex-grow border-l-4 border-earth-green-600 pl-6 pb-8">
                <h3 className="text-xl font-bold text-earth-brown-800 mb-2">
                  製品ラインの拡充
                </h3>
                <p className="text-earth-brown-600 leading-relaxed">
                  犬種や年齢に応じた多様な製品ラインを開発。
                  すべての愛犬に最適な栄養を提供できる体制を確立しました。
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-earth-green-700">2010年代</span>
              </div>
              <div className="flex-grow border-l-4 border-earth-green-600 pl-6 pb-8">
                <h3 className="text-xl font-bold text-earth-brown-800 mb-2">
                  グローバル展開
                </h3>
                <p className="text-earth-brown-600 leading-relaxed">
                  オーストラリアを超え、世界中の愛犬家に支持されるブランドへと成長。
                  各国の愛犬たちの健康をサポートしています。
                </p>
              </div>
            </div>

            {/* Timeline Item 4 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-24 text-right">
                <span className="text-2xl font-bold text-earth-green-700">2020年代</span>
              </div>
              <div className="flex-grow border-l-4 border-earth-green-600 pl-6">
                <h3 className="text-xl font-bold text-earth-brown-800 mb-2">
                  日本市場への本格参入
                </h3>
                <p className="text-earth-brown-600 leading-relaxed">
                  日本の愛犬家の皆様に、オーストラリアの自然の恵みと
                  最高品質の栄養をお届けする新しい章が始まりました。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-earth-brown-900 text-white">
        <div className="container-custom text-center">
          <h2 className="mb-6">愛犬との素晴らしい毎日を</h2>
          <p className="text-xl mb-8 text-earth-beige-200 max-w-2xl mx-auto">
            30年以上の歴史と信頼に裏打ちされた、
            Black Hawkの製品で愛犬の健康をサポートしませんか。
          </p>
          <Link
            href="/products"
            className="inline-block px-8 py-3 bg-earth-green-600 text-white rounded-full font-semibold hover:bg-earth-green-700 transition-colors duration-300"
          >
            製品ラインナップを見る
          </Link>
        </div>
      </section>
    </div>
  );
}
