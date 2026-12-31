import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding-left: max(
    ${({ theme }) => theme.spacing['2xl']},
    env(safe-area-inset-left)
  );
  padding-right: max(
    ${({ theme }) => theme.spacing['2xl']},
    env(safe-area-inset-right)
  );

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-left: max(
      ${({ theme }) => theme.spacing.lg},
      env(safe-area-inset-left)
    );
    padding-right: max(
      ${({ theme }) => theme.spacing.lg},
      env(safe-area-inset-right)
    );
  }
`;

interface SectionProps {
  $tone?: 'light' | 'surface' | 'dark';
}

export const Section = styled.section<SectionProps>`
  position: relative;
  padding: ${({ theme }) => theme.spacing['4xl']} 0;
  background: ${({ theme, $tone = 'light' }) =>
    ({
      light: theme.colors.background,
      surface: theme.colors.surface,
      dark: theme.colors.primary,
    })[$tone]};
  color: ${({ theme, $tone }) =>
    $tone === 'dark' ? theme.colors.onDark : theme.colors.text};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing['3xl']} 0;
  }
`;
