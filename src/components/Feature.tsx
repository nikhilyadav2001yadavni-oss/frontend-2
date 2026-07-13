// import CardBox from "./CardBox";

import { LuCircleCheckBig } from "react-icons/lu";


const Feature = () => {
    const companyName = import.meta.env.VITE_APP_NAME;
    return (
        <>
            <section id="about" className="pt-[20px] bg-white dark:bg-gray-900">
                <div className="container mx-auto px-4 lg:px-0">
                    <div className="pb-[100px]">
                        <div className="flex flex-wrap items-center mx-[-16px]">
                            <div className="w-full lg:w-1/2 px-4">
                                <div className="mb-12 lg:mb-0 max-w-[570px] wow fadeInUp" data-wow-delay=".15s">
                                    <h2 className="text-black dark:text-white font-bold text-3xl sm:text-4xl md:text-[45px] lg:text-4xl xl:text-[40px] leading-tight sm:leading-tight md:leading-tight lg:leading-tight xl:leading-tight mb-6">
                                        Take Your First Steps to Becoming a Bitcoiner Today!
                                    </h2>
                                    <p className="font-medium text-body-color text-base sm:text-base leading-relaxed sm:leading-relaxed mb-11 dark:text-white">
                                        At {companyName}, we specialize in providing fast, secure, and reliable scanmycrypto services for cryptocurrency transactions. Our mission is to ensure that your digital assets are verified and authenticated in real-time, allowing for safe and seamless trading.
                                        With cutting-edge technology and a team of experts, we prioritize your security, speed, and trust, helping you stay ahead in the rapidly evolving world of crypto.
                                    </p>
                                    <div className="flex flex-wrap mx-[-12px]">
                                        <div className="w-full sm:w-1/2 lg:w-full xl:w-1/2 px-3 dark:text-white">
                                            <p className="flex items-center text-body-color text-lg font-medium mb-5">
                                                <span className="w-[30px] h-[30px] flex items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary mr-4">
                                                    <LuCircleCheckBig />
                                                </span>
                                                Instant Verification
                                            </p>
                                            <p className="flex items-center text-body-color text-lg font-medium mb-5">
                                                <span className="w-[30px] h-[30px] flex items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary mr-4">
                                                <LuCircleCheckBig />
                                                </span>
                                                Advanced Security
                                            </p>
                                            <p className="flex items-center text-body-color text-lg font-medium mb-5">
                                                <span className="w-[30px] h-[30px] flex items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary mr-4">
                                                <LuCircleCheckBig />
                                                </span>
                                                User-Centric Service
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full lg:w-1/2 px-4">
                                <div className="text-center lg:text-right wow fadeInUp" data-wow-delay=".2s">
                                    <img src="./two.png" alt="about-image" className="max-w-full mx-auto lg:mr-0" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <section className="bg-white dark:bg-gray-900 px-4">
                <div className="py-4 px-1 mx-auto lg:py-6">
                    <div
                        className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-8 md:p-12">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="h-50 md:h-100">
                                <img src="./about-us.png" className="h-50 md:h-100" />
                            </div>
                            <div className="">
                                <h2 className="text-gray-900 dark:text-white text-3xl font-extrabold mb-2">
                                    Take Your First Steps to Becoming a Bitcoiner Today!
                                </h2>
                                <p className="text-base font-normal text-gray-500 dark:text-gray-400 mb-2">
                                    At scanmycrypto, we specialize in providing fast, secure, and reliable scanmycrypto services for cryptocurrency transactions. Our mission is to ensure that your digital assets are verified and authenticated in real-time, allowing for safe and seamless trading.
                                </p>
                                <p className="text-base font-normal text-gray-500 dark:text-gray-400 mb-4">
                                    With cutting-edge technology and a team of experts, we prioritize your security, speed, and trust, helping you stay ahead in the rapidly evolving world of crypto.
                                </p>
                                <div className="grid md:grid-cols-3 gap-4">
                                    <CardBox title="Instant Verification" description="Fast, secure, seamless, automated, reliable." url="https://html.ditsolution.net/cryptobit/blockchain/assets/images/resource/process1.png" />
                                    <CardBox title="Advanced Security" description="Robust, encrypted, proactive, fortified, sophisticated." url="https://html.ditsolution.net/cryptobit/blockchain/assets/images/resource/process2.png" />
                                    <CardBox title="User-Centric Service" description="Helpful, easy, friendly, responsive, supportive." url="https://html.ditsolution.net/cryptobit/blockchain/assets/images/resource/process3.png" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}
        </>
    );
};

export default Feature;