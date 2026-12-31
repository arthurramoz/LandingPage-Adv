'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { FaqItem } from '@/types/content';
import {
  Answer,
  AnswerBody,
  IconMark,
  Item,
  List,
  Question,
  QuestionHeading,
  QuestionIndex,
  QuestionText,
} from './styles';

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
          <Item key={item.question} $open={open}>
            <QuestionHeading>
              <Question
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
              >
                <QuestionIndex aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </QuestionIndex>
                <QuestionText>{item.question}</QuestionText>
                <IconMark $open={open} aria-hidden="true">
                  <Icon
                    icon={open ? 'mdi:minus' : 'mdi:plus'}
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                </IconMark>
              </Question>
            </QuestionHeading>
            <Answer
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
            >
              <AnswerBody>{item.answer}</AnswerBody>
            </Answer>
          </Item>
        );
      })}
    </List>
  );
};

export default Accordion;
