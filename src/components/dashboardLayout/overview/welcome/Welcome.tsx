import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'

export default function WelcomeHeading() {
  // JSON data (inline in this page)
  const welcomeData = {
    user: {
      name: "Josh"
    },
    message: {
      heading: "Hi Josh",
      subheading: "Welcome back to Happy Pup Box!"
    },
    buttons: [
      {
        label: "Update membership",
        variant: "default"
      },
      {
        label: "your pup points 350",
        variant: "outline"
      }
    ],
    image: {
      src: "/Images/dashboard/overview/Bruno.jpg",
      alt: "Happy Pup",
      height: 120,
      width: 230
    }
  }

  return (
    <div className="flex bg-white p-6 rounded-2xl items-center justify-between">
      <div className="flex flex-col items-start">
        <h3 className="font-normal leading-7 text-2xl mb-2">
          {welcomeData.message.heading}
        </h3>
        <p className="text-sm font-normal leading-4 text-subheading mb-4">
          {welcomeData.message.subheading}
        </p>
        <div className="flex gap-2">
          {welcomeData.buttons.map((btn, index) => (
            <Button
              key={index}
              className="!rounded-2xl"
              size="lg"
              variant={btn.variant as 'default' | 'outline'}
            >
              {btn.label}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <Image
          src={welcomeData.image.src}
          alt={welcomeData.image.alt}
          height={welcomeData.image.height}
          width={welcomeData.image.width}
        />
      </div>
    </div>
  )
}
