'use client'

import * as React from 'react'
import { Star, MessageSquare } from 'lucide-react'
import ScrollReveal from './scroll-reveal'
import Image from 'next/image'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const testimonials = [
  {
    name: "Julissa Pedroso",
    date: "1 year ago",
    content: "Igor was such a phenomenal help coming through at the last minute. Great customer service! Great work ethic! Very resourceful! All my stuff made it. Not a single thing damaged or scratched. Will use...",
    rating: 5,
    initials: "J",
    color: "bg-blue-600"
  },
  {
    name: "Adele Joseph",
    date: "1 year ago",
    content: "LOOK NO FURTHER! Igor was the best mover ever! I would highly recommend him to ANYONE and EVERYONE I know. My apartment building told me last minute they needed a cashiers check instead of a money...",
    rating: 5,
    avatar: "/avatars/adele.jpg"
  },
  {
    name: "Wammy H20",
    date: "1 year ago",
    content: "Igor was fantastic, he came in and installed my tv perfectly. Man was really professional quick and efficient; his customer service was excellent and treated us like family.",
    rating: 5,
    avatar: "/avatars/wammy.jpg"
  },
  {
    name: "Upasna Maskey",
    date: "8 months ago",
    content: "Had a great moving experience. Would highly recommend.",
    rating: 5,
    avatar: "/avatars/upasna.jpg"
  },
  {
    name: "Stacey Jean Ehlers Nanfito",
    date: "1 year ago",
    content: "Incredible. I was in a tough situation and needed a last minute, very heavy and very bulky move and these guys came through without thinking twice. They gave me a great deal and after the work I saw...",
    rating: 5,
    avatar: "/avatars/stacey.jpg"
  },
  {
    name: "AVATARA GARCIA",
    date: "1 year ago",
    content: "Super fast, efficient, and affordable. They packed up my stuff and moved it all into the new house in less than 2 hours. I would definitely recommend to anyone moving locally or across state lines. 5...",
    rating: 5,
    avatar: "/avatars/avatara.jpg"
  },
  {
    name: "David Kuper",
    date: "1 year ago",
    content: "Super service, reasonable prices - highly recommend !!!",
    rating: 5,
    initials: "DK",
    color: "bg-gray-100 font-bold !text-gray-900"
  },
  {
    name: "Chad Lavigne",
    date: "1 year ago",
    content: "Igor is the absolute best! We have used him for large moves as well as helping with mounting televisions and hanging artwork. We will continue to work with him with all of our projects. Great guy.",
    rating: 5,
    initials: "C",
    color: "bg-slate-400"
  }
]

export default function Testimonials() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: false })
  )
  return (
    <section className="py-24 bg-background transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4">
              See what our <span className="text-accent-blue">Customers are Saying</span>
            </h2>
            <div className="flex flex-col items-center gap-4">
               <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto">
                Real reviews from real people. We take pride in delivering exceptional service for every move.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="relative px-12">
          <Carousel
            plugins={[plugin.current]}
            className="w-full"
            opts={{
              align: "start",
              loop: true,
              skipSnaps: false,
            }}
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={testimonial.name} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-primary/5 border border-primary/10 flex flex-col h-full hover:scale-[1.01] transition-transform duration-300">
                    <div className="flex items-center gap-4 mb-6">
                      {testimonial.avatar ? (
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/10 relative">
                           <img 
                              src={testimonial.avatar} 
                              alt={testimonial.name} 
                              className="w-full h-full object-cover" 
                           />
                        </div>
                      ) : (
                        <div className={`w-12 h-12 rounded-full ${testimonial.color} flex items-center justify-center text-white text-xl font-bold shadow-inner`}>
                          {testimonial.initials}
                        </div>
                      )}
                      <div className="flex-grow min-w-0 text-left">
                        <h4 className="font-black text-gray-900 leading-none mb-1 truncate">{testimonial.name}</h4>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{testimonial.date}</span>
                      </div>
                      <div className="shrink-0">
                         <img 
                            src="https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png" 
                            alt="Google" 
                            className="w-5 h-5" 
                         />
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow text-left font-medium">
                      {testimonial.content}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                      <div className="flex gap-0.5">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="-left-12 bg-white border-primary/20 hover:bg-primary/10" />
              <CarouselNext className="-right-12 bg-white border-primary/20 hover:bg-primary/10" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  )
}
