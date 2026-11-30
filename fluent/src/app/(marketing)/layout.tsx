import Footer from "./footer";
import { Header } from "./header";

type Props = {
  children: React.ReactNode;
};

const MarketingLayout = ({ children }: Props) => {
  return (
    <div id="top" className="min-h-screen w-full bg-background text-foreground transition-colors duration-200">
      <Header />
      <main className="w-full">{children}</main>
      <Footer />
    </div>
  );
};

export default MarketingLayout;
