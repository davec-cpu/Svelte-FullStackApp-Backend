import { pgTable, serial, integer, varchar, smallint, boolean } from 'drizzle-orm/pg-core';

export const user = pgTable('user', {
	id: serial('id').primaryKey(),
	age: integer('age')
});

export const dishes = pgTable('dishes', {
	id: serial('id').primaryKey(),
	name: varchar('name').notNull(),
	status: boolean('status').notNull(),
	image: varchar('image'),
	price: integer('price'),
	sold: integer('sold')
});