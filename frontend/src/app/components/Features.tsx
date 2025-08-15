
"use client"

import { Button } from "../components/ui/button"
import { Upload, Star, Check, X } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [activeStep, setActiveStep] = useState(1)

    return (
      <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-16">Save your money & time</h2>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header Row */}
          <div className="grid grid-cols-3 gap-8 p-8 border-b border-gray-200">
            <div></div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold text-2xl">C</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800">Contract Crab</h3>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">👨‍💼</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800">Lawyer</h3>
            </div>
          </div>

          {/* Comparison Rows */}
          <div className="divide-y divide-gray-200">
            {/* Price */}
            <div className="grid grid-cols-3 gap-8 p-6 items-center">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                  <span className="text-gray-600 text-sm">💰</span>
                </div>
                <span className="font-semibold text-slate-800">Price</span>
              </div>
              <div className="text-center flex items-center justify-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-green-600 font-medium">From $0,15/doc</span>
              </div>
              <div className="text-center flex items-center justify-center gap-2">
                <X className="w-5 h-5 text-red-500" />
                <span className="text-red-600 font-medium">250$ per hour</span>
              </div>
            </div>

            {/* Speed */}
            <div className="grid grid-cols-3 gap-8 p-6 items-center">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                  <span className="text-gray-600 text-sm">⚡</span>
                </div>
                <span className="font-semibold text-slate-800">Speed of operation</span>
              </div>
              <div className="text-center flex items-center justify-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-green-600 font-medium">In a moment</span>
              </div>
              <div className="text-center flex items-center justify-center gap-2">
                <X className="w-5 h-5 text-red-500" />
                <span className="text-red-600 font-medium">In a couple of days</span>
              </div>
            </div>

            {/* Availability */}
            <div className="grid grid-cols-3 gap-8 p-6 items-center">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                  <span className="text-gray-600 text-sm">📅</span>
                </div>
                <span className="font-semibold text-slate-800">Availability</span>
              </div>
              <div className="text-center flex items-center justify-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-green-600 font-medium">24/7 with you</span>
              </div>
              <div className="text-center flex items-center justify-center gap-2">
                <X className="w-5 h-5 text-red-500" />
                <span className="text-red-600 font-medium">Inflexible schedule</span>
              </div>
            </div>

            {/* Control */}
            <div className="grid grid-cols-3 gap-8 p-6 items-center">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                  <span className="text-gray-600 text-sm">👁️</span>
                </div>
                <span className="font-semibold text-slate-800">Control</span>
              </div>
              <div className="text-center flex items-center justify-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-green-600 font-medium">On your side</span>
              </div>
              <div className="text-center flex items-center justify-center gap-2">
                <X className="w-5 h-5 text-red-500" />
                <span className="text-red-600 font-medium">On a lawyer's side</span>
              </div>
            </div>

            {/* Accuracy */}
            <div className="grid grid-cols-3 gap-8 p-6 items-center">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                  <span className="text-gray-600 text-sm">🎯</span>
                </div>
                <span className="font-semibold text-slate-800">Accuracy</span>
              </div>
              <div className="text-center flex items-center justify-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-green-600 font-medium">No human error</span>
              </div>
              <div className="text-center flex items-center justify-center gap-2">
                <X className="w-5 h-5 text-red-500" />
                <span className="text-red-600 font-medium">Inattention, fatigue, burnout</span>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="p-8 text-center bg-gray-50">
            <Button className="bg-green-400 hover:bg-green-500 text-gray-900 px-12 py-4 text-lg font-semibold">
              Start for free
            </Button>
          </div>
        </div>
      </div>
    </section>

    );
  }
  