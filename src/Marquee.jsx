
const Marquee = () => {
  return (
    <div className="flex flex-cols items-center">
        <h2 className=" text-4xl text-black font-bold">OUR PARTNERS</h2>
<div className='overflow-hidden bg-white'>

    <div className='flex w-max animate-ticker text-[30px]'>
        <div className='flex shrink-0 items-center gap-8 pr-8 whitespace-nowrap'>
            <span>Nishat</span>
            <span>ORDLE:Turkey</span>
            <span>Q-Tech</span>
            <span>Q-Tech</span>
            <span>Q-Tech</span>
            <span>Q-Tech</span>
            <span>Q-Tech</span>

        </div>
        <div className='flex shrink-0 items-center gap-8 pr-8 whitespace-nowrap' aria-hidden='true'>
            <span>Q-Tech</span>
            <span>Q-Tech</span>
            <span>Q-Tech</span>
            <span>Q-Tech</span>
            <span>Q-Tech</span>
            <span>Q-Tech</span>
            <span>Q-Tech</span>

        </div>
    </div>

</div>
</div>
  )
}

export default Marquee