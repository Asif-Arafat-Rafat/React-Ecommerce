import { ChevronDown, RotateCcw } from "lucide-react";

export function Sidebar() {
  return (
    <div className="flex h-screen w-[20vw] min-w-[260px] flex-col bg-white text-slate-900 border-r border-slate-200 p-6 overflow-y-auto">
      
      {/* Header with Reset */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold">Filters</h2>
        <button className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors">
          <RotateCcw size={14} />
          Reset
        </button>
      </div>
      {/* Collection Selection */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="font-bold text-sm uppercase tracking-wider text-slate-500">Collections</span>
          <ChevronDown size={16} className="text-slate-400" />
        </div>
        <div className="space-y-3">
          {["Summer 2024", "Essential Tech", "Limited Edition", "Streetwear"].map((item) => (
            <label key={item} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-all cursor-pointer" 
              />
              <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                {item}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Control */}
      <div className="mb-8">
        <span className="block font-bold text-sm uppercase tracking-wider text-slate-500 mb-6">Price Range</span>
        <div className="px-2">
          {/* Custom Range Slider Styling */}
          <input 
            type="range" 
            min="0" 
            max="1000" 
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" 
          />
          <div className="flex justify-between mt-4">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Min</span>
              <span className="font-semibold text-sm">$0</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Max</span>
              <span className="font-semibold text-sm">$1,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="mb-8">
        <span className="block font-bold text-sm uppercase tracking-wider text-slate-500 mb-4">Minimum Rating</span>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button 
              key={star} 
              className="flex-1 py-2 border border-slate-200 rounded-md text-xs font-bold hover:bg-slate-50 hover:border-blue-500 transition-all"
            >
              {star}★
            </button>
          ))}
        </div>
      </div>

      {/* Apply Button */}
      <button className="mt-auto w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg active:scale-[0.98]">
        Apply Filters
      </button>
    </div>
  );
}