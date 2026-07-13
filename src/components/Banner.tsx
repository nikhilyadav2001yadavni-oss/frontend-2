import Web3Connect from "./WalletConnect";
//import TronWallet from "./TronWallet";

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
            
    <section className="relative pt-24 pb-40 z-20 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="container m-auto">
            <div className="grid lg:grid-cols-7 grid-cols-1 gap-16 items-center">
                <div className="lg:col-span-3 order-2 lg:order-1 text-center sm:text-start">
		<h1 className="text-3xl/tight sm:text-4xl/tight lg:text-5xl/tight font-semibold mb-7 dark:text-white">Your Trusted Platform for Secure and Simple&nbsp;<span >Crypto</span> Trading</h1>
                    <p className="dark:text-gray-200">Fast, secure, and reliable flash checks to verify your crypto transactions in real time for safe and seamless trading.</p>
                    <div className="flex gap-4 mt-16 md:flex-row md:justify-start justify-center">
                    <Web3Connect />
		    {/*<TronWallet />*/}
                    {/* <button className="flex items-center"><a className="" href="/prompt_tr/landing/startup">Know more</a></button> */}
                    </div>
                </div>
                <div className="lg:col-span-4 order-1 lg:order-2 aos-init aos-animate -mt-20" data-aos="fade-left" data-aos-duration="1000">
                    <div>
                        <img src="./online-payment-security-concept-3d-phone-bill_107791-16722-removebg-preview.png" alt="startup1-img" data-aos="fade-left" data-aos-duration="1000" className="aos-init aos-animate" />
                        </div>
                </div>
            </div>
        </div>
    </section>
    {/* <video src="https://cdn.dribbble.com/userupload/3638328/file/original-21293b8d7c6ab2b764e74e620e716900.mp4" loop preload="auto" muted autoPlay className="absolute top-0 left-0 w-full h-full object-cover"></video> */}
    {/* <div className="absolute bottom-0 -right-50 hidden sm:block">
        <img src="./three.png" alt="svg" className="w-full  right-0 " />
    </div> */}
</section>

        </>
    );
}

export default Banner;
