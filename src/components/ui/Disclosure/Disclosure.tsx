'use client';

import { ReactNode, useEffect, useState } from 'react';
import {
  Heading,
  Item,
  List,
  Panel,
  ThreadMark,
  Trigger,
  TriggerText,
} from './styles';

export interface DisclosureItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface DisclosureProps {
  items: DisclosureItem[];
  size?: 'regular' | 'large';
}

const KNOT =
  'M2 12C10 12 24 1 24 10C24 20 10 21 12 13C14 4 28 2 30 11C32 20 18 21 24 14C28 10 36 12 42 12';
const STRAIGHT =
  'M2 12C5 12 7 12 10 12C13 12 15 12 18 12C21 12 23 12 26 12C29 12 31 12 34 12C37 12 39 12 42 12';

const Disclosure = ({ items, size = 'regular' }: DisclosureProps) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1);
      if (items.some(item => item.id === id)) setOpenId(id);
    };

    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [items]);

  return (
    <List>
      {items.map(({ id, title, content }) => {
        const open = openId === id;

        return (
          <Item key={id} id={id}>
            <Heading>
              <Trigger
                id={`${id}-titulo`}
                type="button"
                aria-expanded={open}
                aria-controls={`${id}-painel`}
                $size={size}
                onClick={() => setOpenId(open ? null : id)}
              >
                <TriggerText>{title}</TriggerText>
                <ThreadMark viewBox="0 0 44 24" aria-hidden="true">
                  <path d={open ? STRAIGHT : KNOT} />
                </ThreadMark>
              </Trigger>
            </Heading>
            <Panel
              id={`${id}-painel`}
              role="region"
              aria-labelledby={`${id}-titulo`}
              hidden={!open}
            >
              {content}
            </Panel>
          </Item>
        );
      })}
    </List>
  );
};

export default Disclosure;
