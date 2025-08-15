"use client"

import { Button } from "../components/ui/button";
import { Check } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [activeStep, setActiveStep] = useState(1)

  return (
    <footer className="bg-gray-800 text-white py-6 text-center">
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-6">
            {/* Pay as you go */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-2">Pay as you go</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-slate-800">$3</span>
                <span className="text-gray-500 text-sm ml-1">contract</span>
              </div>
              <p className="text-purple-600 text-sm mb-6">Perfect for personal use</p>

              <Button className="w-full bg-green-400 hover:bg-green-500 text-gray-900 font-semibold mb-6">
                GET STARTED
              </Button>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">1 document per cost</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Review & Summarize</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">
                    Support .pdf (images&files) .docx, .doc, .txt, .jpeg, .jpg, .heic
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Smart document archive</span>
                </div>
              </div>
            </div>

            {/* Light */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-2">Light</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-slate-800">$30</span>
                <span className="text-gray-500 text-sm ml-1">/month</span>
              </div>
              <p className="text-purple-600 text-sm mb-6">Ideal for sole proprietors and managers</p>

              <Button className="w-full bg-green-400 hover:bg-green-500 text-gray-900 font-semibold mb-6">
                START FOR FREE
              </Button>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">5 days for free</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">120 documents ($0.25 per 1 doc)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Review & Summarize</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">
                    Support .pdf (images&files) .docx, .doc, .txt, .jpeg, .jpg, .heic
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Smart document archive</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Customer support</span>
                </div>
              </div>
            </div>

            {/* Pro - Popular */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm relative">
              <div className="absolute -top-3 right-4 bg-purple-600 text-white px-4 py-1 rounded-full text-xs font-semibold">
                POPULAR
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Pro</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-slate-800">$75</span>
                <span className="text-gray-500 text-sm ml-1">/month</span>
              </div>
              <p className="text-purple-600 text-sm mb-6">Well-suited for Small and Medium Enterprises</p>

              <Button className="w-full bg-green-400 hover:bg-green-500 text-gray-900 font-semibold mb-6">
                START FOR FREE
              </Button>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">14 days for free</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">500 documents ($0.15 per 1 doc)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Review & Summarize</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">
                    Support .pdf (images&files) .docx, .doc, .txt, .jpeg, .jpg, .heic
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Smart document archive</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Premium customer support</span>
                </div>
              </div>
            </div>

            {/* Enterprise */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-2">Enterprise</h3>
              <div className="mb-4">
                <span className="text-2xl font-bold text-slate-800">For enterprise</span>
              </div>
              <p className="text-purple-600 text-sm mb-6">Contact us and we will make an individual offer</p>

              <Button className="w-full bg-green-400 hover:bg-green-500 text-gray-900 font-semibold mb-6">
                BOOK A DEMO
              </Button>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Unlimited documents</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Review & Summarize</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">
                    Support .pdf (images&files) .docx, .doc, .txt, .jpeg, .jpg, .heic
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Custom smart document archive</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Premium customer support</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-gray-700">Custom AI features you need</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  )
}
