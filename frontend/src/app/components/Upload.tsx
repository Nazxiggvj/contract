"use client";

import { Button } from "../components/ui/button";
import { Upload, Star } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="py-20 px-6 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-16">
            How It Works
          </h2>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              {
                number: 1,
                title: "Upload",
                subtitle: "the contract",
                color: "text-orange-500",
              },
              {
                number: 2,
                title: "Review",
                subtitle: "the details",
                color: "text-slate-800",
              },
              {
                number: 3,
                title: "Manage",
                subtitle: "the changes",
                color: "text-gray-500",
              },
              {
                number: 4,
                title: "Enjoy",
                subtitle: "the result",
                color: "text-gray-500",
              },
            ].map((step) => (
              <button
                key={step.number}
                onClick={() => setActiveStep(step.number)}
                className={`flex flex-col items-center p-6 rounded-xl transition-all ${
                  activeStep === step.number
                    ? "bg-white shadow-lg border-b-4 border-purple-500"
                    : "bg-white/50 hover:bg-white hover:shadow-md"
                }`}
              >
                <div
                  className={`text-2xl font-bold mb-2 ${
                    activeStep === step.number ? "text-purple-600" : step.color
                  }`}
                >
                  {step.number}
                </div>
                <div
                  className={`font-semibold ${
                    activeStep === step.number ? "text-slate-800" : step.color
                  }`}
                >
                  {step.title}
                </div>
                <div
                  className={`text-sm ${
                    activeStep === step.number
                      ? "text-slate-600"
                      : "text-gray-400"
                  }`}
                >
                  {step.subtitle}
                </div>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 min-h-[500px]">
            {(activeStep === 1 || activeStep === 2) && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                </div>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    Total improvements found: 6
                  </h3>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div
                      className="bg-purple-600 h-2 rounded-full"
                      style={{ width: "50%" }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span>Accepted: 3</span>
                    <span>Rejected: 1</span>
                    <button className="text-purple-600 hover:text-purple-700 font-medium">
                      Accept all
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-semibold text-slate-800 mb-4">
                    Asia Drinks D&R Oil
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    Allowing the removal of a Manager without cause opens the
                    door to arbitrary or unjustified removals, which could
                    destabilize the company's leadership and harm its long-term
                    strategy.
                  </p>
                  <div className="mt-4">
                    <span className="text-sm font-medium text-gray-700">
                      New wording:
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                </div>

                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <p className="text-gray-600 leading-relaxed mb-4">
                      Allowing the removal of a Manager without cause opens the
                      door to arbitrary or unjustified removals, which could
                      destabilize the company's leadership and harm its
                      long-term strategy.
                    </p>

                    <div className="mb-4">
                      <span className="text-sm font-medium text-gray-700 block mb-2">
                        New wording:
                      </span>
                      <p className="text-green-600 leading-relaxed italic">
                        A Manager may be removed only for cause, including but
                        not limited to gross misconduct, breach of fiduciary
                        duties, or failure to perform duties, by the affirmative
                        vote or written consent of a Majority Interest.
                      </p>
                    </div>

                    <div className="flex gap-3 justify-end">
                      <Button
                        variant="outline"
                        className="text-purple-600 border-purple-300 hover:bg-purple-50 bg-transparent"
                      >
                        Decline
                      </Button>
                      <Button className="bg-purple-600 hover:bg-purple-700">
                        Accept
                      </Button>
                    </div>
                  </div>

                  <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                    Show part
                  </button>
                </div>
              </div>
            )}

            {activeStep === 4 && (
              <div className="text-center py-16">
                <div className="relative inline-block mb-8">
                  <h3 className="text-4xl font-bold text-purple-600 mb-4">
                    Everything is perfect!
                  </h3>
                  <Star className="absolute -top-4 -right-8 w-8 h-8 text-purple-400 fill-current" />
                  <Star className="absolute -bottom-2 -right-12 w-6 h-6 text-purple-400 fill-current" />
                  <div className="absolute -left-12 top-1/2 transform -translate-y-1/2">
                    <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center transform rotate-45">
                      <Star className="w-6 h-6 text-white fill-current transform -rotate-45" />
                    </div>
                  </div>
                </div>

                <p className="text-xl text-slate-700">
                  There are no improvements to be made
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
