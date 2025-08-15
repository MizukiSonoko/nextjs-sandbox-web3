'use client'

import { useAccount, useBalance, useChainId, useChains } from 'wagmi'
import { formatEther } from 'viem'

export function WalletInfo() {
  const { address, isConnected, connector } = useAccount()
  const chainId = useChainId()
  const chains = useChains()
  const { data: balance } = useBalance({ address })

  if (!isConnected) {
    return (
      <div className="text-gray-500 dark:text-gray-400">
        <p>ウォレットが接続されていません</p>
      </div>
    )
  }

  const currentChain = chains.find(chain => chain.id === chainId)

  return (
    <div className="space-y-4">
      <div className="border-b pb-4">
        <h3 className="font-semibold text-lg mb-2">接続状態</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">ステータス:</span>
            <span className="font-medium text-green-600">接続済み</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">コネクター:</span>
            <span className="font-medium">{connector?.name}</span>
          </div>
        </div>
      </div>

      <div className="border-b pb-4">
        <h3 className="font-semibold text-lg mb-2">アカウント情報</h3>
        <div className="space-y-2 text-sm">
          <div>
            <span className="text-gray-600 dark:text-gray-400">アドレス:</span>
            <p className="font-mono text-xs mt-1 break-all">{address}</p>
          </div>
          {balance && (
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">残高:</span>
              <span className="font-medium">
                {parseFloat(formatEther(balance.value)).toFixed(4)} {balance.symbol}
              </span>
            </div>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-lg mb-2">ネットワーク情報</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">現在のチェーン:</span>
            <span className="font-medium">{currentChain?.name || 'Unknown'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">チェーンID:</span>
            <span className="font-medium">{chainId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">通貨:</span>
            <span className="font-medium">{currentChain?.nativeCurrency?.symbol}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-700 rounded text-xs">
        <p className="font-semibold mb-1">デバッグ情報:</p>
        <pre className="overflow-x-auto">
{JSON.stringify({
  connector: connector?.id,
  chainId,
  address,
  balance: balance ? formatEther(balance.value) : null
}, null, 2)}
        </pre>
      </div>
    </div>
  )
}