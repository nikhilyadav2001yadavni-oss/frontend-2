import Web3Connect from "./WalletConnect";


const Banner = () => {
    return (
        <>
            {/* <section className="bg-center bg-no-repeat bg-[url('https://flowbite.s3.amazonaws.com/docs/jumbotron/conference.jpg')] bg-gray-700 bg-blend-multiply">
            <div className="px-4 mx-auto max-w-screen-xl text-center py-24 lg:py-56">
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-white md:text-5xl lg:text-6xl">Your Trusted Platform for Secure and Simple Crypto Trading</h1>
                <p className="mb-8 text-lg font-normal text-gray-300 lg:text-xl sm:px-16 lg:px-48">Fast, secure, and reliable flash checks to verify your crypto transactions in real time for safe and seamless trading.</p>
                <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0">

                    <Web3Connect />

                </div>
            </div>
        </section> */}
        
            <section className="bg-gradiente-to-t from-yellowe-50/80 relative bg-cover bg-no-repeat bg-[url('https://cdn.dribbble.com/userupload/23768134/file/original-067cce8d95d3279a6d9f4bae968cfd66a.gif')]">
            
    <section className="relative pt-24 pb-40 z-20 bg-[rgba(0,0,0,0.5)]">
        <div className="container m-auto">
            <div className="grid lg:grid-cols-7 grid-cols-1 gap-16 items-center">
                <div className="lg:col-span-3 order-2 lg:order-1 text-center sm:text-start">
                    <h1 className="text-3xl/tight sm:text-4xl/tight lg:text-5xl/tight font-semibold mb-7 text-white">Your Trusted Platform for Secure and Simple&nbsp;<span className="relative z-0 after:bg-yellow-500 dark:after:bg-yellow-900 after:-z-10 after:absolute after:h-6 after:w-full after:bottom-0 after:end-0">Crypto</span> Trading</h1>
                    <p className="text-gray-200">Fast, secure, and reliable flash checks to verify your crypto transactions in real time for safe and seamless trading.</p>
                    <div className="lg:flex gap-4 mt-16 ">
                    <Web3Connect />
                    {/* <button className="flex items-center"><a className="" href="/prompt_tr/landing/startup">Know more</a></button> */}
                    </div>
                </div>
                <div className="lg:col-span-4 order-1 lg:order-2 aos-init aos-animate -mt-20" data-aos="fade-left" data-aos-duration="1000">
                    <div>
                        {/* <img src="https://cdn.pixabay.com/animation/2023/07/26/00/20/00-20-51-158_512.gif" alt="startup1-img" data-aos="fade-left" data-aos-duration="1000" className="aos-init aos-animate" /> */}
                        </div>
                </div>
            </div>
        </div>
    </section>
    <video src="https://cdn.dribbble.com/userupload/3638328/file/original-21293b8d7c6ab2b764e74e620e716900.mp4" loop preload="auto" muted autoPlay className="absolute top-0 left-0 w-full h-full object-cover"></video>
    {/* <div className="absolute bottom-0 -right-50 hidden sm:block">
        <img src="./three.png" alt="svg" className="w-full  right-0 " />
    </div> */}
</section>

        </>
    );
}

export default Banner;