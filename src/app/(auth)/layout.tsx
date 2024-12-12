import Header from "@/layouts/original/components/Header";

export default async function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex w-full min-h-screen flex-col items-center">
      <Header />
      {children}
    </main >
  )
}
