import { ShoppingCart, Eye } from "lucide-react"; // Optional: Using Lucide for icons
import { Rating } from "./reui/rating";

type ItemProps = {
    image: string;
    name: string;
    price: number;
    category?: string;
    rating?: number;
    review?: number;
};

export function Item({ image, name, price, category = "Collection", review, rating = 5 }: ItemProps) {
    return (
        <div className="group relative w-64 mr-3 h-80 overflow-hidden rounded-2xl bg-slate-900 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
            {/* Image Layer */}
            <img 
                src={image} 
                alt={name} 
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:blur-[2px] group-hover:opacity-40" 
            />

            {/* View Details Button (Centered over image, only visible on hover) */}
            <button className="absolute top-[40%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <span className="flex items-center gap-2 border px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition ">
                    View Details
                </span>
            </button>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Content Container */}
            <div className="absolute inset-0 flex flex-col justify-end p-5">
                
                {/* Category/Badge */}
                <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400 opacity-0 transition-all duration-300 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                    {category}
                </span>

                {/* Name & Price */}
                <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-bold text-white truncate pr-2">
                        {name}
                    </h3>
                    <span className="text-lg font-semibold text-blue-300">
                        ${price.toFixed(2)}
                    </span>
                </div>

                {/* Hidden Buy Now / Add to Cart Section (Reveals on Hover) */}
                <div className="max-h-0 overflow-hidden transition-all duration-500 group-hover:max-h-32">
                    <div className="flex items-center mb-3">
                        <Rating rating={rating} />
                        <p className="ml-2 text-xs text-gray-300">
                            {rating.toFixed(1)} ({review ?? 0})
                        </p>
                    </div>

                    {/* Button Group */}
                    <div className="flex gap-2">
                        <button className="flex-1 rounded-lg bg-blue-600 py-2 text-xs font-bold text-white transition-all hover:bg-blue-500 active:scale-95">
                            Buy Now
                        </button>
                        <button 
                            title="Add to Cart"
                            className="flex items-center justify-center w-10 h-9 rounded-lg bg-white/10 border border-white/20 text-white transition-all hover:bg-white hover:text-black active:scale-95"
                        >
                            <ShoppingCart size={18} />
                        </button>
                    </div>
                    
                    {/* Optional: View Details Link at bottom */}
                </div>
            </div>

            {/* Decorative Corner */}
            <div className="absolute -right-12 -top-12 h-24 w-24 rounded-full bg-blue-500/10 blur-2xl transition-all duration-500 group-hover:bg-blue-500/30" />
        </div>
    );
}