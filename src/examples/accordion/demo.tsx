import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export default function AccordionDemo() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="projects">
        <AccordionTrigger>Projects</AccordionTrigger>
        <AccordionContent className="px-4">View, create and edit project records.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="claims">
        <AccordionTrigger>Claims</AccordionTrigger>
        <AccordionContent className="px-4">Prepare, submit and certify progress claims.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
