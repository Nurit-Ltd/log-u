'use client';

import Image from 'next/image';

const executives = [
  {
    name: 'Rui Talhadas',
    role: 'CEO',
    image: '/man1.png',
  },
  {
    name: 'Paulo Silva',
    role: 'COO',
    image: '/man2.png',
  },
];
export default function meetSection() {
  return (
    <section className="bg-[#0B1120] text-white py-16 px-4 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto rounded-2xl bg-gradient-to-r from-[#3974D9] to-[#4A90E2] p-10 relative overflow-hidden">
        <div className=" top-0 left-0 w-full h-full bg-[url('/Frame 61.png')] bg-cover opacity-20 z-30"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-semibold">Let's Meet Tomorrow</h2>
            <p className="mt-4 text-gray-200 font-regular">
              We find that the best way to discuss the specific expectations and requirements of our clients' software development projects is by meeting with them in person.
            </p>
          </div>
          <div className="md:w-1/2 flex flex-col md:flex-row gap-6">
            {executives.map((exec, index) => (
              <div key={index} className="bg-white bg-opacity-10 backdrop-blur-lg p-6 rounded-lg text-start flex flex-col items-start shadow-lg">
                <Image
                  src={exec.image}
                  alt={exec.name}
                  width={60}
                  height={60}
                  className="rounded-full border-2 border-white"
                />
                <h4 className="text-lg font-semibold mt-4">{exec.name}</h4>
                <p className="text-sm text-gray-300">{exec.role}</p>
                <button className="mt-4 px-1 py-1 lg:px-4 lg:py-2 bg-white text-blue-700 font-regular rounded-full flex items-center gap-2 hover:bg-slate-400">
                  REQUEST A MEETING →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
