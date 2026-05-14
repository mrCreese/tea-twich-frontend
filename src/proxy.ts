import { type NextRequest, NextResponse } from 'next/server';

import {
	ACCOUNT_LINK,
	DASHBOARD_LINK,
	DEACTIVATE_LINK,
	LOGIN_LINK,
	SETTINGS_LINK
} from './libs/constants/links.constant';

export default function proxy(request: NextRequest) {
	const { url, cookies, nextUrl } = request;

	const session = cookies.get('session')?.value;

	const isAuthRoute = nextUrl.pathname.startsWith(ACCOUNT_LINK);
	const isDeactivateRoute = nextUrl.pathname === DEACTIVATE_LINK;
	const isDashboardRoute = nextUrl.pathname.startsWith(DASHBOARD_LINK);

	if (!session && isDashboardRoute) {
		return NextResponse.redirect(new URL(LOGIN_LINK, url));
	}
	if (!session && isDeactivateRoute) {
		return NextResponse.redirect(new URL(LOGIN_LINK, url));
	}

	if (session && isAuthRoute && !isDeactivateRoute) {
		return NextResponse.redirect(new URL(SETTINGS_LINK, url));
	}

	return NextResponse.next();
}

export const config = {
	matcher: ['/account/:path*', '/dashboard/:path*']
};
