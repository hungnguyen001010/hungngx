import Header from "@/layouts/original/components/Header";
import { getLang } from "@/utils/vlang";

export default async function LandingLayout({ children }: { children: React.ReactNode }) {
    const vLang = getLang();

    return (
        <main className="flex w-full min-h-screen flex-col items-center">
            <Header vLang={vLang} />
            {children}
        </main>
    );
}
