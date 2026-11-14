import { createContext, useContext, useState, ReactNode } from "react";
import { format } from "date-fns";

interface HeaderData {
  title: string;
  subTitle?: string;
  label?: string;
  backLink?: string;
}

interface HeaderContextType {
  header: HeaderData;
  setHeader: (header: HeaderData) => void;
}

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

export const useHeader = () => {
  const context = useContext(HeaderContext);

  if (!context) {
    throw new Error("useHeader must be used within HeaderProvider");
  }

  return context;
};

const HeaderProvider = ({ children }: { children: ReactNode }) => {
  const [header, setHeader] = useState<HeaderData>({
    title: "안녕하세요!",
    subTitle: format(new Date(), "MM월 dd일"),
    label: "",
    backLink: "",
  });

  return (
    <HeaderContext.Provider
      value={{
        header,
        setHeader,
      }}
    >
      {children}
    </HeaderContext.Provider>
  );
};

export default HeaderProvider;
