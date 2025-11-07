import { Clock } from "@/components/clock";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4">
      <div className="space-y-8">
        <Clock />
      </div>
    </main>
  );
}
