import { Header } from "@/component/header";
import { WaitListForm } from "@/component/waitlist";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-2">
      <Header/>
      <WaitListForm/>
    </main>
  )
}
