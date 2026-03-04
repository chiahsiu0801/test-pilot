import { TooltipArrow } from '@radix-ui/react-tooltip';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';

export const DTooltip = ({
  children,
  content,
  side = 'right',
}: {
  children: React.ReactNode;
  content: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
}) => {
  return (
    <Tooltip delayDuration={10}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side}>
        {content}
        <TooltipArrow />
      </TooltipContent>
    </Tooltip>
  );
};
