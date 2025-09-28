import { assets } from "../assets/assets.ts";

const OurPolicy = () => {
    const policies = [
        {
            logo: assets.exchange_icon,
            title: "Easy Exchange Policy",
            description: "We offer hassle free exchange policy"
        }, {
            logo: assets.quality_icon,
            title: "7 Days Return Policy",
            description: "We provide 7 days free return policy"
        }, {
            logo: assets.support_img,
            title: "Best customer support",
            description: "We provide 24/7 customer support"
        }
    ];

    return (
        <div className="flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs md:text-base text-gray-700">
            {policies.map((policy, index) => (
                <div key={index}>
                    <img src={policy.logo} className="w-12 m-auto mb-5" alt={policy.title} />
                    <p className="font-semibold">{policy.title}</p>
                    <p className="text-gray-400">{policy.description}</p>
                </div>
            ))}
        </div>
    );
};

export default OurPolicy;