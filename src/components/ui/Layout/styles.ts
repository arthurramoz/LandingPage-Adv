import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.container};
  margin-inline: auto;
  padding-left: max(
    ${({ theme }) => theme.layout.gutter},
    env(safe-area-inset-left)
  );
  padding-right: max(
    ${({ theme }) => theme.layout.gutter},
    env(safe-area-inset-right)
  );
`;

interface SectionProps {
  $tone?: 'paper' | 'paper2' | 'ink';
  $gap?: 'sm' | 'md' | 'lg';
  $ruled?: boolean;
}

export const Section = styled.section<SectionProps>`
  position: relative;
  padding-block: ${({ theme, $gap = 'md' }) =>
    ({
      sm: theme.layout.sectionGapS,
      md: theme.layout.sectionGap,
      lg: theme.layout.sectionGapL,
    })[$gap]};
  background: ${({ theme, $tone = 'paper' }) =>
    ({
      paper: theme.colors.paper,
      paper2: theme.colors.paper2,
      ink: theme.colors.primary,
    })[$tone]};
  color: ${({ theme, $tone }) =>
    $tone === 'ink' ? theme.colors.onInk : theme.colors.text};
  border-top: ${({ theme, $ruled }) =>
    $ruled ? `${theme.rules.hair} solid ${theme.colors.rule}` : 'none'};

  h2,
  h3 {
    color: ${({ theme, $tone }) =>
      $tone === 'ink' ? theme.colors.plate : theme.colors.primary};
  }
`;
