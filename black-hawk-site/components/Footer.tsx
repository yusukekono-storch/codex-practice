import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-earth-brown-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">BLACK HAWK</h3>
            <p className="text-earth-beige-200 leading-relaxed">
              オーストラリア生まれのプレミアムドッグフード。
              自然の恵みと科学的知見を融合させた最高品質の栄養を愛犬に。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">クイックリンク</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-earth-beige-200 hover:text-white transition-colors"
                >
                  ホーム
                </Link>
              </li>
              <li>
                <Link
                  href="/story"
                  className="text-earth-beige-200 hover:text-white transition-colors"
                >
                  ブランドストーリー
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-earth-beige-200 hover:text-white transition-colors"
                >
                  製品ラインナップ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="text-lg font-semibold mb-4">お問い合わせ</h4>
            <p className="text-earth-beige-200 leading-relaxed">
              製品に関するご質問やお問い合わせは、
              お気軽にご連絡ください。
            </p>
          </div>
        </div>

        <div className="border-t border-earth-brown-700 mt-8 pt-8 text-center text-earth-beige-300">
          <p>&copy; 2024 Black Hawk. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
