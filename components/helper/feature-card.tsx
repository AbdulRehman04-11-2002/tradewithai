import { FC } from "react";


interface featureCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    bgGradient?: boolean;
}
const FeaturesCard: FC<featureCardProps> = ({ description, icon, title, bgGradient }) => {
    return (
        <div className={bgGradient
            ? "bg-gradient-to-r from-blue-900 to-blue-500 text-white p-8 rounded-2xl"
            : "bg-white p-8 rounded-2xl shadow-lg text-gray-900"
        }>
            <div className={bgGradient ? "w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6" : "w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6"}>
                {icon}
            </div>
            <h3 className={bgGradient ? "text-xl font-bold mb-4" : "text-xl font-bold mb-4 text-gray-900"}>
                {title}
            </h3>
            <p className={bgGradient ? "text-blue-100 leading-relaxed" : "text-gray-600 leading-relaxed"}>
                {description}
            </p>
        </div>
    )
}

export default FeaturesCard;