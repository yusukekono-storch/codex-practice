#!/usr/bin/env python3
"""
請求書PDF整理スクリプト
ダウンロードフォルダ内のPDF請求書をメーカー別にフォルダ分けします。

使用方法:
    python organize_invoices.py

必要なライブラリ:
    pip install pdfplumber
"""

import os
import re
import shutil
from pathlib import Path

try:
    import pdfplumber
except ImportError:
    print("pdfplumberがインストールされていません。")
    print("以下のコマンドでインストールしてください:")
    print("    pip install pdfplumber")
    exit(1)


# 設定
DOWNLOADS_FOLDER = Path(r"C:\Users\yusuk\Downloads")
OUTPUT_FOLDER = Path(r"C:\Users\yusuk\Downloads\請求書")


def sanitize_folder_name(name):
    """会社名をWindowsで安全なフォルダ名に正規化する"""
    if not name:
        return None

    # 改行・制御文字をスペースに置換
    name = re.sub(r'[\r\n\t\x00-\x1f\x7f]', ' ', name)

    # Windowsの禁止文字を除去
    name = re.sub(r'[<>:"/\\|?*]', '', name)

    # 連続する空白を1つにまとめる
    name = re.sub(r'\s+', ' ', name)

    # 前後の空白をトリム
    name = name.strip()

    # 空文字列になった場合はNoneを返す
    return name if name else None


def extract_company_name(pdf_path):
    """PDFから会社名（メーカー名）を抽出する"""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            if len(pdf.pages) == 0:
                return None

            # 最初のページからテキストを抽出
            first_page = pdf.pages[0]
            text = first_page.extract_text() or ""

            # 会社名のパターンを検索
            # 「株式会社〇〇」「〇〇株式会社」「有限会社〇〇」「合同会社〇〇」など
            patterns = [
                r'株式会社[^\s\n　]{1,20}',
                r'[^\s\n　]{1,20}株式会社',
                r'有限会社[^\s\n　]{1,20}',
                r'[^\s\n　]{1,20}有限会社',
                r'合同会社[^\s\n　]{1,20}',
                r'[^\s\n　]{1,20}合同会社',
                r'[A-Z][A-Za-z\s]{2,30}(?:Inc\.|Corp\.|Ltd\.|LLC|Co\.,?\s*Ltd\.?)',
            ]

            for pattern in patterns:
                matches = re.findall(pattern, text)
                if matches:
                    # 最初に見つかった会社名を返す（通常は発行元）
                    company = matches[0].strip()
                    # Windowsで安全なフォルダ名に正規化
                    company = sanitize_folder_name(company)
                    return company

            return None
    except Exception as e:
        print(f"  エラー: {pdf_path.name} の読み取りに失敗しました: {e}")
        return None


def is_invoice_pdf(pdf_path):
    """PDFが請求書かどうかを判定する"""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            if len(pdf.pages) == 0:
                return False

            text = pdf.pages[0].extract_text() or ""

            # 請求書関連のキーワードを検索
            invoice_keywords = [
                '請求書', '御請求書', 'ご請求書', '請求明細',
                'INVOICE', 'Invoice', '納品書', '御見積書',
                '支払', '合計金額', '振込先', '銀行口座'
            ]

            for keyword in invoice_keywords:
                if keyword in text:
                    return True

            return False
    except:
        return False


def preview_pdfs(pdf_files):
    """PDFファイルのプレビューを表示し、ユーザーに確認する"""
    print("\n" + "=" * 60)
    print("ダウンロードフォルダ内のPDFファイル一覧")
    print("=" * 60)

    results = []

    for i, pdf_path in enumerate(pdf_files, 1):
        company = extract_company_name(pdf_path)
        is_invoice = is_invoice_pdf(pdf_path)

        status = "✓ 請求書" if is_invoice else "？ 不明"
        company_display = company if company else "（会社名不明）"

        print(f"\n{i}. {pdf_path.name}")
        print(f"   状態: {status}")
        print(f"   検出されたメーカー: {company_display}")

        results.append({
            'path': pdf_path,
            'company': company,
            'is_invoice': is_invoice
        })

    return results


