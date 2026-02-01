# WebAR VRM Viewer

WebXR Device APIとThree.jsを使用して、VRMモデルを現実世界の平面上に配置・表示するReactアプリケーションです。

## 特徴

- WebXRによるARビュー
- VRMモデルの読み込みと表示
- Hit Testによる平面検出
- タップでVRMモデルを配置
- 複数モデルの配置に対応

## 技術スタック

- **フレームワーク**: React 18 + TypeScript
- **ビルドツール**: Vite（HTTPS対応）
- **3D/XR**: Three.js + @react-three/fiber + @react-three/xr
- **VRM**: @pixiv/three-vrm v3

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーを起動（HTTPS）
npm run dev

# テストを実行
npm test

# ビルド
npm run build
```

## 📱 スマホでの開発

開発中のアプリをスマートフォンで確認する方法:

### クイックスタート（QRコード使用）

1. 開発サーバーを起動:
   ```bash
   npm run dev
   ```

2. ターミナルに表示されるQRコードをスマホのカメラでスキャン

3. 表示されたURLをタップしてアクセス

4. SSL証明書の警告が表示されたら「詳細設定」→「このサイトにアクセスする」で承認

### 詳細な手順

スマホでのアクセス方法、トラブルシューティング、デバッグ方法などの詳細は、[モバイル開発ガイド](docs/MOBILE_DEVELOPMENT.md)をご覧ください。

**注意事項**:
- PC とスマホは同じWi-Fiネットワークに接続してください
- Android Chrome 79以降が必要です（iOSのSafariは現在WebXR非対応）
- 初回アクセス時は自己署名証明書の警告が表示されますが、開発環境では正常です

## 使い方

1. VRMモデルを `public/models/model.vrm` に配置、またはアプリからファイルを選択
2. AndroidスマートフォンのChromeでアクセス（同一ネットワーク内）
3. 「ARを開始」をタップ
4. カメラで平面を検出（緑色のレティクルが表示されます）
5. 「配置」をタップしてVRMモデルを配置
6. 必要に応じて複数のモデルを配置可能

## 対応デバイス

| プラットフォーム | 対応状況 |
|-----------------|---------|
| Android Chrome | ✅ 完全対応 |
| Meta Quest Browser | ✅ 対応 |
| iOS Safari | ❌ 非対応（WebXR未サポート） |

## 必須要件

- **HTTPS**: WebXRはSecure Contextでのみ動作します
- **カメラ権限**: ARセッション開始時に必要です

## プロジェクト構造

```
xR-SNS/
├── public/
│   └── models/           # VRMモデル格納
├── src/
│   ├── components/
│   │   ├── ar/           # AR関連（ARScene, HitTestReticle）
│   │   ├── vrm/          # VRM関連（VRMModel）
│   │   └── ui/           # UI（StartARButton, LoadingOverlay, AROverlay）
│   ├── hooks/
│   │   ├── useVRM.ts           # VRM読み込み
│   │   ├── useHitTestPlacement.ts  # 平面検出・配置
│   │   └── useDeviceSupport.ts     # デバイス対応チェック
│   ├── stores/
│   │   └── xrStore.ts    # XRセッション管理
│   ├── App.tsx
│   └── main.tsx
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## 将来の拡張予定

- **アニメーション機能**: アイドルアニメーション（まばたき、揺れなど）
- **表情・ポーズ変更**: UIからVRMの表情やポーズを変更できる機能
- **マルチプレイヤー**: 複数ユーザーでの共有AR体験

## VRMモデルについて

VRMファイルはユーザーが用意する必要があります。以下の方法で利用できます：

1. `public/models/` ディレクトリに `model.vrm` として配置
2. アプリのUIからファイルを選択してアップロード

VRMモデルは[VRoid Studio](https://vroid.com/studio)などで作成できます。

## 開発

```bash
# 開発サーバー起動
npm run dev

# テスト
npm test

# テスト（監視モード）
npm test -- --watch

# ビルド
npm run build

# プレビュー
npm run preview
```

## ライセンス

MIT
