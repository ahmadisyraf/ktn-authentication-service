export default class Customer {
	private _firstName: string = '';
	private _lastName: string = '';
	private _email: string = '';
	private _password: string = '';
	private _dynamicEntity: Record<string, any> | undefined;
	private _createdAt: string | undefined;
	private _updatedAt: string | undefined;

	constructor() {}

	get firstName() {
		return this._firstName;
	}
	get lastName() {
		return this._lastName;
	}
	get email() {
		return this._email;
	}
	get password() {
		return this._password;
	}
	set password(value: string) {
		this._password = value; // Only password can be set. Hashing purpose
	}
	get createdAt() {
		return this._createdAt;
	}
	get updatedAt() {
		return this._updatedAt;
	}
	get dynamicEntity() {
		return this._dynamicEntity;
	}
}
