import { FC } from "react";

interface featureCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
}
const FeaturesCard: FC<featureCardProps> = ({ description, icon, title }) => {
    return (

        <div className="bg-linear-to-r from-blue-900 to-blue-500 text-white p-8 rounded-2xl">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-4">
                {title}
            </h3>
            <p className="text-blue-100 leading-relaxed">
                {description}
            </p>
        </div>

    )
}    

export default FeaturesCard;