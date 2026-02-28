class Hashtable {
	constructor(size = 17) {
		this.storage = new Array(size).fill().map(() => []);
	}

	_hash(key) {
		return key.split('').reduce((hash, char) => {
			return (hash * 31 + char.charCodeAt(0)) % this.storage.length;
		}, 0);
	}

	set(key, value) {
		const index = this._hash(key);
		const bucket = this.storage[index];
		for (let [existingKey] of bucket) {
			if (existingKey === key) {
				return;
			}
		}
		bucket.push([key, value]);
	}

	get(key) {
		const index = this._hash(key);
		const bucket = this.storage[index];
		for (let [existingKey, value] of bucket) {
			if (existingKey === key) {
				return value;
			}
		}
		return undefined;
	}

	has(key) {
		const index = this._hash(key);
		const bucket = this.storage[index];
		for (let [existingKey] of bucket) {
			if (existingKey === key) {
				return true;
			}
		}
		return false;
	}
}

export  { Hashtable }
