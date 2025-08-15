"use client";

import { Button } from "../components/ui/button"
import { Upload, Star } from "lucide-react"
import Modal from "./Modal";
import { useState } from "react";

export default function Hero() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  return (
    <div className="min-h-screen bg-gray-50">
   <header className="flex items-center justify-between px-6 py-4 bg-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <span className="text-xl font-semibold text-gray-900">ContractCrab</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#try" className="text-gray-600 hover:text-gray-900">Try for free</a>
          <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
          <a href="#faq" className="text-gray-600 hover:text-gray-900">FAQ</a>
        </nav>

        <div className="flex items-center gap-4 ">
          <Button
            className="bg-green-400 hover:bg-green-500 text-gray-900 rounded-lg py-1 px-4"
            onClick={() => setIsDemoOpen(true)}
          >
            Book a demo
          </Button>
          <Button
            className="bg-green-400 hover:bg-green-500 text-gray-900 rounded-lg py-1 px-4"
            onClick={() => alert("Redirect to Sign in page")}
          >
            Sign in
          </Button>
        </div>
      </header>

      {isDemoOpen && <Modal onClose={() => setIsDemoOpen(false)} />}

      <main className="flex flex-col items-center px-6 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Review Contracts{" "}
            <span className="text-purple-600 relative">
              with AI
              <Star className="absolute -top-2 -right-6 w-6 h-6 text-purple-400 fill-current" />
              <Star className="absolute -bottom-2 -left-4 w-4 h-4 text-purple-400 fill-current" />
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-16">
            Check contracts in 1 click and{" "}
            <span className="text-purple-600 font-semibold">boost your negotiations by 10x!</span>
          </p>
        </div>

        <div className="w-full max-w-2xl">
          <div className="border-2 border-dashed border-purple-300 rounded-2xl p-16 text-center bg-white/50">
            <div className="flex justify-center mb-6 relative">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-gray-600" />
              </div>
              <Star className="absolute -top-2 -left-2 w-4 h-4 text-gray-400 fill-current" />
              <Star className="absolute -top-1 right-2 w-3 h-3 text-gray-400 fill-current" />
              <Star className="absolute bottom-2 -left-4 w-3 h-3 text-gray-400 fill-current" />
              <Star className="absolute bottom-0 right-4 w-4 h-4 text-gray-400 fill-current" />
            </div>

            <p className="text-lg text-gray-700 mb-8">Drag & drop your contract to try out</p>

            <Button className="bg-green-400 hover:bg-green-500 text-gray-900 px-8 py-3 text-lg">Choose file</Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 mt-16 opacity-80">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">P</span>
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase">FAZIER</div>
              <div className="text-sm font-semibold text-blue-600">#3 Product of the Week</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">G</span>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                ))}
              </div>
              <div className="text-sm text-gray-600">4.8 on G2</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">◊</span>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                ))}
              </div>
              <div className="text-sm text-gray-600">5.0 on sourceforge</div>
            </div>
          </div>
        </div>
      </main>

      <section className="bg-slate-900 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            Trusted by professionals, approved by customers
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-slate-800 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/professional-blonde-woman.png"
                  alt="Ellen Hernandez"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-white font-semibold">Ellen Hernandez</h3>
                  <p className="text-gray-400 text-sm">Contract manager</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed">
                The most attractive pricing on the legal technology market so far. It's an excellent value for the
                features provided in the product. Affordability that doesn't compromise quality.
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/professional-bearded-man.png"
                  alt="William Padilla"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-white font-semibold">William Padilla</h3>
                  <p className="text-gray-400 text-sm">Chief Security Officer</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>


              <p className="text-gray-300 text-sm leading-relaxed">
                Promising project ahead. Looking forward to the launch!
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/professional-man-suit.png"
                  alt="Jonathan Quinn"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-white font-semibold">Jonathan Quinn</h3>
                  <p className="text-gray-400 text-sm">Personal assistant</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed">
                Top-tier process automation. We're ready to give our legal department some boost! That's really nice to
                have the opportunity to pre-check any doc before it moves to the next step.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-12 opacity-60">
            <div className="text-gray-400 font-semibold text-lg">LawFuel</div>
            <div className="flex items-center gap-2 text-gray-400">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">LD</span>
              </div>
              <span className="font-semibold text-lg">LEGAL DIVE</span>
            </div>
            <div className="text-gray-400 font-bold text-xl">yahoo!</div>
            <div className="text-gray-400 font-semibold text-lg">LAWYERSCLUBINDIA</div>
            <div className="text-gray-400 font-semibold text-lg">LEGALTECH</div>
          </div>
        </div>
      </section>
    </div>
  )
}
