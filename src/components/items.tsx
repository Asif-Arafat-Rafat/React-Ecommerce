import { useState } from "react";
import { Item } from "./item";
import { FaArrowRightLong } from "react-icons/fa6";

export function ItemList() {

    return(<>
        <div className="w-full mx-3 rounded-sm border-[1px] border-gray-300 gap-4 mt-6 "> 
            <div className="w-auto h-[50px] bg-blue-200 m-2"> 
            </div>
            <div className="w-auto h-[3px] bg-black m-2"> </div>
            <div className="w-auto h-80 m-3 flex gap-2">
                <Item
                    image="src/assets/moon_lamp.jpg"
                    name="Moon Lamp"
                    price={800}
                    category="Decor"
                    rating={4.5}
                    review={120}
                />
                <Item
                    image="src/assets/moon_lamp.jpg"
                    name="Moon Lamp"
                    price={800}
                    category="Decor"
                    rating={4.5}
                    review={120}
                />               <Item
                    image="src/assets/moon_lamp.jpg"
                    name="Moon Lamp"
                    price={800}
                    category="Decor"
                    rating={4.5}
                    review={120}
                />
                <Item
                    image="src/assets/moon_lamp.jpg"
                    name="Moon Lamp"
                    price={800}
                    category="Decor"
                    rating={4.5}
                    review={120}
                />
                <div className="group relative flex-1 h-80 overflow-hidden rounded-2xl bg-slate-900 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3">
        
        {/* Icon */}
        <FaArrowRightLong className="text-white size-[120px] p-6 border-white border-2 rounded-full" />
        
        {/* Text */}
        <span className="text-white text-lg font-medium tracking-wide uppercase">
          See All
        </span>
        
      </div>
                </div>

            </div>
        </div>
    </>);
}