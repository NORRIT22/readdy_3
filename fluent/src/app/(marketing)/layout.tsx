import Footer from "./footer";
import { Header } from "./header";

type Props = {
    children: React.ReactNode;
}

const MarketingLayout = ({children}: Props) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7FA]">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center">
            {children}
        </main>
        <Footer />
    </div>
  )
}

export default MarketingLayout
