export default function ProductsPage() {
  const products = [
    {
      id: 1,
      name: 'ラム&ライス',
      category: 'アダルト',
      description: 'オーストラリア産ラム肉を主原料とした、成犬用プレミアムドライフード',
      features: [
        '高品質なラム肉を使用',
        '消化に優しいライス配合',
        'オメガ3・6脂肪酸で健康な皮膚と被毛を維持',
        '関節の健康をサポートするグルコサミン配合',
      ],
      protein: '23%以上',
      fat: '13%以上',
      emoji: '🥩',
    },
    {
      id: 2,
      name: 'サーモン&ライス',
      category: 'アダルト',
      description: 'タスマニア産サーモンを使用した、皮膚・被毛の健康に特化したフード',
      features: [
        'タスマニア産サーモン使用',
        '豊富なオメガ3脂肪酸',
        '皮膚の健康をサポート',
        '美しい被毛を維持',
      ],
      protein: '24%以上',
      fat: '14%以上',
      emoji: '🐟',
    },
    {
      id: 3,
      name: 'チキン&ライス',
      category: 'パピー',
      description: '成長期の子犬のための栄養バランスに優れたドライフード',
      features: [
        '高タンパクで成長をサポート',
        'DHA配合で脳の発達を促進',
        'カルシウムとリンの最適なバランス',
        '消化吸収に優れた設計',
      ],
      protein: '28%以上',
      fat: '17%以上',
      emoji: '🐔',
    },
    {
      id: 4,
      name: 'カンガルー',
      category: 'グレインフリー',
      description: '穀物不使用、オーストラリア産カンガルー肉を使用した低アレルゲンフード',
      features: [
        '100%穀物不使用',
        '低脂肪・高タンパクなカンガルー肉',
        '食物アレルギーに配慮',
        '消化器系の健康をサポート',
      ],
      protein: '26%以上',
      fat: '12%以上',
      emoji: '🦘',
    },
    {
      id: 5,
      name: 'シニア',
      category: 'シニア',
      description: '7歳以上の高齢犬の健康維持に特化した栄養設計',
      features: [
        '関節の健康をサポート',
        '適切なカロリー設計',
        '抗酸化成分配合',
        '心臓と腎臓の健康をサポート',
      ],
      protein: '21%以上',
      fat: '10%以上',
      emoji: '🦴',
    },
    {
      id: 6,
      name: 'エアドライ',
      category: 'プレミアム',
      description: '生肉の栄養をそのままに、エアドライ製法で仕上げた最高級フード',
      features: [
        '独自のエアドライ製法',
        '生肉の栄養を最大限保持',
        '高い嗜好性',
        '添加物・保存料不使用',
      ],
      protein: '35%以上',
      fat: '20%以上',
      emoji: '⭐',
    },
  ];

  const categories = ['すべて', 'アダルト', 'パピー', 'シニア', 'グレインフリー', 'プレミアム'];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center bg-gradient-to-br from-earth-green-700 to-earth-beige-700 text-white">
        <div className="container-custom text-center">
          <h1 className="mb-6">製品ラインナップ</h1>
          <p className="text-xl md:text-2xl text-earth-green-100 max-w-3xl mx-auto">
            すべての愛犬に最適な栄養を。豊富な製品ラインナップからお選びください
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b sticky top-20 z-40">
        <div className="container-custom">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  category === 'すべて'
                    ? 'bg-earth-green-600 text-white'
                    : 'bg-earth-beige-100 text-earth-brown-700 hover:bg-earth-beige-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-gradient-to-br from-earth-beige-50 to-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              >
                {/* Product Image Placeholder */}
                <div className="h-64 bg-gradient-to-br from-earth-green-200 to-earth-beige-200 flex items-center justify-center">
                  <div className="text-8xl">{product.emoji}</div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="mb-2">
                    <span className="inline-block px-3 py-1 bg-earth-green-100 text-earth-green-700 text-sm font-semibold rounded-full">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-earth-brown-900 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-earth-brown-600 mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Nutritional Info */}
                  <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-earth-beige-50 rounded-lg">
                    <div>
                      <div className="text-sm text-earth-brown-600">タンパク質</div>
                      <div className="text-lg font-bold text-earth-green-700">
                        {product.protein}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-earth-brown-600">脂肪</div>
                      <div className="text-lg font-bold text-earth-green-700">
                        {product.fat}
                      </div>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-earth-brown-800 mb-3">主な特徴</h4>
                    <ul className="space-y-2">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start text-sm text-earth-brown-600">
                          <svg
                            className="w-5 h-5 text-earth-green-600 mr-2 flex-shrink-0 mt-0.5"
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
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full btn-primary text-center">
                    詳細を見る
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="mb-8 text-earth-brown-900 text-center">
            最適なフードの選び方
          </h2>
          <div className="space-y-6">
            <div className="bg-earth-green-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-earth-brown-800 mb-3">
                年齢で選ぶ
              </h3>
              <p className="text-earth-brown-600 leading-relaxed">
                子犬（パピー）、成犬（アダルト）、高齢犬（シニア）では必要な栄養バランスが異なります。
                愛犬の年齢に合わせて最適なフードをお選びください。
              </p>
            </div>

            <div className="bg-earth-beige-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-earth-brown-800 mb-3">
                健康状態で選ぶ
              </h3>
              <p className="text-earth-brown-600 leading-relaxed">
                食物アレルギーがある場合はグレインフリーやカンガルー肉を、
                皮膚・被毛のケアにはサーモンベースのフードがおすすめです。
              </p>
            </div>

            <div className="bg-earth-green-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-earth-brown-800 mb-3">
                活動量で選ぶ
              </h3>
              <p className="text-earth-brown-600 leading-relaxed">
                活発な愛犬には高タンパク・高カロリーのフードを、
                室内犬や運動量の少ない愛犬には適切なカロリー設計のフードを選びましょう。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-earth-brown-900 text-white">
        <div className="container-custom text-center">
          <h2 className="mb-6">製品についてのご相談</h2>
          <p className="text-xl mb-8 text-earth-beige-200 max-w-2xl mx-auto">
            どの製品が愛犬に最適かお悩みの方は、
            お気軽にお問い合わせください。
            専門スタッフが丁寧にアドバイスいたします。
          </p>
          <button className="inline-block px-8 py-3 bg-earth-green-600 text-white rounded-full font-semibold hover:bg-earth-green-700 transition-colors duration-300">
            お問い合わせ
          </button>
        </div>
      </section>
    </div>
  );
}
