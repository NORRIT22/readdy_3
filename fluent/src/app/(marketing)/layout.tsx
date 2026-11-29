import { Header } from "./header";

type Props = { children: React.ReactNode };

const MarketingLayout = ({ children }: Props) => (
  <div className="min-h-screen bg-[#0B1222]">
    <Header />
    <main className="min-h-screen">{children}</main>
  </div>
);

export default MarketingLayout;
