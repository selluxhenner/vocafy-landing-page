import { Button } from "@/components/ui/button"
import { Instagram } from "lucide-react"
import Link from "next/link";

export function InstagramSection() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-cyan-500/20 rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-cyan-400 text-sm font-semibold">
                <Instagram className="w-4 h-4" />
                Get connected
              </div>

              <h2 className="text-3xl font-bold text-white">Follow us on Instagram!</h2>

              <p className="text-gray-400 leading-relaxed">
                Don't miss any updates and new features. Join our community and stay connected with the latest
                vocabulary learning tips and tricks.
              </p>

              <div className="space-y-2">
                <p className="text-cyan-400 font-semibold">#LearnWithVocafy #VocafyAdventure</p>
              </div>

              <Link href="https://instagram.com/vocafy_app">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
                Click here to get to our account
              </Button></Link>
            </div>

            {/* Right content - Visual element */}
            <div className="relative flex justify-center">
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-[60px]" />
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-cyan-500/30">
                  <img src="/instagram1.png" alt="Vocafy App" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
