import styled from 'styled-components';

export const List = styled.ul`
  min-width: 0;
  border-bottom: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.ruleStrong};
`;

export const Item = styled.li`
  scroll-margin-top: calc(${({ theme }) => theme.layout.headerHeight} + 1rem);
  border-top: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.ruleStrong};
`;

export const Heading = styled.h3`
  font-size: inherit;
`;

export const Trigger = styled.button<{ $size: 'regular' | 'large' }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};
  width: 100%;
  min-height: ${({ $size }) => ($size === 'large' ? '6rem' : '4.75rem')};
  padding: ${({ theme }) => theme.spacing.md} 0;
  border-radius: ${({ theme }) => theme.radius.input};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme, $size }) =>
    $size === 'large' ? theme.fontSizes.title : theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.15;
  letter-spacing: -0.015em;
  text-align: left;

  &:focus-visible {
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const TriggerText = styled.span`
  min-width: 0;
  overflow-wrap: break-word;
`;

export const ThreadMark = styled.svg`
  flex-shrink: 0;
  width: 3.5rem;
  height: auto;
  fill: none;
  stroke: ${({ theme }) => theme.colors.thread};
  stroke-width: 2;
  stroke-linecap: round;

  path {
    transition: d 420ms cubic-bezier(0.16, 1, 0.3, 1);
  }
`;

export const Panel = styled.div`
  padding-bottom: ${({ theme }) => theme.spacing.xl};
`;
