import { getQuote, executeRoute } from '@lifi/sdk';

export async function bridgeAndCreateStream(
  evmWalletAddress: string,
  solanaWalletAddress: string,
  amountUSDC: string,
  sourceChain: 'ETH' | 'BASE' | 'ARB'
) {
  const quote = await getQuote({
    fromChain: sourceChain,
    toChain: 'SOL',
    fromToken: 'USDC',
    toToken: 'USDC',
    fromAmount: amountUSDC,
    fromAddress: evmWalletAddress,
    toAddress: solanaWalletAddress,
  });

  await executeRoute(quote.routes[0], {
    updateRouteHook: (route) => {
      console.log('Bridge progress:', route.steps);
    },
  });
}
