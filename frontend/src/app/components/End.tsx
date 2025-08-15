"use client"

import { Button } from "../components/ui/button";
import {
  Upload,
  Star,
  Check,
  X,
  Shield,
  Lock,
  TrendingUp,
  FileText,
  Target,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [activeStep, setActiveStep] = useState(1)
  const [activeFeature, setActiveFeature] = useState(0)
  const [expandedFaq, setExpandedFaq] = useState(0)

  const features = [
    {
      title: "Smarter Contract Review for Just $30/Month",
      content:
        "ContractCrab is a powerful AI contract review tool built for anyone who needs fast, affordable, and accurate automated contract analysis. From business contract review to physician and real estate contracts, our platform delivers professional-grade legal document review — no need to hire a contract review lawyer. For just $30/month, you get access to industry-leading contract lifecycle software that simplifies legal review for businesses, professionals, and individuals alike.",
    },
    {
      title: "Instant Risk Detection & Legal Insights",
      content:
        "No more manual reviews or missed red flags. ContractCrab's AI scans your contracts using natural language processing and highlights risk-heavy clauses in minutes. From liability concerns to missing compliance terms, the platform flags problem areas and even suggests contract improvements — helping you stay protected and in control of every agreement.",
    },
    {
      title: "Powerful Features, Simple Interface",
      content:
        "ContractCrab offers advanced legal AI software features like one-page summaries, clause-level risk detection, and a searchable repository. These tools simplify even the most complex contract analysis tasks — making it easy to navigate contract terms without hiring a lawyer or spending hours reviewing details.",
    },
  ]

  const faqs = [
    {
      question: "Is there a free trial?",
      answer:
        "Yes, you can log into your personal account and process several documents free of charge to make sure how the service works and only then choose the tariff that suits you.",
    },
    {
      question: "What is ContractCrab's AI Contract Review feature?",
      answer:
        "Our AI Contract Review feature uses advanced natural language processing to analyze contracts, identify potential risks, suggest improvements, and provide detailed summaries in minutes.",
    },
    {
      question: "How does AI Contract Review work?",
      answer:
        "Simply upload your contract document, and our AI will scan it for key terms, potential issues, compliance requirements, and suggest optimizations based on best practices and legal standards.",
    },
    {
      question: "Who can benefit from AI Contract Review?",
      answer:
        "Legal professionals, business owners, contract managers, procurement teams, and anyone who regularly deals with contracts can benefit from faster, more accurate contract analysis.",
    },
    {
      question: "Is AI Contract Review compatible with all contract types?",
      answer:
        "Yes, our AI can analyze various contract types including employment agreements, service contracts, NDAs, franchise agreements, distribution contracts, and more.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      

      {/* Hero Section */}
     

      {/* How It Works Section */}
      

      {/* Comparison Section */}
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

      {/* Pricing Section */}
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

      {/* Testimonials Section */}
      <section className="bg-slate-900 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            Trusted by professionals, approved by customers
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Testimonial 1 */}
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

            {/* Testimonial 2 */}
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

            {/* Testimonial 3 */}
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

          {/* Company Logos */}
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

      {/* Security Section */}
      <section className="bg-slate-900 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">Your security is our priority</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Data Backup */}
            <div className="bg-slate-800 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">Data Backup</h3>
              <p className="text-gray-300 text-sm">You won't loose any information in case of emergency</p>
            </div>

            {/* End-to-end encryption */}
            <div className="bg-slate-800 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">End-to end encryption</h3>
              <p className="text-gray-300 text-sm">Information is protected in transit as well as at rest</p>
            </div>

            {/* Models optimisation */}
            <div className="bg-slate-800 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">Models optimisation</h3>
              <p className="text-gray-300 text-sm">We regularly review and improve the AI models we use</p>
            </div>

            {/* User data privacy */}
            <div className="bg-slate-800 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">User data privacy</h3>
              <p className="text-gray-300 text-sm">Our AI does not train on your data, ensuring complete privacy</p>
            </div>

            {/* Protection standards */}
            <div className="bg-slate-800 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">Protection standards</h3>
              <p className="text-gray-300 text-sm">All processes are developed with strict data protection standards</p>
            </div>

            {/* Threat Prevention */}
            <div className="bg-slate-800 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-3">Threat Prevention</h3>
              <p className="text-gray-300 text-sm">Smart algorithms detects threats before escalation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contract Types Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Review Every Type of Contract</h2>
          <p className="text-gray-600 mb-16">
            Our AI can check and improve <span className="text-purple-600 font-semibold">EVERY TYPE</span> of contract
          </p>

          <div className="relative max-w-4xl mx-auto">
            {/* Service agreement */}
            <div className="absolute top-8 left-16 flex items-center gap-3 bg-white rounded-lg shadow-md p-3">
              <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                <span className="text-purple-600 text-xs font-bold">TXT</span>
              </div>
              <div>
                <div className="font-semibold text-slate-800 text-sm">Service agreement</div>
                <div className="text-green-500 text-xs">Reviewed</div>
              </div>
            </div>

            {/* Employment contract */}
            <div className="absolute top-32 left-1/2 transform -translate-x-1/2 flex items-center gap-3 bg-white rounded-lg shadow-md p-3">
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                <span className="text-blue-600 text-xs font-bold">DOCX</span>
              </div>
              <div>
                <div className="font-semibold text-slate-800 text-sm">Employment contract</div>
                <div className="text-green-500 text-xs">Reviewed</div>
              </div>
            </div>

            {/* Franchise agreement */}
            <div className="absolute top-8 right-16 flex items-center gap-3 bg-white rounded-lg shadow-md p-3">
              <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                <span className="text-red-600 text-xs font-bold">PDF</span>
              </div>
              <div>
                <div className="font-semibold text-slate-800 text-sm">Franchise agreement</div>
                <div className="text-green-500 text-xs">Reviewed</div>
              </div>
            </div>

            {/* Non-disclosure */}
            <div className="absolute bottom-8 left-20 flex items-center gap-3 bg-white rounded-lg shadow-md p-3">
              <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                <span className="text-red-600 text-xs font-bold">PDF</span>
              </div>
              <div>
                <div className="font-semibold text-slate-800 text-sm">Non-disclosure</div>
                <div className="text-orange-500 text-xs">Reviewing</div>
              </div>
            </div>

            {/* Distribution agreement */}
            <div className="absolute bottom-8 right-20 flex items-center gap-3 bg-white rounded-lg shadow-md p-3">
              <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                <span className="text-purple-600 text-xs font-bold">TXT</span>
              </div>
              <div>
                <div className="font-semibold text-slate-800 text-sm">Distribution agreement</div>
                <div className="text-orange-500 text-xs">Reviewing</div>
              </div>
            </div>

            {/* Center space */}
            <div className="h-80 flex items-center justify-center">
              <div className="w-32 h-32 bg-gray-100 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-16">What Will Change</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-sm">
              <div className="text-4xl font-bold text-purple-600 mb-2">+70%</div>
              <p className="text-gray-600">contract signing reliability</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-sm">
              <div className="text-4xl font-bold text-purple-600 mb-2">+$20000</div>
              <p className="text-gray-600">contract signing reliability</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-sm">
              <div className="text-4xl font-bold text-purple-600 mb-2">-4 hours</div>
              <p className="text-gray-600">contract signing reliability</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Carousel Section */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            ContractCrab: The Future of AI-Powered Contract Review Software
          </h2>

          <div className="relative">
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() => setActiveFeature(activeFeature > 0 ? activeFeature - 1 : features.length - 1)}
                className="p-2 text-white hover:bg-slate-800 rounded-full"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={() => setActiveFeature(activeFeature < features.length - 1 ? activeFeature + 1 : 0)}
                className="p-2 text-white hover:bg-slate-800 rounded-full"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-slate-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">{features[activeFeature].title}</h3>
              <p className="text-gray-300 leading-relaxed">{features[activeFeature].content}</p>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {features.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveFeature(index)}
                  className={`w-3 h-3 rounded-full ${index === activeFeature ? "bg-green-400" : "bg-gray-600"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 text-center mb-16">Frequent questions</h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? -1 : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-slate-800">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 px-6 bg-white text-center">
        <Button className="bg-purple-600 hover:bg-purple-700 text-white px-12 py-4 text-lg font-semibold">
          Review your contract
        </Button>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Keep up with hot news</h2>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <Button className="bg-green-400 hover:bg-green-500 text-gray-900 px-8 py-3 font-semibold">Subscribe</Button>
          </div>

          <p className="text-gray-400 text-sm mt-4">Subscribe to receive our news and updates</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-16 px-6 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
                <span className="text-xl font-semibold text-gray-900">ContractCrab</span>
              </div>
              <p className="text-gray-600 mb-4">support@contractcrab.com</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">📷</span>
                </div>
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">🐙</span>
                </div>
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✕</span>
                </div>
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">📱</span>
                </div>
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">🎥</span>
                </div>
              </div>
            </div>

            {/* Get Started */}
            <div>
              <h3 className="font-semibold text-slate-800 mb-4">Get Started</h3>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Try
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    FAQ
                  </a>
                </li>
              </ul>
              <h3 className="font-semibold text-slate-800 mb-4 mt-8">Company</h3>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Academy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Media Kit
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Terms of Use
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Features */}
            <div>
              <h3 className="font-semibold text-slate-800 mb-4">Features</h3>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Contract Summarizer
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    AI Contract Storage
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Contract Extraction
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Legal Automation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Physician Contract Review
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Employment Contract Review
                  </a>
                </li>
              </ul>
            </div>

            {/* Solutions */}
            <div>
              <h3 className="font-semibold text-slate-800 mb-4">Solutions</h3>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Legal Dept CMS
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Vendor CMS
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Service CMS
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Cloud-Based CMS
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    AI Tool for Business
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Admin SaaS
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-slate-800">
                    Review SaaS
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-200 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
              <div className="text-sm text-gray-600 max-w-4xl">
                <p className="mb-2">
                  Contract Crab is an automated tool designed to extract key points and generate summaries from
                  contracts and legal documents. While we strive for accuracy, the extracted information may not always
                  be complete or error-free. Users should review and verify the extracted content for accuracy and
                  completeness before relying on it.
                </p>
                <p className="mb-2">
                  Contract Crab does not provide legal advice or replace the need for professional legal consultation.
                  The information extracted and provided by the service is for informational purposes only.
                </p>
                <p className="mb-2">
                  Users should consult with qualified legal professionals for specific legal guidance. Users are
                  responsible for the use of Contract Crab and any decisions made based on the extracted information.
                </p>
                <p>
                  Contract Crab and its creators are not liable for any consequences or damages resulting from the use
                  of the service. Contract Crab may process and store user data as necessary to provide its service. We
                  are committed to protecting user data, but users should be aware of the privacy risks associated with
                  uploading sensitive documents.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">M</span>
                </div>
                <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">VISA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
