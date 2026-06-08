// 'use client';

// import { useGSAP } from '@gsap/react';
// import gsap from 'gsap';
// import { useState, useEffect } from 'react';


// gsap.registerPlugin(useGSAP);

// export default function Template({ children }: { children: React.ReactNode }) {
//     const [hydrated, setHydrated] = useState(false);

//     // useGSAP(() => {
//     //     const tl = gsap.timeline();

//     //     tl.to('.page-transition--inner', {
//     //         yPercent: 0,
//     //         duration: 0.2,
//     //     })
//     //         .to('.page-transition--inner', {
//     //             yPercent: -100,
//     //             duration: 0.2,
//     //         })
//     //         .to('.page-transition', {
//     //             yPercent: -100,
//     //         });
//     // });
//     useGSAP(() => {
//     if (!hydrated) return;

//     const tl = gsap.timeline();
//     tl.to('.page-transition--inner', { yPercent: 0, duration: 0.2 })
//         .to('.page-transition--inner', { yPercent: -100, duration: 0.2 })
//         .to('.page-transition', { yPercent: -100 });
// }, [hydrated]);


//     useEffect(() => {
//     setHydrated(true);
//     }, []);

//     return (
//         <div>
//             <div className="page-transition w-screen h-screen fixed top-0 left-0 bg-background-light z-[5]">
//                 <div className="page-transition--inner w-screen h-screen fixed top-0 left-0 bg-primary z-[5]"></div>
//             </div>
//             {children}
//         </div>
//     );
// }

'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

gsap.registerPlugin(useGSAP);

function TemplateComponent({ children }: { children: React.ReactNode }) {
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        setHydrated(true);
    }, []);

    useGSAP(() => {
        if (!hydrated) return;

        // Set initial
        gsap.set('.page-transition--inner', { yPercent: 100 });

        const tl = gsap.timeline();
        tl.to('.page-transition--inner', { yPercent: 0, duration: 0.2 })
            .to('.page-transition--inner', { yPercent: -100, duration: 0.2 })
            .to('.page-transition', { yPercent: -100 });
    }, [hydrated]);

    return (
        <div>
            <div className="page-transition w-screen h-screen fixed top-0 left-0 bg-background-light z-[5]">
                <div className="page-transition--inner w-screen h-screen fixed top-0 left-0 bg-primary z-[5]"></div>
            </div>

            {children}
        </div>
    );
}

// 🚀 FIX HYDRATION: Disable SSR
export default dynamic(() => Promise.resolve(TemplateComponent), {
    ssr: false,
});
