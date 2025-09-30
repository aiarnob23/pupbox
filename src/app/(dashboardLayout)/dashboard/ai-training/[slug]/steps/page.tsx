import { ArrowLeft, ChevronLeft, ChevronRight, Lightbulb} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export default function TrainingStepPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center text-gray-600 cursor-pointer hover:text-gray-800">
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span>Back</span>
          </div>
          
          <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm">
            <div className="w-3 h-3 bg-primary rounded-full mr-2"></div>
            <span className="text-sm font-medium">00:03</span>
            <span className="text-sm text-gray-400 mx-1">/</span>
            <span className="text-sm text-gray-400">15:00</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>Step 1 of 2</span>
            <span>50% complete</span>
          </div>
          <Progress />
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg p-6 mb-8 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Get your dog&apos;s attention
          </h1>
          
          <p className="text-gray-700 mb-8">
            Hold a treat close to your dog&apos;s nose to get their focus
          </p>

          {/* Pro Tips Section */}
          <div className="bg-[#F9FAFB] rounded-lg p-4">
            <div className="flex items-center mb-3">
              <Lightbulb className="w-5 h-5 text-orange-600 mr-2" />
              <h3 className="font-semibold text-gray-900">Pro Tips</h3>
            </div>
            
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Use high-value treats like chicken or cheese
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Make sure your dog is hungry before training
              </li>
            </ul>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button variant="outline" className="flex items-center">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Previous
          </Button>
          
          <Button className=" flex items-center">
            Next Step
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}