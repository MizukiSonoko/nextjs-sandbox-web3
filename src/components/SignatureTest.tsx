'use client'

import { useState } from 'react'
import { useAccount, useSignMessage, useSignTypedData } from 'wagmi'
import { verifyMessage } from 'viem'

export function SignatureTest() {
  const { address, isConnected } = useAccount()
  const [message, setMessage] = useState('Hello, Web3!')
  const [verificationResult, setVerificationResult] = useState<boolean | null>(null)
  
  // 通常のメッセージ署名
  const { 
    signMessage, 
    data: signature, 
    isPending: isSigningMessage, 
    error: signError 
  } = useSignMessage()

  // EIP-712 型付き署名
  const { 
    signTypedData, 
    data: typedSignature, 
    isPending: isSigningTyped, 
    error: typedError 
  } = useSignTypedData()

  const handleSignMessage = () => {
    signMessage({ message })
  }

  const handleSignTypedData = () => {
    signTypedData({
      domain: {
        name: 'Web3 Debug App',
        version: '1',
        chainId: 1,
      },
      types: {
        Message: [
          { name: 'content', type: 'string' },
          { name: 'timestamp', type: 'uint256' },
        ],
      },
      primaryType: 'Message',
      message: {
        content: message,
        timestamp: BigInt(Math.floor(Date.now() / 1000)),
      },
    })
  }

  const handleVerifyMessage = async () => {
    if (!signature || !address) return
    
    try {
      const isValid = await verifyMessage({
        address,
        message,
        signature,
      })
      setVerificationResult(isValid)
    } catch (error) {
      console.error('Verification error:', error)
      setVerificationResult(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="text-gray-500 dark:text-gray-400">
        <p>ウォレットを接続してください</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          署名するメッセージ
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
          placeholder="署名したいメッセージを入力"
        />
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">署名方法を選択:</h4>
        
        <button
          onClick={handleSignMessage}
          disabled={isSigningMessage || !message}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSigningMessage ? '署名中...' : '通常のメッセージ署名 (eth_sign)'}
        </button>

        <button
          onClick={handleSignTypedData}
          disabled={isSigningTyped || !message}
          className="w-full px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSigningTyped ? '署名中...' : 'EIP-712 型付き署名'}
        </button>
      </div>

      {signature && (
        <div className="space-y-3">
          <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
            <p className="text-sm font-medium mb-1">署名結果:</p>
            <p className="font-mono text-xs break-all">{signature}</p>
          </div>
          
          <button
            onClick={handleVerifyMessage}
            className="w-full px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors"
          >
            署名を検証
          </button>
        </div>
      )}

      {typedSignature && (
        <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
          <p className="text-sm font-medium mb-1">型付き署名結果:</p>
          <p className="font-mono text-xs break-all">{typedSignature}</p>
        </div>
      )}

      {verificationResult !== null && (
        <div className={`p-3 rounded-md ${
          verificationResult 
            ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
            : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
        }`}>
          <p className={`text-sm ${
            verificationResult 
              ? 'text-green-600 dark:text-green-400' 
              : 'text-red-600 dark:text-red-400'
          }`}>
            検証結果: {verificationResult ? '✓ 有効な署名です' : '✗ 無効な署名です'}
          </p>
        </div>
      )}

      {(signError || typedError) && (
        <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
          <p className="text-sm text-red-600 dark:text-red-400">
            エラー: {(signError || typedError)?.message}
          </p>
        </div>
      )}

      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
        <p className="text-xs text-blue-800 dark:text-blue-200">
          💡 署名はブロックチェーン上のトランザクションではなく、メッセージの所有権を証明するために使用されます。
        </p>
      </div>
    </div>
  )
}