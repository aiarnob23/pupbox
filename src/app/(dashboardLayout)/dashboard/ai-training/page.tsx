import WithoutQuestionnaire from '@/components/dashboardLayout/aiTraining/WithoutQuestionnaire';
import WithQuestionnaire from '@/components/dashboardLayout/aiTraining/WithQuestionnaire';
import React from 'react'

export default function page() {
    const isQuestionnaire = true;
  return (
    <div>
        {!isQuestionnaire && <WithoutQuestionnaire />}
        {isQuestionnaire && <WithQuestionnaire />}
    </div>
  )
}
