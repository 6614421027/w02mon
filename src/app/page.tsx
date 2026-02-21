import Image from "next/image";
import Link from "next/link";
import Footer from '@/app/components/footer';

export default function Home() {
  return (
    <div className="text-xl flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-row gap-2 text-center">
          <Link href="/" className="px-4 py-2 border border-black rounded-lg hover:bg-gray-100">Home</Link>
          <Link href="/bio" className="px-4 py-2 border border-black rounded-lg hover:bg-gray-100">Bio</Link>
          <Link href="/assignment" className="px-4 py-2 border border-black rounded-lg hover:bg-gray-100">Assignment</Link>
          <Link href="/project" className="px-4 py-2 border border-black rounded-lg hover:bg-gray-100">Project</Link>
        </div>
      </main>
    </div>
  );
}
