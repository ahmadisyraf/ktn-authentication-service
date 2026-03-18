import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import JwtPayload, { JwtPayloadResponse } from './jwtPayload';

export default class AuthService {
	private database: D1Database;

	constructor(database: D1Database) {
		this.database = database;
	}

	async generateToken(jwtPayload: JwtPayloadResponse) {
		return jwt.sign(jwtPayload, 'private key', { algorithm: 'HS256' });
	}

	verifyToken(token: string) {
		return jwt.verify(token, 'private key', { algorithms: ['HS256'] });
	}

	async decryptCustomerCredential({ nonHashCredential, hashedCredential }: { nonHashCredential: string; hashedCredential: string }) {
		return bcrypt.compare(nonHashCredential, hashedCredential);
	}
}
