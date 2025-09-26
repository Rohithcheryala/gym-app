// gymApp/src/components/CardStyle.tsx

// gymApp/src/components/CardContent.tsx
import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "./ui/card";

type CardProps = {
  name: string;
  number: number;
  bgColor: string;
  icon: LucideIcon;
  iconColor : string;
};

const CardStyle = ({ name, number, bgColor, iconColor, icon: Icon }: CardProps) => {
  return (
    <Card className={`flex-1 min-w-[275px] min-h-fit ${bgColor}`}>
      <CardContent className="flex justify-between items-center">
        <div>
          <h2 className="text-bold text-md">{name}</h2>
          <h1 className="text-bold text-xl">{number}</h1>
        </div>

        <div className={`p-2 ${iconColor} rounded-md`}>
          {/* Here Icon component type */}
          <Icon className="h-8 w-auto text-white" />
        </div>
      </CardContent>
    </Card>
  );
};

export default CardStyle;
