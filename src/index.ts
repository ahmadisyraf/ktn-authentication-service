import Credential from './credential';
import AuthService from './service';
import loginPage from './pages/loginPage';
import registerPage from './pages/registerPage';
import { HttpStatus } from './httpStatus';
import JwtPayload from './jwtPayload';

interface Env {
	CUSTOMER_SERVICE: Fetcher;
	GATEWAY: Fetcher;
	GATEWAY_SECRET_KEY: string;
	GATEWAY_HOST: string;
	DB: D1Database;
	APP_NAME: string;
	ALLOWED_ORIGINS: string[];
	CACHE: KVNamespace;
}

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const { pathname, searchParams } = new URL(request.url);

		if (pathname === '/login' && request.method == 'POST') {
			const redirectUrl = searchParams.get('redirectUrl');
			const allowedOrigins = env.ALLOWED_ORIGINS;

			if (!redirectUrl) {
				return Response.json('Redirect url required', { status: HttpStatus.Forbidden });
			}

			if (!allowedOrigins.includes(redirectUrl)) {
				return Response.json('Not allowed origin', { status: HttpStatus.BadRequest });
			}

			const form = await request.formData();
			const obj = {
				email: form.get('email'),
				password: form.get('password'),
			};

			let error = '';

			const credential = new Credential();
			Object.assign(credential, obj);

			const _url = new URL(env.GATEWAY_HOST);
			_url.pathname = '/api/customer/getCustomerByEmail';
			_url.searchParams.set('email', credential.email);
			_url.searchParams.set('includePassword', 'true');

			const _headers = new Headers();
			_headers.set('Content-Type', 'application/json');
			_headers.set('X-Gateway-Secret', env.GATEWAY_SECRET_KEY);

			const _request = new Request(_url, { method: 'GET', headers: _headers });

			const response = await env.GATEWAY.fetch(_request);
			if (!response.ok) {
				const error = await response.text();
				return Response.json(error, { status: HttpStatus.BadRequest });
			}

			const customer = (await response.json()) as any;
			if (Object.keys(customer).length === 0) {
				error = 'Customer not exist!';
			}

			if (Object.hasOwn(customer, 'email') && Object.hasOwn(customer, 'password')) {
				const authService = new AuthService(env.DB);
				const isCredentialCorrect = await authService.decryptCustomerCredential({
					hashedCredential: customer.password,
					nonHashCredential: credential.password,
				});

				if (!isCredentialCorrect) {
					error = 'Invalid credential';
				}
			} else {
				error = 'Customer not found!';
			}

			const _redirect = new URL(request.url);

			if (error.trim() !== '') {
				_redirect.pathname = '/loginPage';
				_redirect.searchParams.set('error', error);
				_redirect.searchParams.set('redirectUrl', redirectUrl);

				return Response.redirect(_redirect.toString(), HttpStatus.Found);
			}

			const accessTokenPayload = new JwtPayload({ userId: customer.id, email: customer.email });
			const refreshTokenPayload = new JwtPayload({
				userId: customer.id,
				email: customer.email,
				expiresInSeconds: 3600,
				tokenType: 'refresh',
			});

			const authService = new AuthService(env.DB);
			const accessToken = authService.generateToken(accessTokenPayload.getBody());
			const refreshToken = authService.generateToken(refreshTokenPayload.getBody());

			_redirect.searchParams.set('accessToken', accessToken);
			_redirect.searchParams.set('refreshToken', refreshToken);

			return Response.redirect(_redirect.toString(), HttpStatus.Found);
		} else if (pathname == '/loginPage' && request.method == 'GET') {
			const redirectUrl = searchParams.get('redirectUrl');
			const error = searchParams.get('error');
			const appName = env.APP_NAME;

			if (!redirectUrl) {
				return Response.json('Redirect url required', { status: HttpStatus.BadGateway });
			}

			const html = loginPage({ redirectUrl, error, appName });

			return new Response(html, {
				headers: {
					'content-type': 'text/html;charset=UTF-8',
				},
			});
		} else if (pathname == '/registerPage' && request.method == 'GET') {
			const redirectUrl = searchParams.get('redirectUrl');
			const error = searchParams.get('error');
			const message = searchParams.get('message');
			const appName = env.APP_NAME;

			if (!redirectUrl) {
				return Response.json('Redirect url required!', { status: HttpStatus.BadRequest });
			}

			const html = registerPage({ redirectUrl, error, message, appName });
			return new Response(html, {
				headers: {
					'content-type': 'text/html;charset=UTF-8',
				},
			});
		} else if (pathname == '/register' && request.method == 'POST') {
			const form = await request.formData();
			const body = {
				firstName: form.get('firstName') as string,
				lastName: form.get('lastName') as string,
				email: form.get('email') as string,
				password: form.get('password') as string,
			};

			const _url = new URL(env.GATEWAY_HOST);
			_url.pathname = '/api/customer/createCustomer';

			const _headers = new Headers();
			_headers.set('Content-Type', 'application/json');
			_headers.set('X-Gateway-Secret', env.GATEWAY_SECRET_KEY);

			const _request = new Request(_url.toString(), {
				headers: _headers,
				body: JSON.stringify(body),
				method: 'POST',
			});

			const response = await env.CUSTOMER_SERVICE.fetch(_request);

			if (!response.ok) {
				const error = await response.text();
				return Response.json(error, { status: HttpStatus.InternalServerError });
			}

			const result = await response.json();
			const _redirect = new URL(request.url);
			_redirect.pathname = '/registerPage';

			if (result) {
				_redirect.searchParams.set('message', 'User created');
				return Response.redirect(_redirect.toString(), HttpStatus.Found);
			}

			if (!result) {
				_redirect.searchParams.set('error', 'User already exist');
				return Response.redirect(_redirect.toString(), HttpStatus.Found);
			}
		} else if (pathname == '/verifyToken' && request.method == 'POST') {
			let body: { accessToken: string };
			try {
				body = await request.json();
			} catch {
				return Response.json('Body cannot be empty', { status: HttpStatus.BadRequest });
			}

			const accessToken = body.accessToken;
			if (!accessToken) {
				return Response.json('Access token required', { status: HttpStatus.BadRequest });
			}

			const authService = new AuthService(env.DB);
			try {
				const jwtPayload = authService.verifyToken(accessToken);
				return Response.json(jwtPayload, { status: HttpStatus.OK });
			} catch (error) {
				return Response.json(error, { status: HttpStatus.Unauthorized });
			}
		} else if (pathname == '/revokeToken' && request.method == 'POST') {
			let body = { refreshToken: 'string' };

			try {
				body = await request.json();
			} catch {
				return Response.json('Request body cannot be empty', { status: HttpStatus.BadRequest });
			}

			const refreshToken = body.refreshToken;
			if (!refreshToken) {
				return Response.json('Refresh token required', { status: HttpStatus.BadRequest });
			}

			const authService = new AuthService(env.DB);

			let payload;
			try {
				payload = authService.verifyToken(refreshToken) as JwtPayload;
			} catch (error) {
				return Response.json(error, { status: HttpStatus.BadRequest });
			}

			const now = Math.floor(Date.now() / 1000);
			const remainingTTL = payload.exp - now;

			await env.CACHE.put(refreshToken, JSON.stringify(payload), { expirationTtl: remainingTTL });

			return Response.json('Token revoked', { status: HttpStatus.OK });
		} else if (pathname == '/refreshToken' && request.method == 'POST') {
			let body: { refreshToken: string };

			try {
				body = await request.json();
			} catch {
				return Response.json('Request body cannot empty', { status: HttpStatus.OK });
			}

			const refreshToken = body.refreshToken;
			if (!refreshToken) {
				return Response.json('Refresh token required', { status: HttpStatus.BadRequest });
			}

			const authService = new AuthService(env.DB);

			let payload: JwtPayload;
			try {
				payload = (await authService.verifyToken(refreshToken)) as JwtPayload;
			} catch (error) {
				return Response.json(error, { status: HttpStatus.BadRequest });
			}

			const tokenType = payload.type;
			if (tokenType !== 'refresh') {
				return Response.json('Please provide refresh token', { status: HttpStatus.BadRequest });
			}

			const isRefreshTokenBlacklisted = await env.CACHE.get(refreshToken);
			if (isRefreshTokenBlacklisted) {
				return Response.json('Cannot use revoked token', { status: HttpStatus.BadRequest });
			}

			const accessTokenPayload = new JwtPayload({
				userId: payload.sub,
				email: payload.email,
			});

			const accessToken = authService.generateToken(accessTokenPayload.getBody());

			return Response.json({ accessToken }, { status: HttpStatus.OK });
		}

		return new Response('Not found', { status: HttpStatus.NotFound });
	},
} satisfies ExportedHandler<Env>;
