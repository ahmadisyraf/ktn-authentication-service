import Customer from './customer';
import jwt from 'jsonwebtoken';

export default class Token {
	private _accessToken: string = '';
	private _refreshToken: string = '';

	constructor() {}

	get accessToken() {
		return this._accessToken;
	}
	set accessToken(value) {
		this._accessToken = value;
	}

	get refreshToken() {
		return this._refreshToken;
	}
	set refreshToken(value) {
		this._accessToken = value;
	}
}
