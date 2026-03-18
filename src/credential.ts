export default class Credential {
	private _email: string = '';
	private _password: string = '';

	constructor() {}

	set email(value) {
		this._email = value;
	}
	get email() {
		return this._email;
	}

	set password(value) {
		this._password = value;
	}
	get password() {
		return this._password;
	}
}
