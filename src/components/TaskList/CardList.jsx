import React from 'react'

const CardList = ({data}) => {
  return (
    <div id='card-List'
    className="h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-6 px-10">
  
  <div className="flex shrink-0 flex-col h-full w-[300px] bg-amber-400 rounded-xl p-5">
    <div className="flex justify-between items-center">
      <h3 className="bg-red-600 text-xs px-3 py-1 rounded-xl">{data.categories}</h3>
      <h4 className="text-xs">20 Feb 2025</h4>
    </div>

    <h2 className="mt-4 text-xl font-semibold">{data.title}</h2>

    <p className="text-sm mt-2">
      {data.description}
    </p>
  </div>

  <div className="flex shrink-0 flex-col h-full w-[300px] bg-amber-400 rounded-xl p-5">
    <div className="flex justify-between items-center">
      <h3 className="bg-red-600 text-xs px-3 py-1 rounded-xl">High</h3>
      <h4 className="text-xs">20 Feb 2025</h4>
    </div>

    <h2 className="mt-4 text-xl font-semibold">Make a YouTube video</h2>

    <p className="text-sm mt-2">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
    </p>
  </div>

  <div className="flex shrink-0 flex-col h-full w-[300px] bg-amber-400 rounded-xl p-5">
    <div className="flex justify-between items-center">
      <h3 className="bg-red-600 text-xs px-3 py-1 rounded-xl">High</h3>
      <h4 className="text-xs">20 Feb 2025</h4>
    </div>

    <h2 className="mt-4 text-xl font-semibold">Make a YouTube video</h2>

    <p className="text-sm mt-2">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
    </p>
  </div>

  <div className="flex shrink-0 flex-col h-full w-[300px] bg-amber-400 rounded-xl p-5">
    <div className="flex justify-between items-center">
      <h3 className="bg-red-600 text-xs px-3 py-1 rounded-xl">High</h3>
      <h4 className="text-xs">20 Feb 2025</h4>
    </div>

    <h2 className="mt-4 text-xl font-semibold">Make a YouTube video</h2>

    <p className="text-sm mt-2">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
    </p>
  </div>

  <div className="flex shrink-0 flex-col h-full w-[300px] bg-amber-400 rounded-xl p-5">
    <div className="flex justify-between items-center">
      <h3 className="bg-red-600 text-xs px-3 py-1 rounded-xl">High</h3>
      <h4 className="text-xs">20 Feb 2025</h4>
    </div>

    <h2 className="mt-4 text-xl font-semibold">Make a YouTube video</h2>

    <p className="text-sm mt-2">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
    </p>
  </div>

  <div className="flex shrink-0 flex-col h-full w-[300px] bg-amber-400 rounded-xl p-5">
    <div className="flex justify-between items-center">
      <h3 className="bg-red-600 text-xs px-3 py-1 rounded-xl">High</h3>
      <h4 className="text-xs">20 Feb 2025</h4>
    </div>

    <h2 className="mt-4 text-xl font-semibold">Make a YouTube video</h2>

    <p className="text-sm mt-2">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
    </p>
  </div>

  <div className="flex shrink-0 flex-col h-full w-[300px] bg-amber-400 rounded-xl p-5">
    <div className="flex justify-between items-center">
      <h3 className="bg-red-600 text-xs px-3 py-1 rounded-xl">High</h3>
      <h4 className="text-xs">20 Feb 2025</h4>
    </div>

    <h2 className="mt-4 text-xl font-semibold">Make a YouTube video</h2>

    <p className="text-sm mt-2">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
    </p>
  </div>

</div>

  );
};
export default CardList;