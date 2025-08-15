'use client'

import { useChainId, useSwitchChain } from 'wagmi'

export function NetworkSwitcher() {
  const chainId = useChainId()
  const { chains, switchChain, isPending, error } = useSwitchChain()

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">ネットワーク切替</h3>
      <div className="grid gap-2">
        {chains.map((chain) => (
          <button
            key={chain.id}
            onClick={() => switchChain({ chainId: chain.id })}
            disabled={isPending || chain.id === chainId}
            className={`px-4 py-2 rounded-md transition-colors text-left ${
              chain.id === chainId
                ? 'bg-green-500 text-white cursor-default'
                : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
            } ${isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="flex justify-between items-center">
              <span>{chain.name}</span>
              {chain.id === chainId && <span className="text-sm">（現在）</span>}
            </div>
            <span className="text-xs opacity-75">Chain ID: {chain.id}</span>
          </button>
        ))}
      </div>
      {error && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
          <p className="text-sm text-red-600 dark:text-red-400">
            エラー: {error.message}
          </p>
        </div>
      )}
    </div>
  )
}