def organize_invoices(results, include_unknown=False):
    """請求書をメーカー別フォルダに整理する"""

    # 出力フォルダを作成
    OUTPUT_FOLDER.mkdir(parents=True, exist_ok=True)

    moved_count = 0
    skipped_count = 0

    print("\n" + "=" * 60)
    print("ファイル整理中...")
    print("=" * 60)

    for result in results:
        pdf_path = result['path']
        company = result['company']
        is_invoice = result['is_invoice']

        # 請求書でないファイルはスキップ（オプションで含める）
        if not is_invoice and not include_unknown:
            print(f"スキップ: {pdf_path.name} (請求書ではない可能性)")
            skipped_count += 1
            continue

        # メーカー名が不明な場合は「その他」フォルダへ
        folder_name = company if company else "その他"

        # メーカー別フォルダを作成
        maker_folder = OUTPUT_FOLDER / folder_name
        maker_folder.mkdir(parents=True, exist_ok=True)

        # ファイルを移動（同名ファイルがある場合はリネーム）
        dest_path = maker_folder / pdf_path.name
        if dest_path.exists():
            base = pdf_path.stem
            ext = pdf_path.suffix
            counter = 1
            while dest_path.exists():
                dest_path = maker_folder / f"{base}_{counter}{ext}"
                counter += 1

        try:
            shutil.move(str(pdf_path), str(dest_path))
            print(f"移動: {pdf_path.name} → {folder_name}/")
            moved_count += 1
        except Exception as e:
            print(f"エラー: {pdf_path.name} の移動に失敗しました: {e}")
            skipped_count += 1

    return moved_count, skipped_count


def main():
    print("=" * 60)
    print("請求書PDF整理スクリプト")
    print("=" * 60)
    print(f"\n検索フォルダ: {DOWNLOADS_FOLDER}")
    print(f"出力フォルダ: {OUTPUT_FOLDER}")

    # ダウンロードフォルダの存在確認
    if not DOWNLOADS_FOLDER.exists():
        print(f"\nエラー: ダウンロードフォルダが見つかりません: {DOWNLOADS_FOLDER}")
        return

    # PDFファイルを検索
    pdf_files = list(DOWNLOADS_FOLDER.glob("*.pdf"))

    if not pdf_files:
        print("\nダウンロードフォルダにPDFファイルが見つかりませんでした。")
        return

    print(f"\n{len(pdf_files)}個のPDFファイルが見つかりました。")

    # プレビュー表示
    results = preview_pdfs(pdf_files)

    # ユーザー確認
    print("\n" + "=" * 60)
    print("オプション:")
    print("  1. 請求書と判定されたファイルのみ整理する")
    print("  2. すべてのPDFファイルを整理する")
    print("  3. キャンセル")
    print("=" * 60)

    while True:
        choice = input("\n選択してください (1/2/3): ").strip()
        if choice in ['1', '2', '3']:
            break
        print("1、2、または3を入力してください。")

    if choice == '3':
        print("\nキャンセルしました。")
        return

    include_unknown = (choice == '2')

    # 整理実行
    moved, skipped = organize_invoices(results, include_unknown)

    # 結果表示
    print("\n" + "=" * 60)
    print("整理完了!")
    print("=" * 60)
    print(f"移動したファイル: {moved}個")
    print(f"スキップしたファイル: {skipped}個")
    print(f"\n整理されたファイルは以下のフォルダにあります:")
    print(f"  {OUTPUT_FOLDER}")

    # 作成されたフォルダ一覧を表示
    if OUTPUT_FOLDER.exists():
        folders = [f for f in OUTPUT_FOLDER.iterdir() if f.is_dir()]
        if folders:
            print("\n作成されたメーカーフォルダ:")
            for folder in sorted(folders):
                file_count = len(list(folder.glob("*.pdf")))
                print(f"  - {folder.name}/ ({file_count}ファイル)")


if __name__ == "__main__":
    main()
