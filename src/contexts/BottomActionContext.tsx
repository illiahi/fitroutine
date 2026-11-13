import { createContext, useContext, useState, ReactNode } from "react";

interface BottomAction {
  text: string;
  onClick: () => void;
  disabled: boolean;
}

interface BottomActionContextType {
  bottomAction: BottomAction | null;
  setBottomAction: (action: BottomAction | null) => void;
}

const BottomActionContext = createContext<BottomActionContextType | null>(null);

export const useBottomAction = () => {
  const context = useContext(BottomActionContext);

  if (!context) {
    throw new Error("BottomActionProvider가 필요합니다.");
  }

  return context;
};

const BottomActionProvider = ({ children }: { children: ReactNode }) => {
  const [bottomAction, setBottomAction] = useState<BottomAction | null>(null);

  return (
    <BottomActionContext.Provider value={{ bottomAction, setBottomAction }}>
      {children}
    </BottomActionContext.Provider>
  );
};

export default BottomActionProvider;
