import { Button } from '@/components/ui/button';
import SvgEditPen from '@/components/ui/icons/EditPen';
import Image from 'next/image';
import PupProfileModal from './PupProfileModal';

const pupData = {
  name: 'JOJO',
  age: '2 years',
  weight: '15 kg',
  breed: 'Golden Retriever',
  gender: 'Male',
  birthday: '3/15/2021',
  imageUrl: '/Images/dashboard/profile/jojo.jpg',
  specialNotes: 'Very active and friendly. Loves to play fetch and swim. Great with kids and other dogs. Needs plenty of exercise and mental stimulation.'
};

export default function PupDetails() {
  return (
    <section className='mt-8 bg-white p-8 rounded-2xl'>
      <header className='flex items-center mb-12'>
        <div className='w-full'>
          <h1 className='heading2'>Pup Profile</h1>
          <p className='text-subheading mt-2'>Complete information about your furry friend</p>
        </div>
        <Button>
          <SvgEditPen className='text-white' /> <PupProfileModal pup={pupData} />
        </Button>
      </header>

      <div className='flex flex-col md:flex-row md:justify-between text-start gap-10'>
        <div className='flex flex-col sm:flex-row gap-12 items-center'>
          <Image
            src={pupData.imageUrl}
            alt={`${pupData.name} the ${pupData.breed}`}
            height={160}
            width={160}
            className='rounded-lg object-cover' 
          />

          <dl>
            <dt className='text-heading text-sm mb-2 leading-4'>Pup Name</dt>
            <dd className='text-[#42A7F0] text-2xl mb-5 leading-7'>{pupData.name}</dd>

            <dt className='text-heading text-sm mb-2  leading-4'>Age</dt>
            <dd className='text-heading text-xl mb-5 leading-6 font-normal'>{pupData.age}</dd>

            <dt className='text-heading text-sm mb-2  leading-4'>Weight</dt>
            <dd className='text-heading text-xl mb-5 leading-6 font-normal'>{pupData.weight}</dd>
            
            <dt className='text-heading text-sm mb-2  leading-4'>Special Notes</dt>
            <dd className='text-subheading text-sm leading-6 font-normal'>{pupData.specialNotes}</dd>
          </dl>
        </div>

        {/* Second column for other details */}
        <dl>
          <dt className='text-heading mb-2  text-sm leading-4'>Breed</dt>
          <dd className='text-heading text-xl mb-5 leading-6 font-normal'>{pupData.breed}</dd>

          <dt className='text-heading mb-2  text-sm leading-4'>Gender</dt>
          <dd className='text-heading text-xl mb-5 leading-6 font-normal'>{pupData.gender}</dd>

          <dt className='text-heading mb-2  text-sm leading-4'>Birthday</dt>
          <dd className='text-heading text-xl mb-5 leading-6 font-normal'>{pupData.birthday}</dd>
        </dl>
      </div>

    </section>
  );
}