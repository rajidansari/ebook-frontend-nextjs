export default interface Book {
	_id: string;
	title: string;
	description: string;
	auther: Auther;
	genre: string;
	coverImage: string;
	file: string;
	createdAt: Date;
	updatedAt: Date;
}

interface Auther {
	_id: string;
	fullname: string;
	email: string;
	createdAt: Date;
	updatedAt: Date;
}