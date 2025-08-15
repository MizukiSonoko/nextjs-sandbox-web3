'use client'

import { useState } from 'react'
import { useAccount, useSendTransaction, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther } from 'viem'

export function TransactionTest() {
  const { isConnected } = useAccount()
  const [toAddress, setToAddress] = useState('')
  const [amount, setAmount] = useState('0.001')
  
  const { sendTransaction, data: hash, isPending, error } = useSendTransaction()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  const handleSendTransaction = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!toAddress || !amount) return

    sendTransaction({
      to: toAddress as `0x${string}`,
      value: parseEther(amount),
    })
  }

  if (!isConnected) {
    return (
      <div className="text-gray-500 dark:text-gray-400">
        <p>ウォレットを接続してください</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSendTransaction} className="space-y-4">
        <div>
          <label htmlFor="to" className="block text-sm font-medium mb-2">
            送信先アドレス
          </label>
          <input
            id="to"
            type="text"
            value={toAddress}
            onChange={(e) => setToAddress(e.target.value)}
            placeholder="0x..."
            className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            required
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium mb-2">
            送信量 (ETH)
          </label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.001"
            min="0"
            className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isPending || isConfirming || !toAddress || !amount}
          className="w-full px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? '送信中...' : isConfirming ? '確認中...' : 'トランザクション送信'}
        </button>
      </form>

      {hash && (
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
          <p className="text-sm font-medium mb-1">トランザクションハッシュ:</p>
          <p className="font-mono text-xs break-all">{hash}</p>
        </div>
      )}

      {isSuccess && (
        <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
          <p className="text-sm text-green-600 dark:text-green-400">
            トランザクションが成功しました！
          </p>
        </div>
      )}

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