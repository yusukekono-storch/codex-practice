import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center bg-gradient-to-br from-earth-green-50 via-earth-beige-50 to-earth-green-100">
        <div className="container-custom text-center">
          <h1 className="mb-6 text-earth-brown-900">
            オーストラリアの自然が育む
            <br />
            プレミアムドッグフード
          </h1>
          <p className="text-xl md:text-2xl text-earth-brown-700 mb-8 max-w-3xl mx-auto">
            Black Hawkは、オーストラリアの豊かな自然の恵みと
            <br className="hidden md:block" />
            科学的知見を融合させた最高品質のドッグフードです
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="btn-primary">
              製品を見る
            </Link>
            <Link href="/story" className="btn-secondary">
              ブランドストーリー
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-earth-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-earth-brown-900">Black Hawkの特徴</h2>
            <p className="text-lg text-earth-brown-600 max-w-2xl mx-auto">
              愛犬の健康と幸せのために、妥協のない品質をお届けします
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Feature 1 */}
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-6 bg-earth-green-100 rounded-full flex items-center justify-center group-hover:bg-earth-green-200 transition-colors">
                <svg
                  className="w-10 h-10 text-earth-green-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-4 text-earth-brown-800">厳選された原材料</h3>
              <p className="text-earth-brown-600 leading-relaxed">
                オーストラリア産の高品質な肉類を主原料とし、
                穀物不使用のレシピで消化に優しい栄養を提供します。
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-6 bg-earth-beige-100 rounded-full flex items-center justify-center group-hover:bg-earth-beige-200 transition-colors">
                <svg
                  className="w-10 h-10 text-earth-beige-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                  />
                </svg>
              </div>
              <h3 className="mb-4 text-earth-brown-800">科学的な栄養設計</h3>
              <p className="text-earth-brown-600 leading-relaxed">
                獣医師と栄養学者が共同開発した、
                犬種や年齢に最適化された栄養バランスを実現しています。
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-6 bg-earth-green-100 rounded-full flex items-center justify-center group-hover:bg-earth-green-200 transition-colors">
                <svg
                  className="w-10 h-10 text-earth-green-700"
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
              <h3 className="mb-4 text-earth-brown-800">持続可能な生産</h3>
              <p className="text-earth-brown-600 leading-relaxed">
                環境に配慮した持続可能な方法で生産され、
                地球と愛犬の未来を守ります。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Highlight Section */}
      <section className="section-padding bg-gradient-to-br from-earth-beige-50 to-earth-green-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6 text-earth-brown-900">
                愛犬の健康を
                <br />
                第一に考えた製品
              </h2>
              <p className="text-lg text-earth-brown-700 mb-6 leading-relaxed">
                Black Hawkは、30年以上にわたりオーストラリアで愛され続けてきたプレミアムドッグフードブランドです。
                私たちは、愛犬の健康と幸せを最優先に考え、最高品質の原材料と科学的知見に基づいた栄養設計で、
                あなたの大切な家族に最良の食事を提供します。
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-earth-green-600 mr-3 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-earth-brown-800 mb-1">
                      高タンパク・低炭水化物
                    </h4>
                    <p className="text-earth-brown-600">
                      犬本来の食性に合わせた栄養バランス
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-earth-green-600 mr-3 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-earth-brown-800 mb-1">
                      人工添加物不使用
                    </h4>
                    <p className="text-earth-brown-600">
                      保存料、着色料、香料を一切使用していません
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-earth-green-600 mr-3 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-earth-brown-800 mb-1">
                      オメガ3・6脂肪酸配合
                    </h4>
                    <p className="text-earth-brown-600">
                      健康的な皮膚と美しい被毛を維持
                    </p>
                  </div>
                </div>
              </div>
              <Link href="/products" className="btn-primary inline-block">
                全製品を見る
              </Link>
            </div>
            <div className="relative h-96 lg:h-full min-h-[400px] bg-gradient-to-br from-earth-green-200 to-earth-beige-200 rounded-2xl shadow-xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-earth-brown-400 text-6xl">🐕</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-earth-green-700 text-white">
        <div className="container-custom text-center">
          <h2 className="mb-6">愛犬のために、最高の選択を</h2>
          <p className="text-xl mb-8 text-earth-green-100 max-w-2xl mx-auto">
            Black Hawkは、あなたの大切な家族である愛犬の健康と幸せを、
            オーストラリアの自然の恵みでサポートします。
          </p>
          <Link
            href="/story"
            className="inline-block px-8 py-3 bg-white text-earth-green-700 rounded-full font-semibold hover:bg-earth-beige-50 transition-colors duration-300"
          >
            私たちのストーリーを読む
          </Link>
        </div>
      </section>
    </div>
  );
}
