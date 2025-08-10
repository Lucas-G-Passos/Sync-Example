import { createContext, useEffect, useState, useContext } from "react";
import NetInfo from "@react-native-community/netinfo";
import * as sql from "expo-sqlite";

export type PersonType = {
  nome: string;
  idade: number;
};

type contextType = {
  connection: boolean | null;
};

const Ctx = createContext<contextType>({
  connection: true,
});

export const CtxProvider = ({ children }: { children: React.ReactNode }) => {
  const [connection, setConnection] = useState<boolean | null>(null);

  useEffect(() => {
    const checkCon = async () => {
      const unsubscribe = NetInfo.addEventListener((state) => {
        console.log("Connection type", state.type);
        console.log("Is connected?", state.isConnected);
        setConnection(state.isConnected);
      });
    };
    checkCon();
  }, []);

  return <Ctx.Provider value={{ connection }}>{children}</Ctx.Provider>;
};

export const useCTX = () => useContext(Ctx);
