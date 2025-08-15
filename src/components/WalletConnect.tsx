'use client'

import { useAccount, useConnect, useDisconnect, useEnsAvatar, useEnsName } from 'wagmi'
import Image from 'next/image'

export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors, isPending, error } = useConnect()
  const { disconnect } = useDisconnect()
  const { data: ensName } = useEnsName({ address })
  const { data: ensAvatar } = useEnsAvatar({ name: ensName ?? "" })

  if (isConnected) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
          <div className="flex items-center gap-3">
            {ensAvatar && (
              <Image 
                src={ensAvatar} 
                alt="ENS Avatar" 
                width={40}
                height={40}
                className="rounded-full"
              />
            )}
            <div>
              <p className="font-medium">
                {ensName || `${address?.slice(0, 6)}...${address?.slice(-4)}`}
              </p>
              <p className="text-sm text-green-600 dark:text-green-400">接続済み</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => disconnect()}
          className="w-full px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
        >
          切断する
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-gray-600 dark:text-gray-400">
        利用可能なウォレットから選択してください:
      </p>
      <div className="flex flex-col gap-2">
        {connectors.map((connector) => (
          <button
            key={connector.id}
            onClick={() => connect({ connector })}
            disabled={isPending}
            className="flex items-center justify-between px-4 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{connector.name}</span>
            {isPending && <span className="text-sm">接続中...</span>}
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