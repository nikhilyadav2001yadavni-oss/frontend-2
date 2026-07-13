// import CardBox from "./CardBox";

import { LuCurrency, LuDatabaseBackup, LuLayoutDashboard, LuRefreshCw, LuShieldCheck, LuSwitchCamera } from "react-icons/lu";


const Services = () => {
    const CARD_LIST = [
        {
            title: "Protection & Security",
            description: "Protection and security ensure safety by preventing unauthorized access, threats, and data breaches. They maintain privacy, integrity, and trust across systems, creating a secure environment for individuals and organizations alike.",
            url: LuLayoutDashboard,
            hover: true,
            hoverClass: "hover:bg-red-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
        {
            title: "Licensed Exchange",
            description: "A licensed exchange is a government-approved platform for trading financial assets, ensuring regulatory compliance, transparency, and investor protection while enabling secure transactions in stocks, commodities, or digital currencies.",
            url: LuShieldCheck,
            hover: true,
            hoverClass: "hover:bg-gray-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
        {
            title: "Recurring Buys",
            description: "Recurring buys are automatic, scheduled purchases of assets—like stocks or cryptocurrencies—set at regular intervals. This strategy helps build investments over time and reduces the impact of market volatility.",
            url: LuSwitchCamera,
            hover: true,
            hoverClass: "hover:bg-green-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
        {
            title: "Unlimited Free Transfers",
            description: "Unlimited free transfers allow users to move funds between accounts or platforms without incurring fees, offering flexibility, cost savings, and convenience, especially for frequent transactions or portfolio rebalancing.",
            url: LuRefreshCw,
            hover: true,
            hoverClass: "hover:bg-blue-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
        {
            title: "Multi Currency Accounts",
            description: "Multi-currency accounts allow users to hold, send, and receive money in multiple currencies within a single account. They simplify international transactions, reduce exchange fees, and support global financial management.",
            url: LuCurrency,
            hover: true,
            hoverClass: "hover:bg-purple-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
        {
            title: "Blockchain Smart Contracts",
            description: "Blockchain smart contracts are self-executing digital agreements with terms directly written into code. They automatically trigger actions when predefined conditions are met, ensuring transparency, security, and trust without intermediaries.",
            url: LuDatabaseBackup,
            hover: true,
            hoverClass: "hover:bg-yellow-100 dark:hover:bg-gray-700 hover:shadow-lg dark:hover:shadow-none"
        },
    ];
    return (
        <>
        <section id="features" className="bg-white dark:bg-gray-900 px-4 pt-[50px] pb-[50px]">
    <div className="container m-auto">

      <div className="flex flex-wrap mx-[-16px]">
      {CARD_LIST.map((card, index) => (
                    
        <div className="w-full md:w-1/2 lg:w-1/3 px-4" key={index}>
          <div className="mb-[70px] wow fadeInUp" data-wow-delay=".15s">
            <div className="w-[70px] h-[70px] flex items-center justify-center rounded-md bg-primary bg-opacity-10 mb-1 text-primary">
                <card.url width="100%" height="100%" viewBox="0 0 40 41" className="fill-current fill-white dark:fill-black dark:stroke-white w-100 h-100"></card.url>
              {/* <svg width="40" height="41" viewBox="0 0 40 41" className="fill-current fill-white">
                <path opacity="0.5" d="M37.7778 40.2223H24C22.8954 40.2223 22 39.3268 22 38.2223V20.0001C22 18.8955 22.8954 18.0001 24 18.0001H37.7778C38.8823 18.0001 39.7778 18.8955 39.7778 20.0001V38.2223C39.7778 39.3268 38.8823 40.2223 37.7778 40.2223Z"></path>
                <path d="M23.2222 0C22.6699 0 22.2222 0.447715 22.2222 1V12.3333C22.2222 12.8856 22.6699 13.3333 23.2222 13.3333H39C39.5523 13.3333 40 12.8856 40 12.3333V0.999999C40 0.447714 39.5523 0 39 0H23.2222ZM0 39C0 39.5523 0.447715 40 1 40H16.7778C17.3301 40 17.7778 39.5523 17.7778 39V27.6667C17.7778 27.1144 17.3301 26.6667 16.7778 26.6667H1C0.447716 26.6667 0 27.1144 0 27.6667V39ZM0 21.2222C0 21.7745 0.447715 22.2222 1 22.2222H16.7778C17.3301 22.2222 17.7778 21.7745 17.7778 21.2222V0.999999C17.7778 0.447714 17.3301 0 16.7778 0H1C0.447716 0 0 0.447715 0 1V21.2222Z"></path>
              </svg> */}
            </div>
            <h3 className="font-bold text-black dark:text-white text-xl sm:text-2xl lg:text-xl xl:text-2xl mb-5">
                {card.title}
            </h3>
            <p className="text-body-color text-base leading-relaxed font-medium pr-[10px] dark:text-gray-500">
            {card.description}
            </p>
          </div>
        </div>
    ))}
        </div>
        </div>
        </section>
            {/* <section className="bg-white dark:bg-gray-900 px-4 py-4 lg:py-6">
            <div className="grid md:grid-cols-3 gap-4 px-1">
                {CARD_LIST.map((card, index) => (
                    <CardBox key={index} title={card.title} description={card.description} url={card.url} hover={card.hover} hoverClass={card.hoverClass} />
                ))}
                </div>
            </section> */}
        </>
    );
};  

export default Services;