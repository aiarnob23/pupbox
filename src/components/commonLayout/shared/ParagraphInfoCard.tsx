"use client";

import React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export type Feature = {
  id: number;
  title: string;
  description: string;
  image: string;
};

interface FeatureCardProps {
  feature: Feature;
}

const ParagraphInfoCard: React.FC<FeatureCardProps> = ({ feature }) => {
  return (
    <Card className="w-full max-w-sm overflow-hidden flex flex-col p-4 text-heading">
      {/* Feature Image */}
      <div className="relative w-full h-60 rounded-md overflow-hidden">
        <Image
          src={feature.image}
          alt={feature.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content & Footer */}
      <div className="flex-1 flex flex-col justify-between mt-4">
        <div>
          <CardHeader className="p-0 mb-2">
            <CardTitle className="text-base font-medium line-clamp-2">
              {feature.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="p-0 text-sm text-muted-foreground">
            {feature.description}
          </CardContent>
        </div>

        <CardFooter className="p-0 mt-4">
          <Button className="w-full py-6 bg-primary" variant="default">
            Learn More
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
};

export default ParagraphInfoCard;
