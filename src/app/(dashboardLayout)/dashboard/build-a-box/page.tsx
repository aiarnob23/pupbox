'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Package } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  return (
    <section className="bg-background p-6 rounded-lg space-y-6">
      {/* Header */}
      <div className="bg-yellow-100 p-4 rounded-lg">
        <h2 className="text-lg font-semibold">How would you like to build your pup’s box?</h2>
        <p className="text-sm text-muted-foreground">
          Choose your preferred approach and we’ll create the perfect box for your pup
        </p>
      </div>

      {/* Options */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* AI Build My Box */}
        <Card className="p-6 flex flex-col items-center text-center border border-gray-200 shadow-sm">
          <div className="rounded-full bg-purple-100 p-4 mb-4">
            <Sparkles className="h-10 w-10 text-purple-500" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Ai Build My Box</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Answer a few quick questions, and let AI build the perfect box for your pup
          </p>
          <ul className="text-sm text-left space-y-1 mb-6">
            <li>✓ Personalized recommendations</li>
            <li>✓ Quick 2-minute questionnaire</li>
            <li>✓ Ai-powered matching</li>
            <li>✓ Fully customizable result</li>
          </ul>
          <Button
            onClick={() => router.push('/dashboard/build-a-box/ai-build-box')}
            className="w-full bg-teal-800 hover:bg-teal-900 text-white"
          >
            Start Questionnaire
          </Button>
        </Card>

        {/* Build Your Own Box */}
        <Card className="p-6 flex flex-col items-center text-center border border-gray-200 shadow-sm">
          <div className="rounded-full bg-orange-100 p-4 mb-4">
            <Package className="h-10 w-10 text-orange-500" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Build Your Own Box</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Select items manually and create your pup’s perfect box yourself
          </p>
          <ul className="text-sm text-left space-y-1 mb-6">
            <li>✓ Full control over selections</li>
            <li>✓ Browse all available items</li>
            <li>✓ Mix and match freely</li>
            <li>✓ Perfect for experienced users</li>
          </ul>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push('/dashboard/build-a-box/own-box')}
          >
            Start Questionnaire
          </Button>
        </Card>
      </div>
    </section>
  );
}
