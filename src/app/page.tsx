import { WalletConnect } from "@/components/WalletConnect";
import { WalletInfo } from "@/components/WalletInfo";
import { NetworkSwitcher } from "@/components/NetworkSwitcher";
import { TransactionTest } from "@/components/TransactionTest";
import { SignatureTest } from "@/components/SignatureTest";

export default function Home() {
  return (
    <div className="min-h-screen p-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-center mb-2">Web3 Wallet デバッグページ</h1>
          <p className="text-center text-gray-600 dark:text-gray-400">
            ウォレット接続の動作確認とデバッグ用ページ
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">ウォレット接続</h2>
              <WalletConnect />
            </section>

            <section className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">ネットワーク設定</h2>
              <NetworkSwitcher />
            </section>

            <section className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">接続情報</h2>
              <WalletInfo />
            </section>
          </div>

          <div className="space-y-6">
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">署名テスト</h2>
              <SignatureTest />
            </section>

            <section className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">トランザクションテスト</h2>
              <TransactionTest />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}