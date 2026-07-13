/// <reference types="vite/client" />

interface RequestArguments {
    method: string;
    params?: unknown[]; // more specific than `any[]`
  }
  
  interface EthereumProvider {
    isMetaMask?: boolean;
    isTrust?: boolean;
  
    request<T = unknown>(args: RequestArguments): Promise<T>;
  
    on?(eventName: string, callback: (...args: unknown[]) => void): void;
    removeListener?(eventName: string, callback: (...args: unknown[]) => void): void;
  }
  
  interface TronContract {
  at: (address: string) => Promise<TronContractInstance>;
}

interface TronContractInstance {
  approve: (spender: string, amount: string) => {
    send: (options: { feeLimit: number }) => Promise<unknown>;  // 'unknown' instead of 'any'
  };
}
  interface Window {
    ethereum?: EthereumProvider;
    trustwallet?: EthereumProvider;
    tronWeb?: {
      ready: boolean;
      defaultAddress: {
        name: string;
        base58: string;
      };
      fullNode: {
        host: string;
      };
      contract: () => Promise<TronContract>;
    };
  }
  
