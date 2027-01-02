import styled from 'styled-components';

export const LogoRoot = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.45em;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.625rem;
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  letter-spacing: -0.02em;
  line-height: 1;
  white-space: nowrap;
`;

export const Mark = styled.svg`
  width: 1.35em;
  height: 1.35em;
  fill: none;
  stroke: currentColor;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
`;
