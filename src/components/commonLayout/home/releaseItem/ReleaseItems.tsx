import React from 'react'
import ParagraphInfoCard, { Feature } from '../../shared/ParagraphInfoCard';

export default function ReleaseItems() {
const features: Feature[] = [
  {
    id: 1,
    title: "Toys: Chew Toys, Fetch Balls...",
    description: "Open if you dare! This Trick or Treat Box is filled with a spine-tingling assortment of natural raw treats to satisfy your pup’s darkest cravings",
    image: "/Images/releaseItems/Rectangle 1.jpg",
  },
  {
    id: 2,
    title: "Toys: Chew Toys, Fetch Balls...",
    description: "Open if you dare! This Trick or Treat Box is filled with a spine-tingling assortment of natural raw treats to satisfy your pup’s darkest cravings",
    image: "/Images/releaseItems/Rectangle 1 (1).jpg",
  },
  {
    id: 3,
    title: "Toys: Chew Toys, Fetch Balls...",
    description: "Open if you dare! This Trick or Treat Box is filled with a spine-tingling assortment of natural raw treats to satisfy your pup’s darkest cravings",
    image: "/Images/releaseItems/Rectangle 1 (2).jpg",
  },
  {
    id: 4,
    title: "Toys: Chew Toys, Fetch Balls...",
    description: "Open if you dare! This Trick or Treat Box is filled with a spine-tingling assortment of natural raw treats to satisfy your pup’s darkest cravings",
    image: "/Images/releaseItems/Rectangle 1 (3).jpg",
  },
  {
    id: 5,
    title: "Toys: Chew Toys, Fetch Balls...",
    description: "Open if you dare! This Trick or Treat Box is filled with a spine-tingling assortment of natural raw treats to satisfy your pup’s darkest cravings",
    image: "/Images/releaseItems/Rectangle 1 (4).jpg",
  },
  {
    id: 6,
    title: "Toys: Chew Toys, Fetch Balls...",
    description: "Open if you dare! This Trick or Treat Box is filled with a spine-tingling assortment of natural raw treats to satisfy your pup’s darkest cravings",
    image: "/Images/releaseItems/Rectangle 1 (5).jpg",
  },
  {
    id: 7,
    title: "Toys: Chew Toys, Fetch Balls...",
    description: "Open if you dare! This Trick or Treat Box is filled with a spine-tingling assortment of natural raw treats to satisfy your pup’s darkest cravings",
    image: "/Images/releaseItems/Rectangle 1 (6).jpg",
  },
  {
    id: 8,
    title: "Toys: Chew Toys, Fetch Balls...",
    description: "Open if you dare! This Trick or Treat Box is filled with a spine-tingling assortment of natural raw treats to satisfy your pup’s darkest cravings",
    image: "/Images/releaseItems/Rectangle 1 (7).jpg",
  },
];
  return (
        <section className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-center text-foreground heading">
          New Release Items
        </h1>
        <p className="subheading text-center">
          Be the First to Try Our Newest Products
        </p>

        {/* Cards Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {features.map((feature) => (
        <ParagraphInfoCard key={feature.id} feature={feature} />
      ))}
    </div>
      </div>
    </section>
  )
}
