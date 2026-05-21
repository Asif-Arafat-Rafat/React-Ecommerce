import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
export function Offer() {
    const offers=[{ title: "Special Offer", description: "Get 50% off on all items!" },{ title: "Limited Time Deal", description: "Buy one, get one free!" },{ title: "Special Offer", description: "Get 50% off on all items!" },{ title: "Limited Time Deal", description: "Buy one, get one free!" }]
    useEffect(()=>{
        gsap.to(".offer_container", {
        x: "-50%",
        ease: "none",
        duration: 8,
        repeat: -1
    })},[]
    )
    return (<>
    <div className={`bg-red-500 w-full overflow-hidden`}>
        <div className="flex w-max whitespace-nowrap hover:paused offer_container ">
            {offers.map((offer, index) => (
                <div key={index} className=" w-auto flex  mr-[15vw]">
                    <h2>{offer.title}:</h2>
                    <p>{offer.description}</p>
                </div>
            ))}
        </div>
    </div>
    </>)
}