import type { PortfolioConfig } from '../types/portfolio';

/**
 * Generates a ready-to-save `src/data/portfolio.ts` source string
 * from the user's live in-browser edits.
 */
export function generatePortfolioTs(config: PortfolioConfig): string {
  const productionConfig: PortfolioConfig = {
    ...config,
    appearance: {
      ...config.appearance,
      showCustomizerButton: false,
    },
  };

  return `import type { PortfolioConfig } from '../types/portfolio';

/**
 * Generated from the Student Portfolio interactive customizer.
 * Replace \`src/data/portfolio.ts\` with this file before deploying.
 */
export const portfolioConfig: PortfolioConfig = ${JSON.stringify(
    productionConfig,
    null,
    2
  )};
`;
}
