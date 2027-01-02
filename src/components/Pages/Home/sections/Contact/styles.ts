import styled from 'styled-components';

export const InfoList = styled.address`
  display: grid;
  justify-items: start;
  gap: ${({ theme }) => theme.spacing.xs};
  font-style: normal;
  overflow-wrap: anywhere;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 36px;
    border-radius: ${({ theme }) => theme.radius.input};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    color: ${({ theme }) => theme.colors.thread};
  }

  a:focus-visible {
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;
