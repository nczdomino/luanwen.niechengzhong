import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core'
const columns=()=>({id:text('id').primaryKey(),version:text('version').notNull(),phase:text('phase').notNull(),created:text('created').notNull(),source:text('source').notNull(),seconds:integer('seconds').notNull(),payload:text('payload').notNull()})
export const students=sqliteTable('students',columns())
export const enterprises=sqliteTable('enterprises',columns())
export const interviews=sqliteTable('interviews',columns())
export const audit=sqliteTable('events',{seq:integer('seq').primaryKey({autoIncrement:true}),created:text('created').notNull(),kind:text('kind').notNull(),target:text('target').notNull(),value:text('value').notNull(),note:text('note').notNull()})
