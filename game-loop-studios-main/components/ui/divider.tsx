export const Divider = () => {
  return (
    <div className="flex items-center justify-center py-6">
      <div className="flex items-center w-full max-w-2xl">
        {/* Left tapered line using rounded borders and gradients */}
        <div className="flex-1 relative h-[2px]">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-400 to-white rounded-full"></div>
        </div>

       

          <div className="flex gap-2 items-center px-4">
          <div className="w-1 h-1 bg-white rotate-45"></div>
          <div className="w-1.5 h-1.5 bg-white rotate-45"></div>
          <div className="w-2 h-2 bg-white rotate-45"></div>
          <div className="w-2.5 h-2.5 bg-white rotate-45"></div>
          <div className="w-2 h-2 bg-white rotate-45"></div>
          <div className="w-1.5 h-1.5 bg-white rotate-45"></div>
          <div className="w-1 h-1 bg-white rotate-45"></div>
        </div>

         <div className="flex-1 relative h-[2px]">
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black-400 to-white rounded-full ">
          </div>
        
        </div>
      </div>
    </div>
  );
};
