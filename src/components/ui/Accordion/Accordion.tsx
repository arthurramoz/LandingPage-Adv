'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { FaqItem } from '@/types/content';
import { Answer, Item, List, Question, QuestionHeading } from './styles';

interface AccordionProps {
  items: FaqItem[];
}

const Accordion = ({ items }: AccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const param = params.get('faq');
    if (param === null) return;

    const parsed = Number(param) - 1;
    if (Number.isInteger(parsed) && parsed >= 0 && parsed < items.length) {
      setOpenIndex(parsed);
    }
  }, [items.length]);

  if (items.length === 0) return null;

  const toggleItem = (index: number) => {
    const next = openIndex === index ? null : index;
    setOpenIndex(next);

    const url = new URL(window.location.href);
    if (next === null) {
      url.searchParams.delete('faq');
    } else {
      url.searchParams.set('faq', String(next + 1));
    }
    window.history.replaceState(null, '', url.toString());
  };

  return (
    <List>
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <Item key={item.question}>
            <QuestionHeading>
              <Question
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
              >
                {item.question}
                <Icon
                  icon={open ? 'mdi:minus' : 'mdi:plus'}
                  aria-hidden="true"
                />
              </Question>
            </QuestionHeading>
            <Answer
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
            >
              <p>{item.answer}</p>
            </Answer>
          </Item>
        );
      })}
    </List>
  );
};

export default Accordion;
