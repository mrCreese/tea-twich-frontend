import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/libs/i18n/request.ts');

const nextConfig: NextConfig = {
	/* config options here */
	reactCompiler: true,
	reactStrictMode: true,
	images: {
		remotePatterns: [{ protocol: 'http', hostname: 'localhost' }]
	}
};

export default withNextIntl(nextConfig);
