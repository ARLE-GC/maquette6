import React, {useEffect, useRef} from "react";
import { FaUser, FaShoppingBag, FaSearch } from "react-icons/fa";
import gsap from "gsap";
import SplitText from "gsap/SplitText";


const App = () => {
  const botRef = useRef(null);
  const fruitRef = useRef(null);
  const fruit2Ref = useRef(null);
  const fruit3Ref = useRef(null);
  const fruit4Ref = useRef(null);
  const fruit5Ref = useRef(null);
  const fruit6Ref = useRef(null);
  const textRef = useRef(null);
  const text2Ref = useRef(null);
  const h1Ref = useRef(null);

  useEffect (() => {
    gsap.fromTo(botRef.current, {
      scale: 0.3, 
      rotation: -25,
       opacity: 0,
        x: -300 
      },{ 
    scale: 1, 
    rotation: 0, 
    opacity: 2, 
    x: 0, 
    duration: 2.2, 
    ease: "elastic.out(1.5, 0.4)"
  });
    

    gsap.fromTo(fruitRef.current, {
      opacity: 0},{
      y: -50,             
    opacity: 5,
    duration: 3,
    delay: 0.3,
    ease: "bounce.out",
           
    transformOrigin: "center center",
      
    });

     gsap.fromTo(fruit2Ref.current, {
      opacity: 0},{
      y: -5,             
    opacity: 5,
    duration: 3,
    delay: 0.3,
    ease: "bounce.out",
    repeat: 0,         
    yoyo: true,         
    transformOrigin: "center center",
      
    });

    gsap.to(fruit3Ref.current, {
       scale: 1.2,              // 🔍 zoom (130%)
      duration: 0.8,           // durée du zoom
      ease: "power3.inOut",    // mouvement fluide
      yoyo: true,              // revient à la taille d'origine
      repeat: 1,              // boucle infinie (met 0 si tu veux qu'une fois)
      transformOrigin: "center center", 
    });

     gsap.to(fruit4Ref.current, {
       scale: 1.2,              // 🔍 zoom (130%)
      duration: 1,           // durée du zoom
      ease: "power3.inOut",    // mouvement fluide
      yoyo: true,              // revient à la taille d'origine
      repeat: 1,              // boucle infinie (met 0 si tu veux qu'une fois)
      transformOrigin: "center center", 
    });

     gsap.to(fruit5Ref.current, {
       scale: 1.2,              // 🔍 zoom (130%)
      duration: 1.2,           // durée du zoom
      ease: "power3.inOut",    // mouvement fluide
      yoyo: true,              // revient à la taille d'origine
      repeat: 1,              // boucle infinie (met 0 si tu veux qu'une fois)
      transformOrigin: "center center", 
    });

     gsap.to(fruit6Ref.current, {
       scale: 1.2,              // 🔍 zoom (130%)
      duration: 1.4,           // durée du zoom
      ease: "power3.inOut",    // mouvement fluide
      yoyo: true,              // revient à la taille d'origine
      repeat: 1,              // boucle infinie (met 0 si tu veux qu'une fois)
      transformOrigin: "center center", 
    });


    gsap.fromTo(textRef.current, {
      opacity: 0,
    },{
      opacity: 2,
      y: 10,
      duration: 3,
      delay: 0.1,
      ease: "power2.out",
       
    });

    gsap.fromTo(text2Ref.current, {
      opacity: 0,
      
    },{
      opacity: 2,
      y: 7,
      duration: 3,
      delay: 0.1,
      ease: "power2.out",
       
    });
    
  }, []);
  


  return (
    <section className="relative bg-gradient-to-br from-lime-200 to-lime-100 min-h-screen overflow-hidden max-w-sceen mx-auto  py-1 flex flex-col lg:flex-row lg:items-center space-y-170 p-2">
       <img
        src="./image/Vector 1.png"
        alt=""
        className="absolute top-0 left-17 w-full "
      />
      <div>
        <img src="./image/bg.png" alt="" className="absolute top-35 left-24 "/>
      </div>
    
      <header className="flex justify-between items-center py-15 px-50 absolute space-x-100">
        
        
        <div className="flex items-center space-x-2">
          <img src="./image/Frame.png" alt="" className="w-10 " />
          <h1 ref={h1Ref} className="text-xl font-bold knewave-regular text-[#690073]">
            PURE <br /> JUICE
            
          </h1>
        </div>

        
       

        
        <div className="flex items-center space-x-6">
           <nav>
          <ul className="flex space-x-12 text-lg font-medium">
            <li><a href="#" className="hover:text-[#5C2D0C]">Home</a></li>
            <li><a href="#" className="hover:text-[#5C2D0C]">About</a></li>
            <li><a href="#" className="hover:text-[#5C2D0C]">Contact</a></li>
          </ul>
        </nav>
          <div className="flex items-center bg-lime-100 px-3 py-2 rounded-3xl shadow-inner">
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none px-2 text-gray-700 relative"
            />
            <FaSearch className="text-gray-600" />
          </div>
          <div>
            <FaShoppingBag className="text-2xl text-gray-800 cursor-pointer" />
            <span className="rounded-4xl text-xs bg-red-600 text-white absolute top-19 left-315 px-1 py-0">
              2
            </span>
          </div>
          <FaUser className="text-2xl text-gray-800 cursor-pointer" />
        </div>
      </header>

      <div className="flex flex-col lg:flex-row items-center justify-between px-40 py-24   absolute mt-10 lg:mt-20">
        
        <div className="relative flex justify-center items-center">
         
          <span ref={text2Ref} className="absolute top-33 right-148 text-[#520C24] text-6xl inspiration-regular">
            Kiwi
          </span>
          <img src="./image/Vector 4.png" alt="" className='absolute bottom-99 top-49 right-145 '/>
        <img ref={botRef} src="./image/Frame 1.png" alt="" className='size-[33%]'/>
        
        <img src="./image/Vector 6.png" alt="" className='absolute bottom-99 top-84 right-80 '/>
        

          

          <img
          ref={fruit2Ref}
            src="./image/png 1.png"
            alt=""
            className="w-[350px] relative    -top-20 right-35"
          />

          
          <img
          ref={fruitRef}
            src="./image/pngw 1.png"
            alt=""
            className="absolute bottom-0 -left-35 w-[340px]"
          />
        </div>

        
        <div ref={textRef} className="lg:w-1/2 text-center lg:text-left space-y-1  mt-10 lg:mt-0 ">
          <h2 className="text-4xl font-bold text-black">
            Refresh Your Day with
          </h2>
          <h1 className="text-9xl font-handwriting text-black leading-tight just-another-hand-regular">
            Nature’s Best Juices
            <img src="./image/Vector 3.png" alt="" className="relative -top-12 left-5"/>
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Made with fresh, organic ingredients to fuel your body and nourish your soul.
            Taste the difference of pure, cold-pressed goodness.
          </p>

          
          <div className="flex justify-center lg:justify-start space-x-6 mt-8">
            <img ref={fruit3Ref} src="./image/Component 1.png" alt="Orange" className="w-20" />
            <img ref={fruit4Ref} src="./image/Component 2.png" alt="Plum" className="w-20" />
            <img ref={fruit5Ref} src="./image/Component 3.png" alt="Kiwi" className="w-20" />
            <img ref={fruit6Ref} src="./image/Component 4.png" alt="Strawberry" className="w-20" />
          </div>

         
          <div className="">
            <button className="mt-8 bg-gradient-to-r from-lime-600 to-green-700 text-white text-lg font-semibold px-8 py-3 rounded-full shadow-md hover:opacity-90 transition cursor-pointer">
            Browse Our Juices
          </button>
          </div>
        </div>
      </div>

      
     
    </section>
  );
};

export default App;
 