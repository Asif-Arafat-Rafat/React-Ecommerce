import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { useState, useEffect, useRef } from "react";

export function Navbar() {
    const [visible, setVisible] = useState(true);
    const [searchOpen, setSearchOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const lastScrollY = useRef(0);
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            console.log(currentScrollY, lastScrollY.current);
            // Show if scrolling up, hide if scrolling down (and scrolled past 10px)
            if (currentScrollY > lastScrollY.current && currentScrollY > 30) {
                setVisible(false);
                setSearchOpen(false); // Auto-close search on scroll
            } else if(currentScrollY<lastScrollY.current && currentScrollY < 30) {
                console.log("top");
                setScrolled(false);
            }
            else {
                setVisible(true);
                setScrolled(true); 
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav 
            className={`fixed top-0 left-0 w-full h-20 px-6 md:px-12 flex items-center justify-between z-50 transition-all duration-500 ease-in-out
            ${visible ? "translate-y-0" : "-translate-y-full"} 
            ${scrolled? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"}`}
        >
            {/* Left: Logo & Search */}
            <div className="flex items-center gap-6">
                <h1 className="text-amber-500 text-3xl font-black tracking-tighter">LOGO</h1>
                
                <div className="relative flex items-center">
                    <input 
                        type="text" 
                        placeholder="Search products..." 
                        className={`transition-all duration-300 ease-in-out border border-amber-200 bg-white/50 px-4 py-2 rounded-full outline-none focus:ring-2 focus:ring-amber-400
                        ${searchOpen ? "w-64 opacity-100" : "w-0 opacity-0 pointer-events-none"}`}
                    />
                    <button 
                        onClick={() => setSearchOpen(!searchOpen)}
                        className={`p-2 rounded-full transition-colors ${searchOpen ? "text-amber-600 bg-amber-50" : "text-amber-500 hover:bg-amber-50"}`}
                    >
                        <FaSearch size={20} />
                    </button>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-4">
                {/* Cart Button */}
                <button className="group flex items-center gap-3 bg-amber-400 hover:bg-amber-500 transition-colors pl-4 pr-1 py-1 rounded-full text-amber-950 font-bold">
                    <span className="text-sm">Cart</span>
                    <div className="bg-white p-2 rounded-full shadow-sm">
                        <FaShoppingCart className="text-amber-600" />
                    </div>
                </button>

                {/* Profile Button */}
                <button className="group flex items-center gap-3 bg-amber-400 hover:bg-amber-500 transition-colors pl-4 pr-0.5 py-0.5 rounded-full text-amber-950 font-bold">
                    <span className="text-sm">Account</span>
                    <CgProfile size={40} className="text-amber-950 group-hover:scale-105 transition-transform" />
                </button>
            </div>
        </nav>
    );
}