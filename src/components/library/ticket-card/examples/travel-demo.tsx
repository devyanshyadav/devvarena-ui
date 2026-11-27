import { useId } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/components/library/accordion';
import { TrainIcon } from '@/components/library/soft-icons';

import {
  TicketCard,
  TicketCardContent,
  TicketCardDescription,
  TicketCardDetail,
  TicketCardDetails,
  TicketCardFooter,
  TicketCardHeader,
  TicketCardIcon,
  TicketCardLabel,
  TicketCardStub,
  TicketCardTitle,
  TicketCardValue,
} from '@/components/library/ticket-card';

export function TicketCardTravelDemo() {
  const titleId = useId();
  return (
    <TicketCard aria-labelledby={titleId}>
      <TicketCardHeader>
        <TicketCardIcon>
          <TrainIcon />
        </TicketCardIcon>
        <TicketCardTitle id={titleId}>Your next stop awaits</TicketCardTitle>
        <TicketCardDescription>
          A one-way journey with a little room to unwind.
        </TicketCardDescription>
      </TicketCardHeader>
      <TicketCardContent>
        <TicketCardDetails>
          <TicketCardDetail span={2}>
            <TicketCardLabel>Route</TicketCardLabel>
            <TicketCardValue>Mumbai Central → Ahmedabad</TicketCardValue>
          </TicketCardDetail>
          <TicketCardDetail>
            <TicketCardLabel>Departure</TicketCardLabel>
            <TicketCardValue>
              <time dateTime="2026-11-22T07:15:00+05:30">22 Nov · 07:15</time>
            </TicketCardValue>
          </TicketCardDetail>
          <TicketCardDetail>
            <TicketCardLabel>Coach / seat</TicketCardLabel>
            <TicketCardValue>C2 · 24A</TicketCardValue>
          </TicketCardDetail>
          <TicketCardDetail span={2}>
            <TicketCardLabel>Passenger</TicketCardLabel>
            <TicketCardValue>Alex Morgan</TicketCardValue>
          </TicketCardDetail>
        </TicketCardDetails>
      </TicketCardContent>
      <TicketCardStub>
        <TicketCardFooter>
          <Accordion className="w-full">
            <AccordionItem value="boarding">
              <AccordionTrigger className="py-2.5 text-sm">Before you board</AccordionTrigger>
              <AccordionPanel>
                <p className="m-0 text-sm leading-relaxed text-muted-foreground">
                  Keep your issued ticket and photo ID ready. Arrive at the platform 15 minutes
                  before departure.
                </p>
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
        </TicketCardFooter>
      </TicketCardStub>
    </TicketCard>
  );
}
