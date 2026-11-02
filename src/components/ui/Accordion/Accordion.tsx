'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';
import { FaqItem } from '@/types/content';
import { Answer, AnswerInner, Item, List, Question } from './styles';

interface AccordionProps {
  items: FaqItem[];
}

const Accordion = ({ items }: AccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <List>
      {items.map((item, index) => {
        const open = openIndex === index;
        const id = `faq-${index}`;

        return (
          <Item key={item.question}>
            <Question
              type="button"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              {item.question}
              <Icon icon={open ? 'mdi:minus' : 'mdi:plus'} aria-hidden="true" />
            </Question>
            <Answer id={id} role="region" $open={open}>
              <AnswerInner>
                <p>{item.answer}</p>
              </AnswerInner>
            </Answer>
          </Item>
        );
      })}
    </List>
  );
};

export default Accordion;
