import { randomUUID } from 'crypto';

export type TokenType = 'refresh' | 'access';

export type JwtPayloadParams = {
	userId: string;
	email: string;
	expiresInSeconds?: number;
	tokenType?: TokenType;
};

export type JwtPayloadResponse = {
	jti: string;
	sub: string;
	email: string;
	type: TokenType;
	iat: number;
	exp: number;
};

export default class JwtPayload {
	public readonly jti: string;
	public readonly sub: string;
	public readonly email: string;
	public readonly iat: number;
	public readonly exp: number;
	public readonly type: TokenType;

	constructor({ userId, email, expiresInSeconds = 3600, tokenType = 'access' }: JwtPayloadParams) {
		const now = Math.floor(Date.now() / 1000);

		this.sub = userId;
		this.email = email;
		this.iat = now;
		this.exp = now + expiresInSeconds;
		this.jti = randomUUID();
		this.type = tokenType;
	}

	getBody(): JwtPayloadResponse {
		return {
			jti: this.jti,
			sub: this.sub,
			email: this.email,
			type: this.type,
			iat: this.iat,
			exp: this.exp,
		};
	}
}
