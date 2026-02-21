import Image from "next/image";
import Link from "next/link";
import Footer from '@/app/components/footer';


export default function BioPage(){
   return(
    <div className="min-h-screen flex flex-col items-center bg-zinc-50 dark:bg-black px-6 py-12">
        <h1 className="text-8xl">Bio</h1>
        <div className="py-3 text-l flex flex-row gap-2 text-center">
          <Link href="/home" className="px-4 py-2 border border-black rounded-lg hover:bg-gray-100">Home</Link>
          <Link href="/bio" className="px-4 py-2 border border-black rounded-lg hover:bg-gray-100">Bio</Link>
          <Link href="/assignment" className="px-4 py-2 border border-black rounded-lg hover:bg-gray-100">Assignment</Link>
          <Link href="/project" className="px-4 py-2 border border-black rounded-lg hover:bg-gray-100">Project</Link>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-lg text-center">
                <p className="text-2xl font-semibold mb-4">Lion</p>
                <Image
                  src="/images/lion.jpg"
                  alt="lion"
                  width={260}
                  height={260}
                  className="rounded-xl shadow-md"
                />
              </div>
        <div className="mt-12">
                <Footer />
              </div>
    </div>
   );    
}
