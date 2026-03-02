import gsap from 'gsap';
import React, { useLayoutEffect, useRef } from 'react'

const Section = () => {
    const container = useRef(null);
    useLayoutEffect(()=>{
        const ctx = gsap.context(()=>{
            let value = 0.75;
            let step = 0.09;
            let direction = 1;
            
            Array.from(container.current.children).forEach((ele)=>{
                const eleHeight = ele.getBoundingClientRect().height;
                const animate = gsap.fromTo(ele,{
                    y:0,
                    duration:1,
                    ease:"power3.in"
                },{
                    y:container.current.getBoundingClientRect().height-eleHeight,
                    duration:2,
                    ease:"power1.inOut",
                    repeat:-1,
                    yoyo:true
                }).progress(value);
                value += step*direction;
                if(value >= 1){
                    direction = -1;
                }else if(value <=0 && direction == -1){
                    direction=1;
                }
            })
    
        });
        return ()=>ctx.revert();
        
    },[])
  return (
    <>
    <div className='w-screen h-screen flex items-center'>

    <div ref={container} className='w-screen h-[25vh] border-neutral-400 relative flex justify-center gap-2'>
        {Array.from({ length: 20 }, (_, i) => (<><span className='size-[15vh] bg-neutral-200 border border-neutral-700 rounded-full shrink-0'></span></>))}
    </div>
    </div>
    </>
  )
}

export default Section