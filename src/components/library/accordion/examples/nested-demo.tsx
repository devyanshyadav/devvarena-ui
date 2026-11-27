'use client';

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/components/library/accordion';

function AccordionNestedDemo() {
  return (
    <Accordion
      aria-label="Workspace help"
      defaultValue={['access']}
      collapsible={false}
      className="max-w-md"
    >
      <AccordionItem value="access">
        <AccordionHeader>
          <AccordionTrigger>Workspace access</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          <Accordion aria-label="Access topics" variant="outline" hiddenUntilFound>
            <AccordionItem value="invite">
              <AccordionHeader
                render={
                  <h4>
                    <AccordionTrigger>Invite a teammate</AccordionTrigger>
                  </h4>
                }
              />
              <AccordionPanel>Open Members and choose Invite.</AccordionPanel>
            </AccordionItem>
            <AccordionItem value="permissions">
              <AccordionHeader
                render={
                  <h4>
                    <AccordionTrigger>Change permissions</AccordionTrigger>
                  </h4>
                }
              />
              <AccordionPanel>Assign a role from the member’s settings.</AccordionPanel>
            </AccordionItem>
          </Accordion>
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionHeader>
          <AccordionTrigger>Contact support</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Send a message from the Help menu in your workspace.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

export { AccordionNestedDemo };
