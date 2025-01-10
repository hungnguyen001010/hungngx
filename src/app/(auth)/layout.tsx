import Header from "@/layouts/original/components/Header";
import { getLang } from "@/utils/vlang";

export default async function LandingLayout({ children }: { children: React.ReactNode }) {
    const vLang = getLang();

    return (
        <main
            className="flex w-full flex-col items-center"
            style={{
                minHeight: "calc(100vh - 80px)",
            }}
        >
            <Header vLang={vLang} />
            {children}
        </main>
    );
}
